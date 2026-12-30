import type { Input } from '../game/drive';

type Key = 'up' | 'down' | 'left' | 'right';

const KEYS: Record<string, Key> = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right',
};

/** Keyboard, touch pedals, gamepad, and dragging the view to look around. */
export function createControls(pad: HTMLElement, view: HTMLElement, active: () => boolean) {
  const input: Input = { up: false, down: false, left: false, right: false },
    held = new Set<Key>(),
    touches = new Map<number, Key | undefined>(),
    buttons = Array.from(pad.querySelectorAll<HTMLElement>('[data-control]')),
    keyOf = (b: HTMLElement) => b.dataset.control as Key;
  let pointer: number | undefined,
    from = 0,
    angle = 0;

  function apply() {
    const down = new Set([...held, ...touches.values()]);
    for (const key of ['up', 'down', 'left', 'right'] as const) input[key] = down.has(key);
    for (const b of buttons) b.classList.toggle('held', input[keyOf(b)]);
  }
  function endLook() {
    pointer = undefined;
    angle = 0;
  }
  function release() {
    endLook();
    held.clear();
    touches.clear();
    input.steer = undefined;
    apply();
  }

  view.addEventListener('pointerdown', (e) => {
    if (!active() || pointer !== undefined || e.button !== 0) return;
    pointer = e.pointerId;
    from = e.clientX;
    view.setPointerCapture(e.pointerId);
  });
  view.addEventListener('pointermove', (e) => {
    if (pointer === e.pointerId) angle = Math.max(-2.6, Math.min(2.6, ((e.clientX - from) * 3) / Math.min(view.clientWidth, 900)));
  });
  for (const type of ['lostpointercapture', 'pointerup', 'pointercancel'] as const)
    view.addEventListener(type, (e) => {
      if (pointer === e.pointerId) endLook();
    });

  window.addEventListener('keydown', (e) => {
    const key: Key | undefined = KEYS[e.code] ?? KEYS[e.key];
    if (!key || e.metaKey || e.altKey || e.ctrlKey || !active()) return;
    e.preventDefault();
    if (!e.repeat) {
      held.add(key);
      apply();
    }
  });
  window.addEventListener('keyup', (e) => {
    const key: Key | undefined = KEYS[e.code] ?? KEYS[e.key];
    if (key && held.delete(key)) apply();
  });
  pad.addEventListener('contextmenu', (e) => e.preventDefault());

  for (const b of buttons) {
    b.addEventListener('pointerdown', (e) => {
      if (!active() || e.button !== 0) return;
      e.preventDefault();
      b.setPointerCapture(e.pointerId);
      touches.set(e.pointerId, keyOf(b));
      apply();
    });
    // A thumb may slide from one pedal to its neighbour.
    b.addEventListener('pointermove', (e) => {
      if (!active() || !touches.has(e.pointerId) || !b.hasPointerCapture(e.pointerId)) return;
      const under = buttons.find((o) => {
          if (o.parentElement !== b.parentElement) return false;
          const r = o.getBoundingClientRect();
          return e.clientX >= r.left - 5 && e.clientX <= r.right + 5 && e.clientY >= r.top - 12 && e.clientY <= r.bottom + 12;
        }),
        key = under ? keyOf(under) : undefined;
      if (touches.get(e.pointerId) !== key) {
        touches.set(e.pointerId, key);
        apply();
      }
    });
    for (const type of ['lostpointercapture', 'pointerup', 'pointercancel'] as const)
      b.addEventListener(type, (e) => {
        if (touches.delete(e.pointerId)) apply();
      });
  }

  let padHeld = false;
  /** Read a connected gamepad; call once per frame. */
  function poll() {
    const g = navigator.getGamepads?.().find((p) => p?.connected && p.mapping === 'standard');
    if (!g) return;
    const x = g.axes[0] ?? 0,
      gas = (g.buttons[7]?.value ?? 0) > 0.15 || !!g.buttons[0]?.pressed || !!g.buttons[12]?.pressed,
      brake = (g.buttons[6]?.value ?? 0) > 0.15 || !!g.buttons[1]?.pressed || !!g.buttons[13]?.pressed,
      turn = Math.abs(x) > 0.12 ? Math.sign(x) * ((Math.abs(x) - 0.12) / 0.88) ** 1.4 : 0;
    if (!gas && !brake && !turn) {
      if (padHeld) {
        input.steer = undefined;
        apply();
      }
      padHeld = false;
      return;
    }
    padHeld = true;
    apply();
    input.up ||= gas;
    input.down ||= brake;
    input.steer = turn || undefined;
  }

  return { input, release, poll, lookAngle: () => angle, touched: () => input.up || input.down || input.left || input.right || !!input.steer };
}
