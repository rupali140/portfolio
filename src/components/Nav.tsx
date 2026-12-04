'use client';
import { useEffect, useRef, useState } from 'react';
import { nav, profile } from '@/data/profile';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { lenisRef } from '@/lib/scroll';

export default function Nav() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const curtain = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const bar = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max ? y / max : 0})`;
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 200); last = y; }
      const mid = innerHeight * 0.45;
      let current = '';
      nav.forEach(({ id }) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < mid) current = id; });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    lenisRef.current?.stop();
    document.body.style.overflow = 'hidden';
    const main = document.querySelector('main'); main?.setAttribute('inert', '');
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    window.addEventListener('keydown', key);
    return () => { lenisRef.current?.start(); document.body.style.overflow = ''; main?.removeAttribute('inert'); window.removeEventListener('keydown', key); };
  }, [open]);

  const jump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    ScrollTrigger.refresh();
    const y = id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY;
    if (lenisRef.current) { lenisRef.current.start(); lenisRef.current.scrollTo(y, { immediate: true, force: true }); }
    else window.scrollTo(0, y);
    ScrollTrigger.update();
    history.replaceState(null, '', id === 'top' ? location.pathname : `#${id}`);
    el.focus({ preventScroll: true });
  };

  const go = (e: React.MouseEvent, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setOpen(false);
    document.body.style.overflow = '';
    document.querySelector('main')?.removeAttribute('inert');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return jump(id);
    if (busy.current) return;
    busy.current = true;
    const c = curtain.current!;
    c.querySelector('span')!.textContent = nav.find((n) => n.id === id)?.label ?? profile.name;
    gsap.timeline({ onComplete: () => { busy.current = false; } })
      .set(c, { display: 'flex', yPercent: 100 })
      .to(c, { yPercent: 0, duration: 0.5, ease: 'power4.inOut' })
      .add(() => jump(id))
      .to(c, { yPercent: -100, duration: 0.6, ease: 'power4.inOut' }, '+=0.15')
      .set(c, { display: 'none' });
  };

  return (
    <>
      <a href="#about" className="skip-link">Skip to content</a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 focus-within:!translate-y-0 ${hidden && !open ? '-translate-y-full' : ''}`}>
        <div ref={bar} className="h-0.5 origin-left scale-x-0 bg-amber" />
        <div className="wrap flex items-center justify-between py-4">
          <a href="#top" onClick={(e) => go(e, 'top')} className="relative z-10 font-display text-xl font-bold" aria-label="Rupali Jat, back to top">RJ<span className="text-amber">.</span></a>
          <nav aria-label="Main" className="hidden rounded-full border border-line bg-ink/70 p-1 backdrop-blur-md md:flex">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={(e) => go(e, n.id)} aria-current={active === n.id ? 'true' : undefined}
                className={`rounded-full px-4 py-2 text-sm transition-colors ${active === n.id ? 'bg-amber text-ink' : 'text-paper/75 hover:text-paper'}`}>{n.label}</a>
            ))}
          </nav>
          <a href={profile.resume} download data-magnetic className="hidden rounded-full border border-amber/60 bg-ink/60 px-5 py-2 text-sm text-amber transition-colors hover:bg-amber hover:text-ink md:block">Resume ↓</a>
          <button ref={toggle} type="button" className="relative z-10 rounded-full border border-line bg-ink/70 px-5 py-2 text-sm md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)}>{open ? 'Close' : 'Menu'}</button>
        </div>
      </header>
      <div id="menu" className={`menu fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-ink px-6 md:hidden ${open ? 'menu-open' : ''}`}>
        {nav.map((n, i) => (
          <a key={n.id} href={`#${n.id}`} onClick={(e) => go(e, n.id)} className="menu-item font-display text-5xl font-bold" style={{ transitionDelay: `${open ? 80 + i * 55 : 0}ms` }}>{n.label}</a>
        ))}
        <a href={profile.resume} download className="menu-item mt-6 text-amber" style={{ transitionDelay: open ? '380ms' : '0ms' }}>Download resume ↓</a>
      </div>
      <div ref={curtain} aria-hidden="true" className="fixed inset-0 z-[80] hidden items-center justify-center bg-amber font-display text-5xl font-bold text-ink md:text-8xl"><span /></div>
    </>
  );
}
