import { shared } from './shading';
import { Color, DirectionalLight, PCFShadowMap, Scene, Vector3, type WebGLRenderer } from 'three';

interface Cascade {
  light: DirectionalLight;
  /** Half width of the covered square. */
  size: number;
  /** How far ahead of the car the square is centred. */
  ahead: number;
  depth: number;
  every: number;
  since: number;
}

/**
 * Three nested shadow maps that follow the car. The nearest is redrawn every frame, the
 * wider ones only now and then: neither the sun nor the scenery moves.
 */
export class Cascades {
  private list: Cascade[] = [];
  private frame = 0;
  private far: number;
  private side = new Vector3();
  private up = new Vector3();
  private centre = new Vector3();

  constructor(
    private scene: Scene,
    renderer: WebGLRenderer,
    count: number,
    resolution: number,
  ) {
    this.far = count >= 3 ? 400 : count === 2 ? 210 : 75;
    renderer.shadowMap.enabled = count > 0;
    renderer.shadowMap.type = PCFShadowMap;
    renderer.shadowMap.autoUpdate = true;
    const plans =
      count >= 3
        ? [
            { size: 13, ahead: 7, depth: 150, every: 1 },
            { size: 46, ahead: 34, depth: 260, every: 2 },
            { size: 190, ahead: 150, depth: 620, every: 7 },
          ]
        : count === 2
          ? [
              { size: 18, ahead: 11, depth: 170, every: 1 },
              { size: 95, ahead: 74, depth: 380, every: 3 },
            ]
          : [{ size: 34, ahead: 22, depth: 200, every: 1 }];
    for (const plan of plans) {
      const light = new DirectionalLight(0xffffff, 1);
      if (count > 0) {
        light.castShadow = true;
        light.shadow.mapSize.setScalar(resolution);
        light.shadow.autoUpdate = false;
        const texel = (2 * plan.size) / resolution;
        light.shadow.normalBias = texel * 3.4;
        light.shadow.bias = -(0.012 + texel * 1.1) / (plan.depth * 2);
        light.shadow.radius = Math.max(1.5, 0.028 / texel);
        Object.assign(light.shadow.camera, {
          left: -plan.size,
          right: plan.size,
          top: plan.size,
          bottom: -plan.size,
          near: 0.5,
          far: plan.depth * 2,
        });
        light.shadow.camera.updateProjectionMatrix();
      }
      // The mirror image of the shore needs the sun as well.
      light.layers.enableAll();
      this.list.push({ ...plan, light, since: 1e9 });
      scene.add(light, light.target);
      if (count === 0) break;
    }
  }

  set(color: Color, intensity: number) {
    for (const { light } of this.list) {
      light.color.copy(color);
      light.intensity = intensity;
    }
    this.refresh();
  }

  /** Redraw every map on the next frame, after a jump or a change of light. */
  refresh() {
    for (const c of this.list) c.since = 1e9;
  }

  update(focus: Vector3, forward: Vector3, sun: Vector3) {
    this.frame++;
    shared.uShadowFar.value = this.far;
    this.side.set(sun.z, 0, -sun.x).normalize();
    this.up.crossVectors(sun, this.side);
    this.list.forEach((c, i) => {
      if (++c.since < c.every || (c.since < 1e8 && (this.frame + i) % c.every)) return;
      c.since = 0;
      const { light, size, ahead, depth } = c,
        texel = (2 * size) / light.shadow.mapSize.x,
        p = this.centre.copy(focus).addScaledVector(forward, ahead),
        a = Math.round(p.dot(this.side) / texel) * texel,
        b = Math.round(p.dot(this.up) / texel) * texel,
        d = p.dot(sun);
      // Snap to whole texels so edges do not crawl.
      p.set(0, 0, 0).addScaledVector(this.side, a).addScaledVector(this.up, b).addScaledVector(sun, d);
      light.target.position.copy(p);
      light.position.copy(p).addScaledVector(sun, depth);
      light.updateMatrixWorld();
      light.target.updateMatrixWorld();
      light.shadow.needsUpdate = true;
    });
  }

  dispose() {
    for (const { light } of this.list) {
      light.dispose();
      this.scene.remove(light, light.target);
    }
  }
}
