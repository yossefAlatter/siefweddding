'use client';

import { useRef, useEffect, useState } from 'react';
import { useTranslation } from '@/lib/TranslationProvider';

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

function drawLine(
  ctx: CanvasRenderingContext2D,
  x1: number, y1: number,
  x2: number, y2: number,
  progress: number,
  color: string,
  width: number,
  opacity: number,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 + dx * progress, y1 + dy * progress);
  ctx.stroke();
  ctx.restore();
}

function drawFlourish(
  ctx: CanvasRenderingContext2D,
  cx: number, cy: number,
  progress: number,
  scale: number,
  flip: boolean,
  color: string,
  opacity: number,
) {
  const s = scale;
  const dir = flip ? -1 : 1;
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.8 * s;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.bezierCurveTo(
    cx + dir * 8 * s * progress, cy - 8 * s * progress,
    cx + dir * 18 * s * progress, cy - 4 * s * progress,
    cx + dir * 16 * s * progress, cy + 6 * s * progress,
  );
  ctx.stroke();

  if (progress > 0.4) {
    const p2 = Math.min(1, (progress - 0.4) / 0.6);
    ctx.beginPath();
    ctx.moveTo(cx + dir * 12 * s * p2, cy + 1 * s * p2);
    ctx.quadraticCurveTo(
      cx + dir * 18 * s * p2, cy - 8 * s * p2,
      cx + dir * 8 * s * p2, cy - 12 * s * p2,
    );
    ctx.stroke();
  }

  ctx.restore();
}

export default function NameCanvas({ onComplete }: { onComplete?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { locale } = useTranslation();
  const [dimensions, setDimensions] = useState({ width: 600, height: 400 });
  const heartsRef = useRef<Heart[]>([]);
  const animFrameRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const spawnTimerRef = useRef<number>(0);
  const completedRef = useRef(false);

  const isAr = locale === 'ar';
  const firstName = isAr ? 'سيف' : 'Seif';
  const secondName = isAr ? 'منه' : 'Menna';
  const ampChar = isAr ? 'و' : '&';

  useEffect(() => {
    const update = () => {
      const w = Math.min(window.innerWidth - 32, 700);
      const h = w * 0.7;
      setDimensions({ width: w, height: h });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const { width, height } = dimensions;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const centerX = width / 2;
    const seifY = height * 0.4;
    const mennaY = height * 0.82;
    const ampY = (seifY + mennaY) / 2;

    const seifSize = isAr ? width * 0.2 : width * 0.17;
    const mennaSize = isAr ? width * 0.18 : width * 0.15;
    const ampSize = isAr ? width * 0.11 : width * 0.09;

    const nameFont = isAr ? "'Aref Ruqaa', serif" : "'Pinyon Script', cursive";
    const s = width / 700;

    const seifLineHalf = seifSize * (isAr ? 1.8 : 2.5);
    const mennaLineHalf = mennaSize * (isAr ? 1.8 : 2.5);
    const seifLineEnd = seifSize * 1.1;
    const mennaLineEnd = mennaSize * 1.1;

    const topOrnY = seifY - height * 0.13;
    const bottomOrnY = mennaY + height * 0.13;

    startTimeRef.current = performance.now();
    spawnTimerRef.current = 0;
    completedRef.current = false;
    heartsRef.current = [];

    const spawnHeart = () => {
      const which = Math.random();
      let spawnY: number;
      if (which < 0.4) spawnY = seifY;
      else if (which < 0.8) spawnY = mennaY;
      else spawnY = ampY;
      const spawnX = centerX + (Math.random() - 0.5) * width * 0.3;

      heartsRef.current.push({
        x: spawnX,
        y: spawnY,
        vx: (Math.random() - 0.5) * 0.8,
        vy: -(0.8 + Math.random() * 1.5),
        size: 0.15 + Math.random() * 0.4,
        baseOpacity: 0.5 + Math.random() * 0.5,
        rotation: (Math.random() - 0.5) * 0.6,
        rotationSpeed: (Math.random() - 0.5) * 0.015,
        life: 0,
        maxLife: 2500 + Math.random() * 2500,
      });
    };

    const animate = (time: number) => {
      const elapsed = time - startTimeRef.current;
      ctx.clearRect(0, 0, width, height);

      const namesOpacity = Math.min(1, elapsed / 1800);
      const lineProgress = Math.min(1, Math.max(0, (elapsed - 800) / 1200));
      const flourishProgress = Math.min(1, Math.max(0, (elapsed - 1200) / 1500));
      const ornamentProgress = Math.min(1, Math.max(0, (elapsed - 1600) / 1400));

      drawLine(ctx, centerX - seifLineHalf, seifY, centerX - seifLineEnd, seifY, lineProgress, '#B76E79', 1, namesOpacity * 0.3);
      drawLine(ctx, centerX + seifLineEnd, seifY, centerX + seifLineHalf, seifY, lineProgress, '#B76E79', 1, namesOpacity * 0.3);
      drawLine(ctx, centerX - mennaLineHalf, mennaY, centerX - mennaLineEnd, mennaY, lineProgress, '#B76E79', 1, namesOpacity * 0.3);
      drawLine(ctx, centerX + mennaLineEnd, mennaY, centerX + mennaLineHalf, mennaY, lineProgress, '#B76E79', 1, namesOpacity * 0.3);

      if (ornamentProgress > 0) {
        drawFlourish(ctx, centerX, topOrnY, ornamentProgress, s, false, '#B76E79', namesOpacity * 0.35);
        drawFlourish(ctx, centerX, topOrnY, ornamentProgress, s, true, '#B76E79', namesOpacity * 0.35);
        drawFlourish(ctx, centerX, bottomOrnY, ornamentProgress, s, false, '#B76E79', namesOpacity * 0.35);
        drawFlourish(ctx, centerX, bottomOrnY, ornamentProgress, s, true, '#B76E79', namesOpacity * 0.35);

        ctx.save();
        ctx.globalAlpha = namesOpacity * ornamentProgress * 0.4;
        ctx.fillStyle = '#D4A0A6';
        ctx.beginPath();
        ctx.arc(centerX, topOrnY - 10 * s, 1.2 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(centerX, bottomOrnY + 10 * s, 1.2 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (flourishProgress > 0) {
        const fY1 = (seifY + ampY) / 2;
        const fY2 = (ampY + mennaY) / 2;
        const dSize = 4 * s;
        const dAlpha = namesOpacity * flourishProgress * 0.35;

        ctx.save();
        ctx.globalAlpha = dAlpha;
        ctx.strokeStyle = '#D4A0A6';
        ctx.lineWidth = 0.7 * s;
        ctx.beginPath();
        ctx.moveTo(centerX, fY1 - dSize * flourishProgress);
        ctx.lineTo(centerX + dSize * flourishProgress, fY1);
        ctx.lineTo(centerX, fY1 + dSize * flourishProgress);
        ctx.lineTo(centerX - dSize * flourishProgress, fY1);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#D4A0A6';
        ctx.globalAlpha = dAlpha * 0.3;
        ctx.fill();

        ctx.globalAlpha = dAlpha;
        ctx.beginPath();
        ctx.moveTo(centerX, fY2 - dSize * flourishProgress);
        ctx.lineTo(centerX + dSize * flourishProgress, fY2);
        ctx.lineTo(centerX, fY2 + dSize * flourishProgress);
        ctx.lineTo(centerX - dSize * flourishProgress, fY2);
        ctx.closePath();
        ctx.stroke();
        ctx.globalAlpha = dAlpha * 0.3;
        ctx.fill();
        ctx.restore();
      }

      ctx.save();
      ctx.globalAlpha = namesOpacity;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.shadowColor = 'rgba(183, 110, 121, 0.25)';
      ctx.shadowBlur = 20;
      ctx.font = `${seifSize}px ${nameFont}`;
      ctx.fillStyle = '#B76E79';
      ctx.fillText(firstName, centerX, seifY);

      ctx.font = `${ampSize}px ${nameFont}`;
      ctx.fillStyle = '#D4A0A6';
      ctx.fillText(ampChar, centerX, ampY);

      ctx.font = `${mennaSize}px ${nameFont}`;
      ctx.fillStyle = '#B76E79';
      ctx.fillText(secondName, centerX, mennaY);

      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.restore();

      if (elapsed > 2200 && !completedRef.current) {
        completedRef.current = true;
        onComplete?.();
      }

      if (elapsed > 2500) {
        spawnTimerRef.current += 16;
        const spawnRate = Math.max(80, 200 - (elapsed - 2500) * 0.01);
        if (spawnTimerRef.current > spawnRate) {
          spawnHeart();
          spawnTimerRef.current = 0;
        }
      }

      heartsRef.current = heartsRef.current.filter((heart) => {
        heart.life += 16;
        if (heart.life > heart.maxLife) return false;

        heart.x += heart.vx;
        heart.y += heart.vy;
        heart.vy *= 0.998;
        heart.vx *= 0.999;
        heart.rotation += heart.rotationSpeed;

        const lifeRatio = heart.life / heart.maxLife;
        const fadeIn = Math.min(1, heart.life / 400);
        const fadeOut = lifeRatio > 0.65 ? 1 - (lifeRatio - 0.65) / 0.35 : 1;
        const opacity = fadeIn * fadeOut * heart.baseOpacity;

        ctx.save();
        ctx.globalAlpha = opacity * 0.12;
        ctx.translate(heart.x + 4 * s, heart.y + 6 * s);
        ctx.rotate(heart.rotation);
        drawHeartShape(ctx, 0, 0, heart.size * 1.4);
        ctx.fillStyle = '#3a1520';
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = opacity * 0.2;
        ctx.translate(heart.x + 2 * s, heart.y + 3 * s);
        ctx.rotate(heart.rotation);
        drawHeartShape(ctx, 0, 0, heart.size * 1.15);
        ctx.fillStyle = 'rgba(183, 110, 121, 0.35)';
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
    };
  }, [dimensions, isAr, firstName, secondName, ampChar, onComplete]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: dimensions.width, height: dimensions.height }}
      className="w-full h-auto"
    />
  );
}
