export const KEY_MAP = new Map([
  ['ArrowUp', 'up'],
  ['ArrowDown', 'down'],
  ['ArrowLeft', 'left'],
  ['ArrowRight', 'right'],
]);

export function createControls(i, e, t) {
  const n = {
    up: false,
    down: false,
    left: false,
    right: false,
  };
  let r,
    a = 0,
    o = 0;
  ((e.onpointerdown = (v) => {
    !t() ||
      r !== undefined ||
      v.button !== 0 ||
      ((r = v.pointerId), (a = v.clientX), e.setPointerCapture(v.pointerId));
  }),
    (e.onpointermove = (v) => {
      r === v.pointerId &&
        (o = Math.max(-1.42, Math.min(1.42, ((v.clientX - a) * 3) / Math.min(e.clientWidth, 900))));
    }));
  function s() {
    ((r = undefined), (o = 0));
  }
  e.onlostpointercapture =
    e.onpointerup =
    e.onpointercancel =
      (v) => {
        r === v.pointerId && s();
      };
  const f = new Set(),
    c = new Map(),
    u = Array.from(i.querySelectorAll('[data-control]')),
    l = (v) => v.dataset.control;
  function h() {
    const v = new Set([...f, ...c.values()]);
    for (const g of u) {
      const d = l(g);
      ((n[d] = v.has(d)), g.classList.toggle('held', n[d]));
    }
  }
  function p() {
    (s(), f.clear(), c.clear(), h());
  }
  (window.addEventListener('keydown', (v) => {
    const g = KEY_MAP.get(v.key);
    !g || v.metaKey || v.altKey || v.ctrlKey || !t() || (v.preventDefault(), v.repeat || (f.add(g), h()));
  }),
    window.addEventListener('keyup', (v) => {
      const g = KEY_MAP.get(v.key);
      g && f.delete(g) && h();
    }),
    i.addEventListener('contextmenu', (v) => v.preventDefault()));
  for (const v of u)
    ((v.onpointerdown = (g) => {
      !t() ||
        g.button !== 0 ||
        (g.preventDefault(), v.setPointerCapture(g.pointerId), c.set(g.pointerId, l(v)), h());
    }),
      (v.onpointermove = (g) => {
        if (!t() || !c.has(g.pointerId) || !v.hasPointerCapture(g.pointerId)) return;
        const d = u.find((w) => {
            if (w.parentElement !== v.parentElement) return false;
            const P = w.getBoundingClientRect();
            return (
              g.clientX >= P.left - 5 &&
              g.clientX <= P.right + 5 &&
              g.clientY >= P.top - 12 &&
              g.clientY <= P.bottom + 12
            );
          }),
          m = d ? l(d) : undefined;
        c.get(g.pointerId) !== m && (c.set(g.pointerId, m), h());
      }),
      (v.onlostpointercapture =
        v.onpointerup =
        v.onpointercancel =
          (g) => {
            c.delete(g.pointerId) && h();
          }));
  return {
    input: n,
    release: p,
    lookAngle: () => o,
  };
}
