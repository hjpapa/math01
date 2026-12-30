import { Vector3, type PerspectiveCamera } from 'three';
import type { Ground } from '../world/ground';
import { $ } from './dom';

interface Label {
  name: string;
  at: Vector3;
  element: HTMLElement;
}

/** Names of the mountains on the skyline, shown while looking around. */
export class Peaks {
  private labels: Label[];
  private box = $('peaks');
  private turn = 0;
  private seen = new Set<Label>();

  constructor(private ground: Ground) {
    this.box.replaceChildren();
    this.labels = ground.pack.places.peaks.slice(0, 60).map(([name, x, height, z]) => {
      const element = document.createElement('div');
      element.innerHTML = `<b>${name}</b><span>${height.toLocaleString('ko')} m</span>`;
      element.hidden = true;
      this.box.append(element);
      return { name, at: new Vector3(x, height, z), element };
    });
  }

  /** Whether the summit rises above everything between it and the eye. */
  private clear(eye: Vector3, at: Vector3) {
    const far = Math.hypot(at.x - eye.x, at.z - eye.z);
    for (let t = 180; t < far - 500; t *= 1.16) {
      const k = t / far;
      if (this.ground.skyline(eye.x + (at.x - eye.x) * k, eye.z + (at.z - eye.z) * k) + 9 > eye.y + (at.y - eye.y) * k) return false;
    }
    return true;
  }

  update(camera: PerspectiveCamera, on: boolean) {
    this.box.hidden = !on;
    if (!on) return;
    if (this.turn++ % 12 === 0) {
      // The six most prominent summits in view, well apart from each other.
      this.seen.clear();
      const taken: number[] = [];
      for (const l of this.labels) {
        const far = l.at.distanceTo(camera.position),
          p = l.at.clone().project(camera);
        if (this.seen.size >= 6 || far < 700 || far > 21000 || p.z > 1 || Math.abs(p.x) > 0.93 || p.y > 0.93 || p.y < -0.4) continue;
        if (taken.some((x) => Math.abs(x - p.x) < 0.24) || !this.clear(camera.position, l.at)) continue;
        taken.push(p.x);
        this.seen.add(l);
      }
    }
    const w = this.box.clientWidth,
      h = this.box.clientHeight;
    for (const l of this.labels) {
      const show = this.seen.has(l);
      if (l.element.hidden === show) l.element.hidden = !show;
      if (!show) continue;
      const p = l.at.clone().project(camera);
      l.element.style.transform = `translate(${((p.x * 0.5 + 0.5) * w).toFixed(1)}px,${((0.5 - p.y * 0.5) * h).toFixed(1)}px)`;
    }
  }
}
