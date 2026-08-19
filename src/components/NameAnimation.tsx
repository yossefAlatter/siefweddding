'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { useTranslation } from '@/lib/TranslationProvider';

interface NameAnimationProps {
  onComplete?: () => void;
}

export default function NameAnimation({ onComplete }: NameAnimationProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = useState({ width: 600, height: 320 });
  const { locale } = useTranslation();

  const isAr = locale === 'ar';
  const firstName = isAr ? 'سيف' : 'Seif';
  const secondName = isAr ? 'منه' : 'Menna';
  const ampChar = isAr ? 'و' : '&';
  const nameFont = isAr ? "'Aref Ruqaa', serif" : "'Pinyon Script', cursive";
  const ampFont = isAr ? "'Aref Ruqaa', serif" : "'Pinyon Script', cursive";

  useEffect(() => {
    const update = () => {
      const w = Math.min(window.innerWidth - 32, 700);
      const h = w * 0.52;
      setDimensions({ width: w, height: h });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    if (!svgRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete,
      });

      const strokeTexts = svgRef.current!.querySelectorAll('.name-stroke');
      strokeTexts.forEach((el) => {
        const length = (el as SVGGeometryElement).getTotalLength?.();
        if (length) {
          gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
        }
      });

      tl.to('.name-stroke', {
        strokeDashoffset: 0,
        duration: 2,
        stagger: 0.3,
        ease: 'power2.inOut',
      });

      tl.to('.name-fill', {
        opacity: 1,
        duration: 1.2,
        ease: 'power2.inOut',
      }, '-=0.8');

      const ampPath = svgRef.current!.querySelector('.amp-stroke');
      if (ampPath) {
        const ampLen = (ampPath as SVGGeometryElement).getTotalLength?.();
        if (ampLen) {
          gsap.set(ampPath, { strokeDasharray: ampLen, strokeDashoffset: ampLen });
        }
      }
      tl.to('.amp-stroke', {
        strokeDashoffset: 0,
        duration: 0.8,
        ease: 'power2.inOut',
      }, '-=1.5');

      tl.to('.amp-fill', {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.inOut',
      }, '-=0.3');

      tl.fromTo('.name-line-left', { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, '-=0.5');
      tl.fromTo('.name-line-right', { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, '-=0.7');

      const flourishPaths = svgRef.current!.querySelectorAll('.flourish-stroke');
      flourishPaths.forEach((el) => {
        const length = (el as SVGGeometryElement).getTotalLength?.();
        if (length) {
          gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
        }
      });
      tl.to('.flourish-stroke', {
        strokeDashoffset: 0,
        duration: 1.5,
        stagger: 0.15,
        ease: 'power2.inOut',
      }, '-=1');

      tl.to('.flourish-fill', {
        opacity: 1,
        duration: 0.8,
        ease: 'power2.inOut',
      }, '-=0.5');

      tl.to('.name-fill', {
        filter: 'drop-shadow(0 0 8px rgba(183, 110, 121, 0.4))',
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, svgRef);

    return () => ctx.revert();
  }, [onComplete, locale]);

  const { width, height } = dimensions;
  const centerX = width / 2;
  const seifY = height * 0.38;
  const mennaY = height * 0.72;
  const ampY = (seifY + mennaY) / 2;

  const seifSize = isAr ? width * 0.22 : width * 0.19;
  const mennaSize = isAr ? width * 0.2 : width * 0.17;
  const ampSize = isAr ? width * 0.12 : width * 0.1;

  const lineLen = isAr ? 1.8 : 2.5;
  const s = width / 700;
  const topOrnY = seifY - height * 0.13;
  const bottomOrnY = mennaY + height * 0.13;
  const diamondTopY = (seifY + ampY) / 2;
  const diamondBottomY = (ampY + mennaY) / 2;

  return (
    <div className="relative z-10" dir={isAr ? 'rtl' : 'ltr'} style={{ width: '100%', maxWidth: width }}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ── Name lines ── */}
        <line
          className="name-line-left"
          x1={centerX - seifSize * lineLen}
          y1={seifY}
          x2={centerX - seifSize * 1.1}
          y2={seifY}
          stroke="#B76E79"
          strokeWidth="1"
          opacity="0.3"
          style={{ transformOrigin: `${centerX - seifSize * 1.1}px ${seifY}px` }}
        />
        <line
          className="name-line-right"
          x1={centerX + seifSize * 1.1}
          y1={seifY}
          x2={centerX + seifSize * lineLen}
          y2={seifY}
          stroke="#B76E79"
          strokeWidth="1"
          opacity="0.3"
          style={{ transformOrigin: `${centerX + seifSize * 1.1}px ${seifY}px` }}
        />
        <line
          className="name-line-left"
          x1={centerX - mennaSize * lineLen}
          y1={mennaY}
          x2={centerX - mennaSize * 1.1}
          y2={mennaY}
          stroke="#B76E79"
          strokeWidth="1"
          opacity="0.3"
          style={{ transformOrigin: `${centerX - mennaSize * 1.1}px ${mennaY}px` }}
        />
        <line
          className="name-line-right"
          x1={centerX + mennaSize * 1.1}
          y1={mennaY}
          x2={centerX + mennaSize * lineLen}
          y2={mennaY}
          stroke="#B76E79"
          strokeWidth="1"
          opacity="0.3"
          style={{ transformOrigin: `${centerX + mennaSize * 1.1}px ${mennaY}px` }}
        />

        {/* ── Top laurel ornament ── */}
        <g className="flourish-stroke" opacity="0.35" strokeLinecap="round">
          <path
            d={`M ${centerX} ${topOrnY} C ${centerX - 8 * s} ${topOrnY - 8 * s} ${centerX - 18 * s} ${topOrnY - 4 * s} ${centerX - 16 * s} ${topOrnY + 6 * s}`}
            stroke="#B76E79"
            strokeWidth={0.8 * s}
            fill="none"
          />
          <path
            d={`M ${centerX} ${topOrnY} C ${centerX + 8 * s} ${topOrnY - 8 * s} ${centerX + 18 * s} ${topOrnY - 4 * s} ${centerX + 16 * s} ${topOrnY + 6 * s}`}
            stroke="#B76E79"
            strokeWidth={0.8 * s}
            fill="none"
          />
          <path
            d={`M ${centerX - 12 * s} ${topOrnY + 1 * s} Q ${centerX - 18 * s} ${topOrnY - 8 * s} ${centerX - 8 * s} ${topOrnY - 12 * s}`}
            stroke="#B76E79"
            strokeWidth={0.6 * s}
            fill="none"
          />
          <path
            d={`M ${centerX + 12 * s} ${topOrnY + 1 * s} Q ${centerX + 18 * s} ${topOrnY - 8 * s} ${centerX + 8 * s} ${topOrnY - 12 * s}`}
            stroke="#B76E79"
            strokeWidth={0.6 * s}
            fill="none"
          />
          <circle
            cx={centerX}
            cy={topOrnY - 10 * s}
            r={1.2 * s}
            fill="#D4A0A6"
            className="flourish-fill"
            opacity="0"
          />
        </g>

        {/* ── Bottom laurel ornament (mirrored) ── */}
        <g className="flourish-stroke" opacity="0.35" strokeLinecap="round">
          <path
            d={`M ${centerX} ${bottomOrnY} C ${centerX - 8 * s} ${bottomOrnY + 8 * s} ${centerX - 18 * s} ${bottomOrnY + 4 * s} ${centerX - 16 * s} ${bottomOrnY - 6 * s}`}
            stroke="#B76E79"
            strokeWidth={0.8 * s}
            fill="none"
          />
          <path
            d={`M ${centerX} ${bottomOrnY} C ${centerX + 8 * s} ${bottomOrnY + 8 * s} ${centerX + 18 * s} ${bottomOrnY + 4 * s} ${centerX + 16 * s} ${bottomOrnY - 6 * s}`}
            stroke="#B76E79"
            strokeWidth={0.8 * s}
            fill="none"
          />
          <path
            d={`M ${centerX - 12 * s} ${bottomOrnY - 1 * s} Q ${centerX - 18 * s} ${bottomOrnY + 8 * s} ${centerX - 8 * s} ${bottomOrnY + 12 * s}`}
            stroke="#B76E79"
            strokeWidth={0.6 * s}
            fill="none"
          />
          <path
            d={`M ${centerX + 12 * s} ${bottomOrnY - 1 * s} Q ${centerX + 18 * s} ${bottomOrnY + 8 * s} ${centerX + 8 * s} ${bottomOrnY + 12 * s}`}
            stroke="#B76E79"
            strokeWidth={0.6 * s}
            fill="none"
          />
          <circle
            cx={centerX}
            cy={bottomOrnY + 10 * s}
            r={1.2 * s}
            fill="#D4A0A6"
            className="flourish-fill"
            opacity="0"
          />
        </g>

        {/* ── Side flourishes on first name lines ── */}
        <g className="flourish-stroke" opacity="0.3" strokeLinecap="round">
          <path
            d={`M ${centerX - seifSize * lineLen} ${seifY} C ${centerX - seifSize * lineLen - 8 * s} ${seifY - 6 * s} ${centerX - seifSize * lineLen - 4 * s} ${seifY - 10 * s} ${centerX - seifSize * lineLen + 2 * s} ${seifY - 6 * s}`}
            stroke="#B76E79"
            strokeWidth={0.7 * s}
            fill="none"
          />
          <path
            d={`M ${centerX + seifSize * lineLen} ${seifY} C ${centerX + seifSize * lineLen + 8 * s} ${seifY - 6 * s} ${centerX + seifSize * lineLen + 4 * s} ${seifY - 10 * s} ${centerX + seifSize * lineLen - 2 * s} ${seifY - 6 * s}`}
            stroke="#B76E79"
            strokeWidth={0.7 * s}
            fill="none"
          />
        </g>

        {/* ── Side flourishes on second name lines ── */}
        <g className="flourish-stroke" opacity="0.3" strokeLinecap="round">
          <path
            d={`M ${centerX - mennaSize * lineLen} ${mennaY} C ${centerX - mennaSize * lineLen - 8 * s} ${mennaY + 6 * s} ${centerX - mennaSize * lineLen - 4 * s} ${mennaY + 10 * s} ${centerX - mennaSize * lineLen + 2 * s} ${mennaY + 6 * s}`}
            stroke="#B76E79"
            strokeWidth={0.7 * s}
            fill="none"
          />
          <path
            d={`M ${centerX + mennaSize * lineLen} ${mennaY} C ${centerX + mennaSize * lineLen + 8 * s} ${mennaY + 6 * s} ${centerX + mennaSize * lineLen + 4 * s} ${mennaY + 10 * s} ${centerX + mennaSize * lineLen - 2 * s} ${mennaY + 6 * s}`}
            stroke="#B76E79"
            strokeWidth={0.7 * s}
            fill="none"
          />
        </g>

        {/* ── Diamond accents between names & ampersand ── */}
        <g className="flourish-stroke" opacity="0.35">
          <path
            d={`M ${centerX} ${diamondTopY - 4 * s} L ${centerX + 4 * s} ${diamondTopY} L ${centerX} ${diamondTopY + 4 * s} L ${centerX - 4 * s} ${diamondTopY} Z`}
            stroke="#D4A0A6"
            strokeWidth={0.7 * s}
            fill="#D4A0A6"
            className="flourish-fill"
            opacity="0"
          />
          <path
            d={`M ${centerX} ${diamondBottomY - 4 * s} L ${centerX + 4 * s} ${diamondBottomY} L ${centerX} ${diamondBottomY + 4 * s} L ${centerX - 4 * s} ${diamondBottomY} Z`}
            stroke="#D4A0A6"
            strokeWidth={0.7 * s}
            fill="#D4A0A6"
            className="flourish-fill"
            opacity="0"
          />
        </g>

        {/* ── First name ── */}
        <text
          className="name-stroke"
          x={centerX}
          y={seifY}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={nameFont}
          fontSize={seifSize}
          fill="none"
          stroke="#B76E79"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          direction="ltr"
        >
          {firstName}
        </text>

        <text
          className="name-fill"
          x={centerX}
          y={seifY}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={nameFont}
          fontSize={seifSize}
          fill="#B76E79"
          opacity="0"
          direction="ltr"
        >
          {firstName}
        </text>

        {/* ── Ampersand ── */}
        <text
          className="amp-stroke"
          x={centerX}
          y={ampY}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={ampFont}
          fontSize={ampSize}
          fill="none"
          stroke="#D4A0A6"
          strokeWidth="1"
          strokeLinecap="round"
          direction="ltr"
        >
          {ampChar}
        </text>

        <text
          className="amp-fill"
          x={centerX}
          y={ampY}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={ampFont}
          fontSize={ampSize}
          fill="#D4A0A6"
          opacity="0"
          direction="ltr"
        >
          {ampChar}
        </text>

        {/* ── Second name ── */}
        <text
          className="name-stroke"
          x={centerX}
          y={mennaY}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={nameFont}
          fontSize={mennaSize}
          fill="none"
          stroke="#B76E79"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          direction="ltr"
        >
          {secondName}
        </text>

        <text
          className="name-fill"
          x={centerX}
          y={mennaY}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={nameFont}
          fontSize={mennaSize}
          fill="#B76E79"
          opacity="0"
          direction="ltr"
        >
          {secondName}
        </text>
      </svg>
    </div>
  );
}
