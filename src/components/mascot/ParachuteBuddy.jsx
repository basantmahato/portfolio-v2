import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from 'motion/react';
import confetti from 'canvas-confetti';
import Buddy from './Buddy';
import Parachute, { CHUTE_H } from './Parachute';
import { onLaunch, onSay } from './buddyBus';
import './buddy.css';

const SIZE = 56;
const GROUND = 4; // px above the bottom edge of the viewport
const GRAVITY = 2600; // px/s²
const TERMINAL = 82; // parachute descent speed, px/s
const DEPLOY_MIN = 90; // must be at least this high for the chute to open
const MAX_THROW = 2400;
const DRAG_KEY = 'bit-has-been-dragged';

const CLICK_LINES = [
  "hi! I'm Basant, pocket-sized 👋",
  'I fix bugs in about a day 🐛',
  'psst… try throwing me',
  'yes, the hair is real 💇‍♂️',
  'currently shipping Next.js + NestJS',
  'hire me, I bring my own parachute 🪂',
];
const GRAB_LINES = ['wheee!', 'whoa whoa whoa', 'up we go!', 'hold me tight!'];
const LAND_LINES = ['nailed it ✨', 'smooth landing!', 'again! again!', '10/10 landing', 'touchdown 🛬'];
const HARD_LINES = ['oof!', 'ouch, my pixels', 'I bounce, sort of'];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export default function ParachuteBuddy() {
  const reduced = useReducedMotion();
  const [mode, setModeState] = useState('idle');
  const [chute, setChute] = useState('closed');
  const [bubble, setBubble] = useState(null);
  const [dust, setDust] = useState(0);

  const btnRef = useRef(null);
  const reducedRef = useRef(reduced);
  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  // Motion values: written by the rAF loop, no React re-render per frame
  const x = useMotionValue(-200);
  const ty = useMotionValue(0);
  const rot = useMotionValue(0);
  const originY = useMotionValue(1);
  const sx = useMotionValue(1);
  const sy = useMotionValue(1);
  const eyeX = useMotionValue(0);
  const eyeY = useMotionValue(0);
  const shadowX = useMotionValue(-200);
  const shadowScale = useMotionValue(1);
  const shadowOpacity = useMotionValue(1);

  useEffect(() => {
    const p = {
      mode: 'idle',
      x: Math.max(SIZE, window.innerWidth - 110),
      y: 0,
      vx: 0,
      vy: 0,
      r: 0,
      rv: 0,
      o: 1,
      phase: 0,
      fallT: 0,
      canDeploy: false,
      idleUntil: performance.now() + 5000,
      walkTarget: 0,
      down: null,
      dragging: false,
      offX: 0,
      offY: 0,
      lastT: 0,
      landings: 0,
      hinting: false,
      mouse: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
      ex: 0,
      ey: 0,
    };
    const timers = new Set();
    const later = (fn, ms) => {
      const id = setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };
    const clearTimers = () => {
      timers.forEach(clearTimeout);
      timers.clear();
    };

    const setMode = (m) => {
      if (p.mode === m) return;
      p.mode = m;
      setModeState(m);
    };

    let bubbleTimer;
    const showBubble = (text, ms = 2400) => {
      clearTimeout(bubbleTimer);
      const side = p.x > window.innerWidth / 2 ? 'left' : 'right';
      setBubble({ text, side, id: Math.random() });
      if (Number.isFinite(ms)) bubbleTimer = setTimeout(() => setBubble(null), ms);
    };

    const enterChute = () => {
      p.canDeploy = false;
      p.phase = 0;
      setMode('chute');
      setChute('open');
    };

    const land = (from) => {
      const impact = -p.vy;
      p.y = 0;
      p.vy = 0;
      p.vx = 0;
      setMode('land');
      setDust((d) => d + 1);
      const hard = from === 'fall' && impact > 900;
      animate(sy, [1, hard ? 0.55 : 0.7, 1.12, 0.97, 1], { duration: 0.55, ease: 'easeOut' });
      animate(sx, [1, hard ? 1.35 : 1.22, 0.92, 1.02, 1], { duration: 0.55, ease: 'easeOut' });

      if (from === 'chute') {
        setChute('fold');
        p.landings += 1;
        const n = p.landings;
        later(() => {
          setMode('wave');
          showBubble(n % 5 === 0 ? `landing #${n}! 🎉` : n === 1 ? pick(LAND_LINES) : `${pick(LAND_LINES)} (#${n})`);
          if (n % 5 === 0) {
            confetti({
              particleCount: 70,
              spread: 70,
              startVelocity: 32,
              origin: { x: p.x / window.innerWidth, y: 0.95 },
              colors: ['#ff5a1f', '#ffd23f', '#2f6bff', '#13a37f', '#ff8fb1'],
              disableForReducedMotion: true,
            });
          }
        }, 480);
        later(() => setChute('closed'), 900);
        later(() => {
          setMode('idle');
          p.idleUntil = performance.now() + 3000 + Math.random() * 4000;
          maybeHint();
        }, 2300);
      } else {
        if (hard) showBubble(pick(HARD_LINES), 1500);
        later(() => {
          setMode('idle');
          p.idleUntil = performance.now() + 3000 + Math.random() * 4000;
        }, 600);
      }
    };

    const maybeHint = () => {
      let dragged = false;
      try {
        dragged = localStorage.getItem(DRAG_KEY) === '1';
      } catch {
        /* storage blocked */
      }
      if (dragged || p.hintShown) return;
      p.hintShown = true;
      later(() => {
        if (p.mode !== 'idle' && p.mode !== 'walk') return;
        p.hinting = true;
        setMode('idle');
        showBubble('psst… drag me up! ☝️', Infinity);
      }, 1400);
    };

    const launch = () => {
      if (!['idle', 'walk', 'wave', 'land'].includes(p.mode)) return;
      clearTimers();
      p.hinting = false;
      if (reducedRef.current) {
        showBubble("I'd jump, but you prefer less motion 🙂");
        return;
      }
      setChute('closed');
      p.vy = 1550;
      p.vx = (p.x > window.innerWidth / 2 ? -1 : 1) * (120 + Math.random() * 160);
      p.fallT = 0;
      p.canDeploy = true;
      setMode('fall');
      showBubble('to the sky! 🚀', 1400);
    };

    // ---------- pointer interaction ----------
    const btn = btnRef.current;
    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      btn.setPointerCapture?.(e.pointerId);
      p.down = { x: e.clientX, y: e.clientY };
      p.dragging = false;
    };
    const startDrag = (e) => {
      p.dragging = true;
      clearTimers();
      if (p.mode === 'chute') setChute('fold');
      setMode('grabbed');
      p.hinting = false;
      try {
        localStorage.setItem(DRAG_KEY, '1');
      } catch {
        /* storage blocked */
      }
      p.offX = e.clientX - p.x;
      p.offY = window.innerHeight - e.clientY - p.y;
      p.vx = 0;
      p.vy = 0;
      p.lastT = performance.now();
      showBubble(pick(GRAB_LINES), 1600);
    };
    const onMove = (e) => {
      p.mouse.x = e.clientX;
      p.mouse.y = e.clientY;
      if (!p.down) return;
      if (!p.dragging) {
        if (Math.hypot(e.clientX - p.down.x, e.clientY - p.down.y) < 5) return;
        startDrag(e);
      }
      const now = performance.now();
      const dt = Math.max(0.004, (now - p.lastT) / 1000);
      const nx = e.clientX - p.offX;
      const ny = Math.max(0, window.innerHeight - e.clientY - p.offY);
      p.vx += ((nx - p.x) / dt - p.vx) * 0.35;
      p.vy += ((ny - p.y) / dt - p.vy) * 0.35;
      p.x = nx;
      p.y = ny;
      p.lastT = now;
    };
    const onUp = () => {
      if (!p.down) return;
      const wasDragging = p.dragging;
      p.down = null;
      p.dragging = false;
      if (wasDragging) {
        const speed = Math.hypot(p.vx, p.vy);
        if (speed > MAX_THROW) {
          p.vx *= MAX_THROW / speed;
          p.vy *= MAX_THROW / speed;
        }
        if (reducedRef.current) {
          p.y = 0;
          p.vx = p.vy = 0;
          setChute('closed');
          setMode('idle');
          return;
        }
        p.fallT = 0;
        p.canDeploy = true;
        setChute('closed');
        setMode('fall');
      } else {
        // simple click: say hi
        clearTimers();
        p.hinting = false;
        if (['idle', 'walk', 'wave'].includes(p.mode)) {
          setMode('wave');
          later(() => setMode('idle'), 1800);
        }
        showBubble(pick(CLICK_LINES));
      }
    };
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        launch();
      }
    };

    btn.addEventListener('pointerdown', onDown);
    btn.addEventListener('keydown', onKey);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    const offSay = onSay(({ text, ms }) => {
      if (p.mode === 'grabbed' || p.hinting) return;
      showBubble(text, ms);
    });
    const offLaunch = onLaunch(launch);

    // ---------- intro: Bit parachutes in ----------
    if (reducedRef.current) {
      later(() => maybeHint(), 2500);
    } else {
      p.y = window.innerHeight * 0.72;
      p.vy = -TERMINAL;
      later(enterChute, 50);
    }

    // ---------- physics loop ----------
    let raf;
    let last = performance.now();
    const spring = (target, k, d, dt) => {
      p.rv += ((target - p.r) * k - p.rv * d) * dt;
      p.r += p.rv * dt;
    };

    const tick = (now) => {
      const dt = Math.min(0.034, (now - last) / 1000);
      last = now;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const m = p.mode;
      let originTarget = 1;
      let lookX = null;

      if (m === 'grabbed') {
        if (now - p.lastT > 70) {
          p.vx *= 0.82;
          p.vy *= 0.82;
        }
        spring(clamp(-p.vx * 0.028, -42, 42), 140, 9, dt);
        originTarget = CHUTE_H / (CHUTE_H + SIZE);
      } else if (m === 'fall') {
        p.fallT += dt;
        p.vy -= GRAVITY * dt;
        p.vx *= Math.exp(-dt * 0.5);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        spring(clamp(p.vx * 0.03, -30, 30), 90, 8, dt);
        originTarget = (CHUTE_H + SIZE / 2) / (CHUTE_H + SIZE);
        if (p.canDeploy && p.vy < 0 && p.y > DEPLOY_MIN && p.fallT > 0.12) enterChute();
      } else if (m === 'chute') {
        p.vy += (-TERMINAL - p.vy) * Math.min(1, dt * 3.4);
        p.phase += dt * 2.1;
        p.vx *= Math.exp(-dt * 0.85);
        p.x += (p.vx + Math.cos(p.phase) * 36) * dt;
        p.y += p.vy * dt;
        spring(Math.sin(p.phase) * 13 + clamp(p.vx * 0.02, -16, 16), 60, 6, dt);
        originTarget = 0.12;
      } else if (m === 'walk') {
        const dir = Math.sign(p.walkTarget - p.x) || 1;
        p.x += dir * 46 * dt;
        p.r = Math.sin(now / 85) * 5;
        p.rv = 0;
        lookX = dir;
        if (Math.abs(p.walkTarget - p.x) < 2 || p.x <= SIZE / 2 + 6 || p.x >= vw - SIZE / 2 - 6) {
          setMode('idle');
          p.idleUntil = now + 4000 + Math.random() * 6000;
        }
      } else {
        spring(0, 120, 12, dt);
        if (m === 'idle' && !p.hinting && !reducedRef.current && now > p.idleUntil) {
          const dist = (60 + Math.random() * 150) * (Math.random() > 0.5 ? 1 : -1);
          p.walkTarget = clamp(p.x + dist, SIZE, vw - SIZE);
          setMode('walk');
        }
      }

      // walls & ceiling
      const minX = SIZE / 2 + 4;
      const maxX = vw - SIZE / 2 - 4;
      if (p.x < minX) {
        p.x = minX;
        p.vx = Math.abs(p.vx) * 0.45;
      } else if (p.x > maxX) {
        p.x = maxX;
        p.vx = -Math.abs(p.vx) * 0.45;
      }
      const maxY = vh - SIZE - GROUND - (m === 'chute' ? CHUTE_H : 16);
      if (p.y > maxY) {
        p.y = maxY;
        if (p.vy > 0) p.vy = m === 'grabbed' ? p.vy : -p.vy * 0.2;
      }
      if ((m === 'fall' || m === 'chute') && p.y <= 0) land(m);

      // eyes follow the cursor (or walking direction)
      const tx = lookX ?? clamp((p.mouse.x - p.x) / 180, -1.3, 1.3);
      const ty2 = lookX != null ? 0 : clamp((p.mouse.y - (vh - p.y - GROUND - SIZE * 0.6)) / 220, -1, 1.2);
      p.ex += (tx - p.ex) * Math.min(1, dt * 10);
      p.ey += (ty2 - p.ey) * Math.min(1, dt * 10);

      p.o += (originTarget - p.o) * Math.min(1, dt * 6);

      x.set(p.x - SIZE / 2);
      ty.set(-(p.y + GROUND));
      rot.set(p.r);
      originY.set(p.o);
      eyeX.set(p.ex);
      eyeY.set(p.ey);
      shadowX.set(p.x - 22);
      const h = clamp(p.y / 380, 0, 1);
      shadowScale.set(1 - h * 0.7);
      shadowOpacity.set(1 - h * 0.85);

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimers();
      clearTimeout(bubbleTimer);
      btn.removeEventListener('pointerdown', onDown);
      btn.removeEventListener('keydown', onKey);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      offSay();
      offLaunch();
    };
  }, [x, ty, rot, originY, sx, sy, eyeX, eyeY, shadowX, shadowScale, shadowOpacity]);

  return (
    <>
      <motion.div
        className="bit-shadow"
        style={{ x: shadowX, scale: shadowScale, opacity: shadowOpacity }}
        aria-hidden="true"
      />
      <motion.div className="bit-root" style={{ x, y: ty }}>
        <AnimatePresence>
          {bubble && (
            <motion.div
              key={bubble.id}
              role="status"
              className={`bit-bubble side-${bubble.side}`}
              initial={{ opacity: 0, scale: 0.6, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 4, transition: { duration: 0.15 } }}
              transition={{ type: 'spring', stiffness: 520, damping: 24 }}
            >
              {bubble.text}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div className="bit-swing" style={{ rotate: rot, originY, originX: 0.5 }}>
          <Parachute state={chute} />
          <button
            ref={btnRef}
            type="button"
            className="bit-hit"
            aria-label="Mini Basant, the parachute buddy. Drag him up and let go, or press Enter to launch."
            data-cursor="grab"
          >
            <motion.div style={{ scaleX: sx, scaleY: sy, originY: 1 }}>
              <Buddy mode={mode} eyeX={eyeX} eyeY={eyeY} size={SIZE} />
            </motion.div>
          </button>
        </motion.div>

        <AnimatePresence>
          {dust > 0 && (
            <motion.div key={dust} className="bit-dust" aria-hidden="true">
              {[-1, -0.5, 0.5, 1].map((d) => (
                <motion.span
                  key={d}
                  initial={{ x: 0, y: 0, opacity: 0.9, scale: 1 }}
                  animate={{ x: d * 34, y: -10 - Math.abs(d) * 6, opacity: 0, scale: 0.3 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
