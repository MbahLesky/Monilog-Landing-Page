'use client';

import { useEffect, useRef } from 'react';

const SPACING = 24;
const RADIUS = 170;

// The chart line that follows the mouse across the dots.
const curve = (x) => Math.sin(x * 0.017) * 26 + Math.sin(x * 0.041 + 1) * 13 - x * 0.16;

function draw(g, f, tone) {
  const dark = tone === 'dark';
  const quiet = tone === 'quiet';
  const base = dark ? '255,255,255' : '23,59,122';
  const hot = dark ? '8,210,181' : '8,134,127';
  const offset = curve(f.x);

  g.setTransform(f.scale, 0, 0, f.scale, 0, 0);
  g.clearRect(0, 0, f.w, f.h);

  for (let x = SPACING / 2; x < f.w; x += SPACING) {
    const near = f.on * Math.exp(-((x - f.x) ** 2) / (2 * RADIUS * RADIUS));
    const line = f.y + curve(x) - offset;
    for (let y = SPACING / 2; y < f.h; y += SPACING) {
      let glow;
      if (quiet) {
        // Quiet sections raise small bars of dots under the mouse.
        const top = 34 + 78 * Math.abs(Math.sin(x * 0.7));
        const up = f.y + 60 - y;
        glow = near * (up > 0 && up < top ? 0.55 : 0);
      } else {
        glow = near * (y > line ? Math.exp(-(y - line) / 90) : Math.exp(-((y - line) ** 2) / 200));
      }
      g.fillStyle = glow > 0.06 ? `rgba(${hot},${0.16 + glow * 0.7})` : `rgba(${base},${quiet ? 0.09 : 0.15})`;
      g.beginPath();
      g.arc(x, y - glow * 7, 1.2 + glow * 1.7, 0, 7);
      g.fill();
    }
  }

  if (f.on > 0.02 && !quiet) {
    const from = f.x - RADIUS * 2;
    const to = f.x + RADIUS * 2;
    const stroke = g.createLinearGradient(from, 0, to, 0);
    stroke.addColorStop(0, `rgba(${hot},0)`);
    stroke.addColorStop(0.5, `rgba(${hot},${0.75 * f.on})`);
    stroke.addColorStop(1, `rgba(${hot},0)`);
    g.strokeStyle = stroke;
    g.lineWidth = 2;
    g.beginPath();
    for (let x = from; x <= to; x += 6) g.lineTo(x, f.y + curve(x) - offset - 7);
    g.stroke();
  }
}

/** Dot pattern behind a section. It reacts to the mouse over its parent. */
export default function DotField({ tone = 'light', className }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas.parentElement;
    const g = canvas.getContext('2d');
    if (!g) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const f = { w: 0, h: 0, scale: 1, x: 0, y: 0, on: 0, tx: 0, ty: 0, ton: 0 };
    let raf = 0;

    const rest = () => {
      f.tx = f.w * 0.86;
      f.ty = Math.min(f.h * 0.5, 330);
      f.ton = tone !== 'quiet' && f.w > 900 ? 0.8 : 0;
    };
    const tick = () => {
      f.x += (f.tx - f.x) * 0.12;
      f.y += (f.ty - f.y) * 0.12;
      f.on += (f.ton - f.on) * 0.12;
      draw(g, f, tone);
      const left = Math.abs(f.tx - f.x) + Math.abs(f.ty - f.y) + Math.abs(f.ton - f.on) * 100;
      raf = left > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e) => {
      if (e.pointerType !== 'mouse' || reduced.matches) return;
      const box = canvas.getBoundingClientRect();
      f.tx = e.clientX - box.left;
      f.ty = e.clientY - box.top;
      f.ton = 1;
      start();
    };
    const onLeave = () => {
      if (reduced.matches) return;
      rest();
      start();
    };
    const observer = new ResizeObserver(() => {
      f.scale = Math.min(window.devicePixelRatio || 1, 2);
      f.w = canvas.clientWidth;
      f.h = canvas.clientHeight;
      canvas.width = f.w * f.scale;
      canvas.height = f.h * f.scale;
      rest();
      f.x = f.tx;
      f.y = f.ty;
      f.on = f.ton;
      draw(g, f, tone);
    });

    observer.observe(canvas);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, [tone]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
