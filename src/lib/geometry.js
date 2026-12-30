import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  InstancedMesh,
  Int8BufferAttribute,
  Line,
  Mesh,
  Points,
  SRGBColorSpace,
  Texture,
  Uint8BufferAttribute,
} from 'three';

export function mergeGeometries(i, e = false) {
  const t = i[0].index !== null,
    n = new Set(Object.keys(i[0].attributes)),
    r = new Set(Object.keys(i[0].morphAttributes)),
    a = {},
    o = {},
    s = i[0].morphTargetsRelative,
    f = new BufferGeometry();
  let c = 0;
  for (let u = 0; u < i.length; ++u) {
    const l = i[u];
    let h = 0;
    if (t !== (l.index !== null))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            u +
            '. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.',
        ),
        null
      );
    for (const p in l.attributes) {
      if (!n.has(p))
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              u +
              '. All geometries must have compatible attributes; make sure "' +
              p +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        );
      (a[p] === undefined && (a[p] = []), a[p].push(l.attributes[p]), h++);
    }
    if (h !== n.size)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            u +
            '. Make sure all geometries have the same number of attributes.',
        ),
        null
      );
    if (s !== l.morphTargetsRelative)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            u +
            '. .morphTargetsRelative must be consistent throughout all geometries.',
        ),
        null
      );
    for (const p in l.morphAttributes) {
      if (!r.has(p))
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              u +
              '.  .morphAttributes must be consistent throughout all geometries.',
          ),
          null
        );
      (o[p] === undefined && (o[p] = []), o[p].push(l.morphAttributes[p]));
    }
    if (e) {
      let p;
      if (t) p = l.index.count;
      else if (l.attributes.position !== undefined) p = l.attributes.position.count;
      else
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              u +
              '. The geometry must have either an index or a position attribute',
          ),
          null
        );
      (f.addGroup(c, p, u), (c += p));
    }
  }
  if (t) {
    let u = 0;
    const l = [];
    for (let h = 0; h < i.length; ++h) {
      const p = i[h].index;
      for (let v = 0; v < p.count; ++v) l.push(p.getX(v) + u);
      u += i[h].attributes.position.count;
    }
    f.setIndex(l);
  }
  for (const u in a) {
    const l = mergeAttributes(a[u]);
    if (!l)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ' +
            u +
            ' attribute.',
        ),
        null
      );
    f.setAttribute(u, l);
  }
  for (const u in o) {
    const l = o[u][0].length;
    if (l === 0) break;
    ((f.morphAttributes = f.morphAttributes || {}), (f.morphAttributes[u] = []));
    for (let h = 0; h < l; ++h) {
      const p = [];
      for (let g = 0; g < o[u].length; ++g) p.push(o[u][g][h]);
      const v = mergeAttributes(p);
      if (!v)
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ' +
              u +
              ' morphAttribute.',
          ),
          null
        );
      f.morphAttributes[u].push(v);
    }
  }
  return f;
}

export function mergeAttributes(i) {
  let e,
    t,
    n,
    r = -1,
    a = 0;
  for (let c = 0; c < i.length; ++c) {
    const u = i[c];
    if ((e === undefined && (e = u.array.constructor), e !== u.array.constructor))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.',
        ),
        null
      );
    if ((t === undefined && (t = u.itemSize), t !== u.itemSize))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.',
        ),
        null
      );
    if ((n === undefined && (n = u.normalized), n !== u.normalized))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.',
        ),
        null
      );
    if ((r === -1 && (r = u.gpuType), r !== u.gpuType))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.',
        ),
        null
      );
    a += u.count * t;
  }
  const o = new e(a),
    s = new BufferAttribute(o, t, n);
  let f = 0;
  for (let c = 0; c < i.length; ++c) {
    const u = i[c];
    if (u.isInterleavedBufferAttribute) {
      const l = f / t;
      for (let h = 0, p = u.count; h < p; h++)
        for (let v = 0; v < t; v++) {
          const g = u.getComponent(h, v);
          s.setComponent(h + l, v, g);
        }
    } else o.set(u.array, f);
    f += u.count * t;
  }
  return (r !== undefined && (s.gpuType = r), s);
}

export function disposeTree(i) {
  i.removeFromParent();
  const e = new Set();
  i.traverse((t) => {
    if (t instanceof Mesh || t instanceof Line || t instanceof Points) {
      (t instanceof InstancedMesh && e.add(t), e.add(t.geometry));
      for (const n of Array.isArray(t.material) ? t.material : [t.material]) {
        e.add(n);
        for (const r of Object.values(n)) r instanceof Texture && e.add(r);
      }
    }
  });
  for (const t of e) t.dispose();
}

export function compactGeometry(i) {
  const e = i.getAttribute('normal');
  e?.array instanceof Float32Array &&
    i.setAttribute(
      'normal',
      new Int8BufferAttribute(
        Int8Array.from(e.array, (n) => Math.round(n * 127)),
        3,
        true,
      ),
    );
  const t = i.getAttribute('color');
  return (
    t?.array instanceof Float32Array &&
      i.setAttribute(
        'color',
        new Uint8BufferAttribute(
          Uint8Array.from(t.array, (n) => Math.round(Math.min(1, Math.max(n, 0)) * 255)),
          3,
          true,
        ),
      ),
    i
  );
}

export function canvas2d(i) {
  const e = document.createElement('canvas');
  return ((e.width = e.height = i), e.getContext('2d'));
}

export function signTexture(i) {
  const e = new CanvasTexture(i.canvas);
  return ((e.colorSpace = SRGBColorSpace), (e.anisotropy = 8), e);
}

export function signTexture4(i) {
  const e = new CanvasTexture(i.canvas);
  return ((e.colorSpace = SRGBColorSpace), (e.anisotropy = 4), e);
}
