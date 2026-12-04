'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { lenisRef } from '@/lib/scroll';

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const finish = () => { document.documentElement.classList.add('ready'); window.dispatchEvent(new Event('portfolio:ready')); };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setDone(true); finish(); return; }
    lenisRef.current?.stop();
    const n = { v: 0 };
    const ctx = gsap.context(() => {
      gsap.timeline({ onComplete: () => setDone(true) })
        .to(n, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => { if (count.current) count.current.textContent = String(Math.round(n.v)).padStart(3, '0'); } })
        .to('.pre-line', { scaleX: 1, duration: 1.3, ease: 'power2.inOut' }, 0)
        .to('.pre-body', { autoAlpha: 0, y: -30, duration: 0.3 })
        .add(() => { lenisRef.current?.start(); finish(); })
        .to('.pre-slat', { yPercent: -101, duration: 0.8, ease: 'power4.inOut', stagger: 0.06 });
    }, root);
    return () => { ctx.revert(); lenisRef.current?.start(); };
  }, []);
  if (done) return null;
  return (
    <div ref={root} className="preloader fixed inset-0 z-[100]" aria-hidden="true">
      <div className="absolute inset-0 flex">{[0, 1, 2, 3, 4].map((i) => <div key={i} className="pre-slat h-full flex-1 bg-ink" />)}</div>
      <div className="pre-body absolute inset-0 flex flex-col justify-end p-[clamp(1rem,4vw,3rem)]">
        <div className="mb-4 flex items-end justify-between">
          <span className="eyebrow">Rupali Jat — entering the city</span>
          <span ref={count} className="font-display text-[clamp(4rem,16vw,12rem)] leading-none text-amber">000</span>
        </div>
        <div className="pre-line h-px origin-left scale-x-0 bg-amber" />
      </div>
    </div>
  );
}
