'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * "Pencil writing" scroll reveal — each `.write-reveal` element
 * is clipped from left (ltr) or right (rtl) and slides up slightly,
 * then reveals as the user scrolls.
 *
 * SVG `.draw-line` elements animate strokeDashoffset on scroll.
 * Cards with `.card-reveal` fade + translate up.
 */
export function useScrollReveal() {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const isRtl = document.documentElement.dir === 'rtl';

      // ── Text "pencil write" reveal ──────────────────────────
      // Each .write-reveal element clips in from one side as you scroll
      gsap.utils.toArray<HTMLElement>('.write-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          {
            clipPath: isRtl
              ? 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)'
              : 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
            y: 24,
            opacity: 0,
          },
          {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              end: 'top 55%',
              scrub: 0.6,
            },
          }
        );
      });

      // ── SVG decorative line draw on scroll ──────────────────
      gsap.utils.toArray<SVGLineElement | SVGPathElement>('.draw-line').forEach((el) => {
        const length = (el as SVGGeometryElement).getTotalLength?.() || 200;
        gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(el, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            end: 'top 40%',
            scrub: 0.5,
          },
        });
      });

      // ── Card reveal ─────────────────────────────────────────
      gsap.utils.toArray<HTMLElement>('.card-reveal').forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 50, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
            delay: (i % 3) * 0.12,
          }
        );
      });

      // ── Countdown units stagger on scroll ───────────────────
      gsap.utils.toArray<HTMLElement>('.countdown-unit').forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40, rotateX: -30 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            ease: 'back.out(1.2)',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.12,
          }
        );
      });

      // ── Section title script reveal ─────────────────────────
      gsap.utils.toArray<HTMLElement>('.section-title').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.9, y: 20 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // ── Divider line draw ───────────────────────────────────
      gsap.utils.toArray<HTMLElement>('.divider-draw').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // ── Floating petals continuous (already handled in component, skip) ──

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return containerRef;
}
