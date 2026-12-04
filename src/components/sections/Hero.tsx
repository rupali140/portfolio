'use client';
import { useEffect, useRef } from 'react';
import SplitText from '@/components/ui/SplitText';
import { profile } from '@/data/profile';
import { gsap, MOTION } from '@/lib/gsap';

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add(MOTION, () => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } })
        .from('.hero-name .split-unit', { yPercent: 115, rotate: 8, duration: 1.1, stagger: 0.05 })
        .from('.hero-fade', { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, '-=0.7');
      const play = () => tl.play();
      if (document.documentElement.classList.contains('ready')) play();
      else window.addEventListener('portfolio:ready', play, { once: true });
      gsap.to('.hero-line-1', { xPercent: -9, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-line-2', { xPercent: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      return () => window.removeEventListener('portfolio:ready', play);
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={root} id="top" tabIndex={-1} className="relative flex min-h-svh touch-pan-y select-none flex-col justify-end overflow-hidden pb-8 pt-24" data-cursor="drag">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-ink via-ink/65 to-transparent" />
      <div className="wrap relative">
        <p className="hero-fade eyebrow mb-4">{profile.location}</p>
        <h1 className="hero-name font-display text-[27vw] sm:text-[clamp(4.2rem,17.5vw,17rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.04em]">
          <span className="hero-line-1 block"><SplitText text="Rupali" by="char" /></span>{' '}
          <span className="hero-line-2 block pl-[0.6em] text-amber"><SplitText text="Jat" by="char" /></span>
        </h1>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6">
          <div className="hero-fade">
            <p className="font-display text-2xl md:text-3xl">Developer <span className="text-amber">|</span> AI Enthusiast</p>
            <p className="mt-2 max-w-md text-paper/70">MCA student building practical web apps with Python and JavaScript.</p>
          </div>
          <a href="#about" className="hero-fade group flex items-center gap-3 text-sm text-paper/80" data-cursor="">
            <span className="eyebrow">Scroll to drive</span>
            <span className="scroll-pill" aria-hidden="true"><i /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
