'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { lenisRef, view } from '@/lib/scroll';

export default function SmoothScroll() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      view.x = (e.clientX / window.innerWidth) * 2 - 1;
      view.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      view.progress = max > 0 ? window.scrollY / max : 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    let cleanup = () => {};
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const lenis = new Lenis({ lerp: 0.1 });
      lenisRef.current = lenis;
      lenis.on('scroll', (l: Lenis) => { view.velocity = l.velocity; ScrollTrigger.update(); });
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      cleanup = () => { gsap.ticker.remove(tick); lenis.destroy(); lenisRef.current = null; };
    }
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', onScroll); cleanup(); };
  }, []);
  return null;
}
