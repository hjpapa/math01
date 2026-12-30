import { Group, Vector3, type PerspectiveCamera, type Scene, type WebGLRenderer } from 'three';
import type { Quality } from '../engine/quality';
import { shared } from '../engine/shading';
import type { Moment, SkyDome } from '../engine/sky';
import type { MapRoute } from '../game/route';
import { Forest, loadPlants } from './forest';
import { Grass } from './grass';
import { Ground } from './ground';
import type { Pack } from './pack';
import { TileIndex } from './paint';
import { Highway } from './highway';
import { PowerGrid } from './grid';
import { Landmarks } from './landmarks';
import { Life } from './life';
import { ParkedCars } from './parked';
import { castLandShade } from './land-shade';
import { loadRipples, MIRROR_LAYER, Water } from './water';
import { loadSurfaces, RoadMaterials } from './road-materials';
import { ShopSigns } from './frontage';
import { ROMAN, SignSheet } from './signs';
import { loadLandTextures, loadPicture, Terrain, type Portal } from './terrain';
import { FacadeMaterial, loadFacades, Town } from './town';

const asset = (path: string) => new URL(path, document.baseURI).href;

/** Everything built from one course's open data. */
export class World {
  readonly group = new Group();
  readonly ground: Ground;
  terrain!: Terrain;
  highway!: Highway;
  forest!: Forest;
  water!: Water;
  grass!: Grass;
  town!: Town;
  landmarks!: Landmarks;
  grid!: PowerGrid;
  life!: Life;
  parked!: ParkedCars;
  facade!: FacadeMaterial;
  materials!: RoadMaterials;
  private sheet = new SignSheet();
  readonly features: TileIndex;

  constructor(
    private scene: Scene,
    readonly renderer: WebGLRenderer,
    readonly pack: Pack,
    readonly route: MapRoute,
    readonly quality: Quality,
  ) {
    this.group.name = 'world';
    this.ground = new Ground(pack, route);
    this.features = new TileIndex(pack);
    scene.add(this.group);
  }

  async build(moment: Moment) {
    const { season } = moment,
      { key, scale } = this.pack,
      [near, far, land, surfaces, plants, ripples, skins] = await Promise.all([
        loadPicture(asset(`world/${key}/near-${season}.webp`), this.quality.anisotropy),
        loadPicture(asset(`world/${key}/far-${season}.webp`)),
        loadLandTextures(asset('textures/'), this.quality.anisotropy),
        loadSurfaces(asset('textures/'), this.quality.anisotropy),
        loadPlants(asset('textures/'), this.quality.anisotropy),
        loadRipples(asset('textures/'), this.quality.anisotropy),
        loadFacades(asset('textures/'), this.quality.anisotropy, this.quality.tier === 'low' ? 2 : 1),
        // Canvas signs are painted once. Request the course's actual glyphs before baking them.
        document.fonts
          ?.load(
            '750 48px "Pretendard Variable"',
            Object.keys(ROMAN).join('') +
              this.pack.houses
                .map((h) => (h.label ?? '') + (h.frontage ? h.frontage.address + h.frontage.tenants.map(([name]) => name).join('') : ''))
                .join(''),
          )
          .catch(() => undefined),
      ]);
    this.terrain = new Terrain(
      this.ground,
      this.features,
      this.quality,
      season,
      { near, far, scale: scale[season] },
      land,
      this.portals(),
    );
    this.materials = new RoadMaterials(surfaces, this.sheet.texture);
    this.highway = new Highway(this.route, this.ground, this.materials, this.sheet, this.quality);
    this.forest = new Forest(this.renderer, plants, this.ground, this.route, this.terrain, season, this.quality);
    this.facade = new FacadeMaterial(skins, new ShopSigns(this.pack.houses, this.quality.tier === 'low', this.quality.anisotropy));
    this.town = new Town(this.ground, this.features, this.facade, this.quality);
    this.landmarks = new Landmarks(this.ground, this.route, this.materials, this.facade, this.sheet);
    this.grid = new PowerGrid(this.ground, this.materials);
    this.life = new Life(this.ground, this.route, this.materials, this.quality.tier === 'low');
    this.parked = new ParkedCars(this.ground, this.features, this.quality.tier === 'low' ? 180 : this.quality.tier === 'medium' ? 280 : 420);
    this.grass = new Grass(plants, this.ground, this.terrain, season, this.quality);
    this.water = new Water(this.ground, ripples, this.quality);
    this.group.add(this.terrain.group, this.highway.group, this.forest.group, this.water.group, this.grass.group, this.town.group, this.landmarks.group, this.grid.group, this.life.group, ...this.parked.meshes);
  }

  /** Adapt to a new sky. */
  light(sky: SkyDome) {
    const { time, weather } = sky.moment;
    castLandShade(this.ground, shared.uSun.value, weather, time === 'day' || time === 'morning');
    this.water.light(sky);
    this.facade.setLight(time);
    this.landmarks.light(sky.moment, sky.exposure);
    this.parked.setLight(time === 'night', sky.exposure);
    this.materials.setLight(time === 'night', time === 'sunset', shared.uWeather.value.y, sky.exposure);
  }

  /** Mirror image for the water, before the main picture. */
  reflect(camera: PerspectiveCamera) {
    this.group.traverse((o) => {
      if (o.name !== 'lake' && !o.name.startsWith('tree-') && o.name !== 'grass') o.layers.enable(MIRROR_LAYER);
    });
    const mesh = shared.uWeather.value.w;
    shared.uWeather.value.w = 0;
    this.water.reflect(this.renderer, this.scene, camera);
    shared.uWeather.value.w = mesh;
  }

  /** Openings the terrain needs at tunnel mouths. */
  private portals(): Portal[] {
    const out: Portal[] = [];
    for (const [a, b, kind] of this.pack.route.spans) {
      if (kind !== 'tunnel' && kind !== 'pass') continue;
      for (const s of [a, b]) {
        const p = this.route.points[s % this.route.length],
          t = this.route.tangents[s % this.route.length];
        out.push({
          x: p.x,
          y: p.y,
          z: p.z,
          angle: Math.atan2(t.z, t.x),
          half: this.route.at(s).half + 1.6,
          height: kind === 'pass' ? 6.4 : 7.6,
          depth: 7,
        });
      }
    }
    return out;
  }

  update(eye: Vector3, budget = 5) {
    this.landmarks.update(eye);
    this.grid.update(eye);
    this.parked.update(eye);
    if (this.highway.update(eye.x, eye.z, budget)) return;
    const busy = this.terrain.update(eye.x, eye.z, budget);
    this.grass.update(eye, budget * 0.4);
    this.town.update(eye, busy ? 0 : budget * 0.6);
    this.forest.update(eye, busy ? 0 : budget);
  }

  /** Build everything around a point before the first frame. */
  settle(eye: Vector3) {
    const start = performance.now();
    while (this.highway.update(eye.x, eye.z, 200) && performance.now() - start < 9000);
    this.highway.update(eye.x, eye.z, 0);
    while (this.terrain.update(eye.x, eye.z, 200) && performance.now() - start < 9000);
    while (this.forest.update(eye, 200) && performance.now() - start < 15000);
    while (this.grass.update(eye, 200) && performance.now() - start < 16000);
    while (this.town.update(eye, 200) && performance.now() - start < 19000);
  }

  dispose() {
    this.terrain?.dispose();
    this.forest?.dispose();
    this.grass?.dispose();
    this.town?.dispose();
    this.landmarks?.dispose();
    this.grid?.dispose();
    this.life?.dispose();
    this.parked?.dispose();
    this.facade?.signs.texture.dispose();
    this.facade?.material.dispose();
    this.water?.dispose();
    this.highway?.dispose();
    this.materials?.dispose();
    this.sheet.dispose();
    this.group.removeFromParent();
  }
}
