'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import SplashScreen from '@/components/SplashScreen';
import HeroSection from '@/components/HeroSection';
import EventDetails from '@/components/EventDetails';
import Footer from '@/components/Footer';
import HeartsRain from '@/components/HeartsRain';
import { useScrollReveal } from '@/lib/useScrollReveal';

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const mainRef = useRef<HTMLElement | null>(null);
  const scrollRef = useScrollReveal();

  const mergedRef = useCallback(
    (el: HTMLElement | null) => {
      mainRef.current = el;
      (scrollRef as React.MutableRefObject<HTMLElement | null>).current = el;
    },
    [scrollRef]
  );

  useEffect(() => {
    if (!showSplash && mainRef.current) {
      gsap.fromTo(
        mainRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: 'power2.inOut' }
      );
    }
  }, [showSplash]);

  if (showSplash) {
    return <SplashScreen onEnter={() => setShowSplash(false)} />;
  }

  return (
    <main ref={mergedRef} className="opacity-0">
      <HeartsRain />
      <HeroSection />
      <EventDetails />
      <Footer />
    </main>
  );
}
