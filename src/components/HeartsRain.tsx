'use client';

import { useRef, useEffect } from 'react';

const GOLD = '#B76E79';

/* ── parametric heart ───────────────────────────────────── */
function heartPts(cx: number, cy: number, sc: number, n = 80) {
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2;
    const s = Math.sin(t);
    pts.push({
      x: cx + 16 * s * s * s * sc,
      y: cy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * sc,
    });
  }
  return pts;
}

function drawHeart(ctx: CanvasRenderingContext2D, cx: number, cy: number, sc: number, alpha: number) {
  const pts = heartPts(cx, cy, sc);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/* ── raindrop ───────────────────────────────────────────── */
interface Drop {
  x: number;
  y: number;
  speed: number;
  size: number;
  alpha: number;
  wobbleAmp: number;
  wobbleFreq: number;
  wobblePhase: number;
}

function createDrop(w: number, h: number, randomY: boolean): Drop {
  return {
    x: Math.random() * w,
    y: randomY ? Math.random() * h : -20,
    speed: 0.25 + Math.random() * 0.65,
    size: 0.018 + Math.random() * 0.035,
    alpha: 0.035 + Math.random() * 0.09,
    wobbleAmp: 0.15 + Math.random() * 0.50,
    wobbleFreq: 0.0008 + Math.random() * 0.0018,
    wobblePhase: Math.random() * Math.PI * 2,
  };
}

/* ═══════════════════════════════════════════════════════════ */
export default function HeartsRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    let w = 0;
    let h = 0;
    let raf: number;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    const COUNT = 30;
    const drops: Drop[] = [];
    for (let i = 0; i < COUNT; i++) {
      drops.push(createDrop(w, h, true));
    }

    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      for (const d of drops) {
        d.y += d.speed * dt * 0.06;
        d.x += Math.sin(now * d.wobbleFreq + d.wobblePhase) * d.wobbleAmp;

        if (d.y > h + 30) {
          Object.assign(d, createDrop(w, h, false));
        }

        drawHeart(ctx, d.x, d.y, d.size, d.alpha);
      }

      ctx.restore();
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
