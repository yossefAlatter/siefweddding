'use client';

import { useRef, useEffect } from 'react';

interface Heart {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseOpacity: number;
  rotation: number;
  rotationSpeed: number;
  life: number;
  maxLife: number;
}

function drawHeartShape(ctx: CanvasRenderingContext2D, cx: number, cy: number, sc: number) {
  const n = 60;
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * 2 * Math.PI;
    const x = cx + 16 * Math.pow(Math.sin(t), 3) * sc;
    const y = cy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * sc;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export default function HeartsPopup() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heartsRef = useRef<Heart[]>([]);
  const animFrameRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const spawnTimerRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const centerX = () => w / 2;
    const namesY = () => h * 0.42;

    startTimeRef.current = performance.now();
    spawnTimerRef.current = 0;
    heartsRef.current = [];

    const spawnHeart = () => {
      const sx = centerX() + (Math.random() - 0.5) * w * 0.4;
      const sy = namesY() + (Math.random() - 0.5) * h * 0.15;

      heartsRef.current.push({
        x: sx,
        y: sy,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -(1 + Math.random() * 2),
        size: 0.4 + Math.random() * 0.9,
        baseOpacity: 0.4 + Math.random() * 0.5,
        rotation: (Math.random() - 0.5) * 0.8,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        life: 0,
        maxLife: 4000 + Math.random() * 4000,
      });
    };

    const animate = (time: number) => {
      const elapsed = time - startTimeRef.current;
      ctx.clearRect(0, 0, w, h);

      if (elapsed > 2500) {
        spawnTimerRef.current += 16;
        const rate = Math.max(60, 180 - (elapsed - 2500) * 0.008);
        if (spawnTimerRef.current > rate) {
          spawnHeart();
          spawnTimerRef.current = 0;
        }
      }

      heartsRef.current = heartsRef.current.filter((heart) => {
        heart.life += 16;
        if (heart.life > heart.maxLife) return false;

        heart.x += heart.vx;
        heart.y += heart.vy;
        heart.vy *= 0.9995;
        heart.vx += (Math.random() - 0.5) * 0.03;
        heart.rotation += heart.rotationSpeed;

        const lifeRatio = heart.life / heart.maxLife;
        const fadeIn = Math.min(1, heart.life / 600);
        const fadeOut = lifeRatio > 0.6 ? 1 - (lifeRatio - 0.6) / 0.4 : 1;
        const opacity = fadeIn * fadeOut * heart.baseOpacity;

        ctx.save();
        ctx.globalAlpha = opacity * 0.1;
        ctx.translate(heart.x + 6, heart.y + 8);
        ctx.rotate(heart.rotation);
        drawHeartShape(ctx, 0, 0, heart.size * 1.5);
        ctx.fillStyle = '#2a0e15';
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = opacity * 0.18;
        ctx.translate(heart.x + 3, heart.y + 4);
        ctx.rotate(heart.rotation);
        drawHeartShape(ctx, 0, 0, heart.size * 1.2);
        ctx.fillStyle = 'rgba(183, 110, 121, 0.3)';
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.translate(heart.x, heart.y);
        ctx.rotate(heart.rotation);
        drawHeartShape(ctx, 0, 0, heart.size);
        ctx.fillStyle = '#B76E79';
        ctx.fill();
        ctx.restore();

        return true;
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 50 }}
    />
  );
}
