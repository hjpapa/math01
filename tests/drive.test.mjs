import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';

// Load the same TS, JSON overlays and module boundaries as the app. No web server or network.
const server = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
});
after(() => server.close());
const fromApp = (file) => server.ssrLoadModule('/src/' + file + '.ts');
const { MISSIONS, MissionRun, missionById } = await fromApp('game/missions');
const { placeAt } = await fromApp('game/places');
const routes = await fromApp('game/route');
const { loadPack } = await fromApp('world/pack');
const { bearing, geographic, locate, startLinks } = await fromApp('game/geography');
const { directory } = await fromApp('ui/nearby');
const { Ground } = await fromApp('world/ground');
const { Masonry, raise } = await fromApp('world/town');
const { ShopSigns } = await fromApp('world/frontage');
const { footpaths, walkingWeather, stride } = await fromApp('world/footpaths');
const { walkerGeometry } = await fromApp('world/walkers');
const { buildModel } = await fromApp('vehicles/shell');
const { CARS, Drive } = await fromApp('game/drive');
const { parseTrip, sharedStart, shareTrip } = await fromApp('game/trip');

test('free-drive links retain a metre within the loop, without overriding tours or missions', () => {
  const trip = parseTrip({ course: 'west', model: 'lx3', paint: 1, departure: 2 });
  for (const [where, at, departure] of [[5661.91, 5662, 6], [0, 0, 0], [-1, 6249, 7], [6250.25, 0, 0], [6249.9, 0, 0], [5990, 5990, 7]]) {
    const q = shareTrip(trip, where);
    assert.deepEqual(sharedStart(q, trip), { at, departure });
    assert.equal(+q.get('stop'), departure);
    assert.equal(q.get('model'), 'lx3');
  }
  assert.equal(trip.departure, 2);
  for (const at of ['', '6250', '-5', '12m', '1.5', 'Infinity', '1e2', '17&mission=wonang', '17&place=new-town'])
    assert.equal(sharedStart(new URLSearchParams('course=west&at=' + at), trip), undefined);
  const normal = shareTrip(trip, 5622);
  assert.equal(sharedStart(normal, { ...trip, classic: true }), undefined);
  assert.equal(sharedStart(normal, { ...trip, course: 'lake' }), undefined);
  assert.equal(shareTrip(trip).get('stop'), '2');
  const mission = shareTrip(trip, 5622, 'wonang');
  assert.equal(mission.get('mission'), 'wonang');
  assert.ok(!mission.has('stop') && !mission.has('at'));
});

test('the nearby map lists recorded shop levels separately from inferred ones', () => {
  const entries = [['A', 'cafe', 2, 1], ['B', 'food', 1], ['C', 'store', 1, 1], ['D', 'food', 2, 1]];
  assert.equal(directory({ address: '원앙길', tenants: entries }), '원앙길 · 1층 C · 2층 A, D · 층 미상 B');
  assert.equal(directory({ address: '상가', tenants: [entries[1]] }), '상가 · B');
  assert.equal(bearing({ lat: 37, lon: 127 }, { lat: 37, lon: 126 }), 270);
});

test('two voluntary journeys per course, with stable IDs and reachable, ordered goals', () => {
  assert.equal(new Set(MISSIONS.map((m) => m.id)).size, 8);
  for (const key of Object.keys(routes.COURSES)) {
    assert.deepEqual(
      MISSIONS.filter((m) => m.course === key).map((m) => m.extended),
      [false, true],
    );
  }
  for (const m of MISSIONS) {
    const run = new MissionRun(m),
      length = routes.COURSES[m.course].length;
    let pos = m.start;
    assert.ok(m.finish - pos < length, m.id);
    assert.equal(m.tasks.filter((t) => t.action === 'photo').length, 1);
    for (const [i, t] of m.tasks.entries()) {
      assert.ok(t.from >= pos && t.to > t.from, m.id + ' / ' + t.name);
      assert.equal(run.index, i);
      assert.equal(run.inside(pos - 1), false);
      assert.equal(run.missed(t.to + 1), true);
      assert.equal(run.missed(t.to), false);
      const mid = (t.from + t.to) * 0.5;
      if (t.action === 'cruise') {
        assert.ok(t.to - t.from > t.metres);
        run.update(t.from - 1, 4);
        while (run.index === i && pos < t.to) {
          pos = Math.max(t.from, pos + 1);
          run.update(pos, t.limit / 3.6);
        }
      } else {
        for (const at of [t.from, mid, t.to]) assert.equal(placeAt(m.course, at % length)?.id, t.id, m.id);
        assert.equal(run.record(t.action, 'not the target', mid), false);
        assert.equal(run.record(t.action, t.id, t.from - 1), false);
        assert.equal(run.record(t.action === 'photo' ? 'view' : 'photo', t.id, mid), false);
        assert.equal(run.record(t.action, t.id, mid), true);
        pos = mid;
      }
      assert.equal(run.index, i + 1);
    }
    assert.equal(run.complete, true);
    assert.equal(run.retry(), undefined);
    assert.equal(run.update(pos + 1, 8), false);
  }
});

test('overspeed, moving backwards, repeating the same metres and jumping do not count', () => {
  const run = new MissionRun(missionById('wonang'));
  assert.equal(run.record('view', 'new-town', 5490), true);
  const { from, to } = run.task;
  run.update(from - 1, 7);
  run.update(from + 7, 7);
  assert.equal(run.credit, 7);
  run.update(from + 14, 10);
  run.update(from + 10, -4);
  run.update(from + 14, 4);
  run.update(from + 120, 4);
  run.update(from + 120, 0);
  assert.equal(run.credit, 7);
  assert.equal(run.update(to + 1, 7), false);
  assert.ok(run.retry() < from);
  assert.equal(run.index, 1);
  assert.equal(run.credit, 0);
  run.update(from, 6);
  for (let i = 1; i <= 70; i++) run.update(from + i, 6);
  assert.equal(run.task.id, 'west-library');
  assert.equal(run.record('photo', 'west-library', 105), false);
  assert.equal(run.record('photo', 'west-library', routes.COURSES.west.length + 105), true);
});

test('wardrobe, population and pace change with weather, season and time', () => {
  const profile = (weather, season = 'summer', time = 'day') => walkingWeather({ weather, season, time });
  assert.equal(profile('rain').outfit, 'rain');
  assert.equal(profile('fog').outfit, 'mist');
  assert.equal(profile('snow').outfit, 'cold');
  assert.equal(profile('clear', 'winter').outfit, 'cold');
  assert.equal(profile('clear').outfit, 'summer');
  assert.equal(profile('clear', 'spring').outfit, 'jacket');
  assert.ok(profile('snow').pace < profile('clear').pace && profile('rain').pace > profile('clear').pace);
  assert.ok(profile('clear', 'summer', 'night').density < profile('clear').density);
  for (const outfit of ['summer', 'rain', 'cold', 'mist', 'jacket'])
    for (let i = 0; i < 3; i++) {
      const g = walkerGeometry(outfit, i);
      assert.ok(g.attributes.position.count > 0);
      assert.equal(g.attributes.position.count, g.attributes.joint.count);
      for (const a of Object.values(g.attributes)) assert.ok(a.array.every(Number.isFinite));
      assert.ok(g.index.array.every((v) => v < g.attributes.position.count));
      g.dispose();
    }
});

test('each world keeps its measured centreline, surveyed sites, level plots and walkable paths', async (t) => {
  const reference = { west: [36, 145, 30], spa: [23, 27, 22], river: [60, 82, 39], lake: [212, 311, 51] };
  for (const [key, expected] of Object.entries(reference)) {
    await t.test(key, async (t) => {
      const raw = await readFile('public/world/' + key + '/base.bin');
      t.mock.method(globalThis, 'fetch', async () => new Response(raw));
      const pack = await loadPack(key);
      routes.selectRoute(key, pack);
      const route = routes.mapRoute,
        ground = new Ground(pack, route);
      assert.equal(route.length, routes.COURSES[key].length);
      const expectedLots = { west: 155, spa: 606, lake: 2283, river: 1655 };
      assert.equal(pack.lots.length, expectedLots[key]);
      for (const p of pack.lots) assert.ok(p.ring.length >= 6 && p.ring.every(Number.isFinite) && Number.isFinite(p.angle));
      for (const [i, [at, name]] of routes.COURSES[key].stops.entries()) {
        const { x, z } = route.points[at],
          [lon, lat] = routes.COURSES[key].locations[i];
        const pos = geographic(pack.origin, x, z);
        const error = Math.hypot((lon - pos.lon) * 88900, (lat - pos.lat) * 111000);
        assert.ok(error < 2, name + ' map error ' + error + 'm');
        const drive = new Drive('lx3', 'off');
        drive.moveTo(at);
        const here = locate(route, drive);
        assert.ok(Number.isFinite(here.heading) && here.heading >= 0 && here.heading < 360);
        assert.ok(here.pano.includes('map_action=pano') && here.naver.includes('map.naver.com/p?c='));
      }
      const shops = pack.houses.filter((h) => h.frontage);
      const infill = pack.houses.filter((h) => h.inferred);
      assert.deepEqual([shops.length, shops.flatMap((h) => h.frontage.tenants).length, infill.length], expected);
      if (key === 'west') await t.test('Wonang-gil shop parcels, lane changes, side streets and parking', () => {
        for (const [s, lanes, name] of [[5590, 2, '원앙길'], [5682, 1, '원앙길'], [5900, 2, '원앙4길']]) {
          const p = route.at(s);
          assert.deepEqual([p.name, p.lanes, p.speed], [name, lanes, 30]);
        }
        for (let s = 5470; s < 6200; s++)
          assert.ok(Math.abs(route.at(s).half - route.at(s + 1).half) < 0.2, 'abrupt taper at ' + s);
        const { x, z } = route.points[5682], spot = startLinks(key, 5682);
        assert.ok(Math.hypot(x - 371.83, z + 1282.25) < 0.2);
        const coords = geographic(pack.origin, x, z);
        assert.ok(Math.hypot((spot.lon - coords.lon) * 88900, (spot.lat - coords.lat) * 111000) < 1.4);
        assert.equal(ground.streets.list.size, 10);
        assert.equal(ground.streets.list.get(5711).width, 7.2);
        assert.equal(ground.streets.list.get(-5796).width, 4.2);
        const bays = ground.parking.bays;
        assert.ok(bays.length > 10);
        for (const b of bays) {
          assert.ok(ground.parking.includes(b.x, b.z));
          assert.ok([b.roll, b.pitch, b.y].every(Number.isFinite));
          assert.ok(bays.every((p) => p === b || Math.hypot(b.x - p.x, b.z - p.z) > 2.5));
        }
        const wonang = shops.filter((h) => h.frontage.finish);
        const tenants = wonang.flatMap((h) => h.frontage.tenants);
        assert.equal(new Set(wonang.map((h) => h.frontage.address)).size, 27);
        assert.equal(tenants.length, 128);
        assert.equal(tenants.filter((t) => t[3]).length, 94);
        assert.equal(pack.houses.filter((h) => h.adjusted).length, 27);
        assert.equal(pack.route.buildings.filter((b) => b[8].includes('메디컬타워')).length, 0);
        assert.equal(wonang.filter((h) => h.label?.includes('메디컬타워')).length, 1);
        const centre = wonang.find((h) => h.frontage.address === '중앙탑면 원앙길 15');
        assert.equal(centre.label, '이수타워');
        assert.equal(wonang.find((h) => h.frontage.address === '중앙탑면 원앙5길 36').label, '중앙탑빌딩');
        assert.equal(directory(centre.frontage, centre.label), '중앙탑면 원앙길 15 (이수타워) · 1층 이마트24, 마라야, 클린세탁소, 우주라이크 · 2층 국대부대찌개, 하오라이, 신두꺼비식당 · 5층 수');
        assert.ok(ground.passes(centre.x, centre.z)[0].side < 0);
        assert.ok(ground.parking.bays.every((b) => ground.passes(b.x, b.z)[0].side > 0));
        for (const { frontage, ring } of new Set([...wonang, ...pack.houses.filter((h) => h.adjusted)])) {
          for (let j = 0; j < ring.length; j += 2) {
            const x = ring[j], z = ring[j + 1], near = ground.passes(x, z)[0];
            if (near) assert.ok(near.out > routes.pavementDepth(near.profile), frontage?.address);
            for (const road of ground.streets.list.values()) {
              for (let dist = 6; dist <= road.length; dist += 2) {
                const point = road.point(dist, 0);
                assert.ok(Math.hypot(x - point[0], z - point[2]) > road.width / 2, frontage?.address);
              }
            }
          }
        }
      });
      else assert.ok(!ground.parking && !ground.streets);
      if (key === 'west') await t.test('the auto tour stays in the right-hand lane through both tapers and bends', () => {
        const keys = { up: false, down: false, left: false, right: false };
        for (const model of ['lx3', 'ioniq6']) {
          const drive = new Drive(model, 'off');
          drive.moveTo(5470);
          drive.auto = true;
          for (let n = 0; n < 60 * 100 && drive.distance < 6140; n++) {
            const before = drive.offset;
            drive.step(keys, 1 / 60);
            assert.ok(Math.abs(before - drive.offset) < 0.04, model + ' lateral jump');
            assert.ok(drive.offset > 1 && drive.offset < route.at(drive.distance).half - 1, model + ' left its lane');
          }
          assert.ok(drive.distance >= 6140, model + ' did not reach Wonang 4-gil');
        }
      });
      for (const h of new Set([...shops, ...infill])) {
        if (h.frontage) {
          assert.ok(h.frontage.address && Number.isFinite(h.frontage.bearing));
          for (const [name] of h.frontage.tenants) assert.ok(name.length);
        }
        const ys = Array.from({ length: h.ring.length / 2 }, (_, i) => ground.height(h.ring[i * 2], h.ring[i * 2 + 1]));
        assert.ok(Math.max(...ys) - Math.min(...ys) < 2, h.frontage?.address || h.label);
      }
      // Exercise the real atlas layout and mesh generation without requiring a GPU in CI.
      const noop = () => {};
      const paint = { beginPath: noop, moveTo: noop, lineTo: noop, closePath: noop, fill: noop, rect: noop, arc: noop, clip: noop,
        createLinearGradient: () => ({addColorStop: noop}), fillRect: noop, save: noop, restore: noop, translate: noop, rotate: noop, scale: noop, strokeRect: noop, fillText: noop };
      const savedDocument = globalThis.document;
      globalThis.document = { createElement: () => ({ getContext: () => paint }) };
      let signs;
      try {
        signs = new ShopSigns(pack.houses, false, 4);
      } finally {
        if (savedDocument) globalThis.document = savedDocument;
        else delete globalThis.document;
      }
      const mounted = new Set(), panels = new Map();
      const panel = signs.panel.bind(signs);
      signs.panel = (m, e, name, ...rest) => {
        const before = m.i.length;
        panel(m, e, name, ...rest);
        assert.ok(m.i.length > before, name);
        mounted.add(name);
        if (!rest[5]) panels.set(name, [rest[1], rest[3]]);
      };
      const fuel = t.mock.method(signs, 'forecourt');
      const missing = [];
      for (const h of shops) {
        const walls = new Masonry();
        mounted.clear();
        panels.clear();
        raise(walls, h, ground, true, signs);
        for (const [name] of h.frontage.tenants) if (!mounted.has(name)) missing.push(name);
        if (h.frontage.finish) {
          const ys = Array.from({ length: h.ring.length / 2 }, (_, i) => ground.height(h.ring[i * 2], h.ring[i * 2 + 1]));
          const floor = Math.min(...ys) * 0.4 + ys.reduce((a, b) => a + b) * 0.6 / ys.length;
          for (const [name, , level] of h.frontage.tenants) {
            const [y, size] = panels.get(name);
            const top = 4.25 + (level - 1) * 3.45;
            assert.ok(y - floor >= top - 2 && y - floor + size <= top + 0.08, name + ' / ' + level);
          }
        }
        assert.ok(walls.p.length && walls.p.every(Number.isFinite) && walls.t.every((v) => Number.isFinite(v)));
      }
      const stations = fuel.mock.calls.filter((c) => c.result).length;
      assert.equal(stations, { west: 1, spa: 3, river: 5, lake: 3 }[key]);
      signs.texture.dispose();
      assert.deepEqual(missing, []);
      for (const [x, z, a, len, label] of ground.gardens) {
        if (label) assert.ok(pack.houses.some((h) => h.label === label));
        for (let u = -len * 0.5; u < len * 0.5; u += 1) {
          const v = x + Math.cos(a) * u,
            w = z - Math.sin(a) * u;
          assert.ok(ground.passes(v, w).every((p) => p.out > 5.1));
          if (label && Math.abs(u) < 5.4) assert.ok(Math.abs(ground.height(v, w) - ground.height(x, z)) < 0.54);
        }
      }
      const paths = footpaths(route);
      assert.ok(paths.length > 0);
      for (const p of paths) {
        for (let at = p.start; at < p.end; at += 2) assert.ok(!route.at(at).span);
        for (const time of [0, 1, 100, 500]) {
          const a = stride(p, time, 1),
            b = stride(p, time + 0.05, 1);
          assert.ok(a.at >= p.start && a.at <= p.end);
          assert.ok(Math.abs(a.at - b.at) < 0.1);
        }
      }
    });
  }
});

test('LX3 and IONIQ 6 wheels, bodies, trim, lamps and drive characteristics', () => {
  for (const [kind, base] of [
    ['lx3', 2.97],
    ['ioniq6', 2.95],
  ]) {
    assert.equal(parseTrip({ model: kind }).model, kind);
    for (const level of [0.62, 1]) {
      const model = buildModel(kind, level);
      assert.equal(model.length, CARS[kind].size.long);
      assert.equal(model.width, CARS[kind].size.wide);
      assert.equal(model.wheels.length, 4);
      const axles = model.wheels.map((w) => w.z);
      assert.ok(Math.abs(Math.max(...axles) - Math.min(...axles) - base) < 0.01);
      for (const surface of ['paint', 'glass', 'chrome', 'tail', 'head', 'turn', 'plate']) assert.ok(model.body.has(surface), kind + ' ' + surface);
      for (const g of [...model.body.values(), ...model.wheel.values()]) {
        for (const a of Object.values(g.attributes)) assert.ok(a.array.every(Number.isFinite), kind);
        g.dispose();
      }
    }
  }
  const coast = { up: false, down: false, left: false, right: false };
  const suv = new Drive('lx3', 'off'),
    ev = new Drive('ioniq6', 'off');
  suv.speed = ev.speed = 18;
  for (let i = 0; i < 120; i++) {
    suv.step(coast, 1 / 120);
    ev.step(coast, 1 / 120);
  }
  assert.ok(ev.speed < suv.speed);
  assert.equal(ev.gear, 1);
});
