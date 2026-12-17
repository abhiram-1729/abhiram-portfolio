import { useEffect, useRef } from 'react';
import expressions from '~/assets/guide-expressions.png';
import poses from '~/assets/guide-poses.png';
import reactions from '~/assets/guide-reactions.png';
import s from './study.module.css';

// Each entry is a cell number and its duration in milliseconds.
const blink = [
  [1, 45],
  [2, 65],
  [1, 55],
];
const greeting = [
  [4, 170],
  [5, 80],
  [6, 95],
  [7, 300],
  [8, 70],
  [9, 160],
  [10, 220],
  [9, 85],
  [8, 55],
  [11, 360],
  [6, 95],
  [5, 90],
  [4, 250],
];
const idle = [
  [0, 3300],
  ...blink,
  [0, 4300],
  [12, 950],
  [0, 1400],
  ...blink,
  [0, 3500],
  [4, 1000],
  [15, 350],
  [0, 2800],
  ...blink,
  // Concentration, thought and recognition.
  [0, 2400],
  [20, 420],
  [16, 600],
  [18, 840],
  [0, 3300],
  ...blink,
  [0, 2500],
  [17, 460],
  [12, 480],
  [18, 650],
  [0, 3900],
  ...blink,
  [0, 2400],
  [21, 410],
  [22, 330],
  [19, 720],
  [0, 2800],
  ...blink,
  [0, 3400],
  [26, 580],
  [27, 310],
  [0, 3100],
  ...blink,
];
const delighted = [
  [13, 350],
  [22, 210],
  [23, 450],
  [14, 250],
  [25, 260],
  [4, 320],
  [15, 210],
  [0, 400],
];

// Eye opening centers and original iris centers, in 220px cell coordinates.
const eyes = {
  16: [
    [94, 102, 97, 102],
    [131, 98, 129, 98],
  ],
  19: [
    [93, 102, 96, 102],
    [130, 98, 128, 98],
  ],
  21: [
    [93, 101, 96, 101],
    [130, 96, 129, 96],
  ],
  22: [
    [93, 99, 96, 99],
    [130, 95, 128, 95],
  ],
  23: [
    [93, 99, 96, 99],
    [130, 95, 128, 95],
  ],
  0: [
    [93, 103, 96, 103],
    [130, 98, 128, 98],
  ],
  4: [
    [93, 102, 96, 102],
    [130, 97, 128, 97],
  ],
  5: [
    [93, 102, 96, 102],
    [130, 97, 128, 97],
  ],
  6: [
    [92, 102, 95, 102],
    [130, 97, 128, 97],
  ],
  7: [
    [92, 102, 95, 102],
    [130, 97, 128, 97],
  ],
  11: [
    [92, 102, 95, 102],
    [130, 97, 128, 97],
  ],
  12: [
    [96, 102, 99, 102],
    [134, 98, 131, 98],
  ],
  13: [
    [96, 99, 99, 99],
    [133, 98, 131, 98],
  ],
};

export function Portrait({ active = false, panel = false, paused = false }) {
  const canvas = useRef(null);
  const control = useRef(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext('2d');
    if (!ctx) return;
    const sheets = [poses, reactions, expressions].map(url => {
      const img = new Image();
      img.src = url;
      return img;
    });
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let ready = false,
      disposed = false,
      timer,
      raf,
      frame = 0,
      x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    let started = false;
    // Snapshot the displayed pose, including an unfinished transition on quick reversals.
    const previous = document.createElement('canvas');
    previous.width = previous.height = 220;
    const saved = previous.getContext('2d');
    let blending = false,
      since = 0,
      hovering = false;
    function changePose(next, smooth) {
      if (smooth && next !== frame && saved && !reduced.matches) {
        saved.clearRect(0, 0, 220, 220);
        saved.drawImage(el, 0, 0);
        since = performance.now();
        blending = true;
        if (!raf) raf = requestAnimationFrame(ease);
      } else if (!smooth) blending = false;
      frame = next;
      paint();
    }
    function paint() {
      if (!ready) return;
      const sheet = frame >= 16 ? 2 : frame >= 12 ? 1 : 0;
      const image = sheets[sheet];
      const cell = frame - [0, 12, 16][sheet];
      const cols = sheet === 1 ? 2 : 4;
      const u = (cell % cols) * 220,
        v = Math.floor(cell / cols) * 220;
      ctx.clearRect(0, 0, 220, 220);
      ctx.drawImage(image, u, v, 220, 220, 0, 0, 220, 220);
      if (reduced.matches) return;
      for (const [cx, cy, ix, iy] of eyes[frame] || []) {
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, cy, 9.6, frame === 13 ? 7 : 5.85, -0.12, 0, Math.PI * 2);
        ctx.clip();
        const shade = ctx.createLinearGradient(0, cy - 7, 0, cy + 7);
        shade.addColorStop(0, '#b3a29c');
        shade.addColorStop(0.5, '#fff8ed');
        shade.addColorStop(1, '#e1cec0');
        ctx.fillStyle = shade;
        ctx.fillRect(cx - 11, cy - 8, 22, 16);
        const dx = cx + 4.2 * x + (cx < 110 ? 0.8 : -0.8),
          dy = cy + 2.45 * y;
        ctx.beginPath();
        ctx.arc(dx, dy, 5.55, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(image, u + ix - 6, v + iy - 6, 12, 12, dx - 6, dy - 6, 12, 12);
        ctx.restore();
      }
      if (blending) {
        const t = Math.min(1, (performance.now() - since) / 340);
        const mix = t * t * (3 - 2 * t);
        ctx.save();
        ctx.globalCompositeOperation = 'destination-in';
        ctx.globalAlpha = mix;
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, 220, 220);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 1 - mix;
        ctx.drawImage(previous, 0, 0);
        ctx.restore();
        blending = t < 1;
      }
      el.hidden = false;
    }
    function ease() {
      x += (tx - x) * 0.29;
      y += (ty - y) * 0.29;
      paint();
      raf =
        blending || Math.abs(tx - x) + Math.abs(ty - y) > 0.008
          ? requestAnimationFrame(ease)
          : 0;
    }
    function aim(a, b) {
      tx = a;
      ty = b;
      if (!raf) raf = requestAnimationFrame(ease);
    }
    function track(e) {
      if (
        reduced.matches ||
        document.hidden ||
        e.pointerType === 'touch' ||
        control.current.paused
      )
        return;
      const box = el.getBoundingClientRect();
      const dx = e.clientX - box.left - box.width * 0.5,
        dy = e.clientY - box.top - box.height * 0.45;
      const d = Math.hypot(dx, dy, 85);
      aim(dx / d, dy / d);
    }
    function reset() {
      aim(0, 0);
    }
    function play(sequence, smoothStart = false) {
      clearTimeout(timer);
      if (reduced.matches || document.hidden) {
        blending = false;
        frame = 0;
        paint();
        return;
      }
      let i = 0;
      function step() {
        const [pose, delay] = sequence[i++];
        changePose(pose, smoothStart && i === 1);
        smoothStart = false;
        if (i === sequence.length) {
          sequence = idle;
          i = 0;
        }
        timer = setTimeout(step, delay);
      }
      step();
    }
    function update() {
      if (!ready) return;
      const state = control.current;
      if (state.paused) {
        clearTimeout(timer);
        return;
      }
      const leaving = hovering;
      hovering = state.active && !state.panel && !reduced.matches && !document.hidden;
      if (hovering) {
        clearTimeout(timer);
        changePose(4, true);
      } else {
        play(
          state.panel ? delighted : started ? idle : [[0, 1100], ...greeting],
          leaving
        );
      }
      started = true;
    }
    control.current = { update };
    Promise.all(sheets.map(img => img.decode()))
      .then(() => {
        if (!disposed) {
          ready = true;
          update();
        }
      })
      .catch(() => {
        /* The static portrait remains visible if decoding fails. */
      });
    window.addEventListener('pointermove', track, { passive: true });
    document.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    document.addEventListener('visibilitychange', update);
    reduced.addEventListener('change', update);
    return () => {
      disposed = true;
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', track);
      document.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      document.removeEventListener('visibilitychange', update);
      reduced.removeEventListener('change', update);
    };
  }, []);
  useEffect(() => {
    if (!control.current) return;
    Object.assign(control.current, { active, panel, paused });
    control.current.update();
  }, [active, panel, paused]);
  return (
    <span className={s.portrait} aria-hidden="true">
      <canvas hidden ref={canvas} width="220" height="220" />
      <img src={poses} draggable={false} alt="" />
    </span>
  );
}
