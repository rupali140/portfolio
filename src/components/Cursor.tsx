'use client';
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

/** Cursor ring, label and magnetic pull. Only on devices with a precise pointer. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const r = ring.current!, d = dot.current!;
    const label = r.firstElementChild as HTMLElement;
    const rx = gsap.quickTo(r, 'x', { duration: 0.4, ease: 'power3' }), ry = gsap.quickTo(r, 'y', { duration: 0.4, ease: 'power3' });
    let magnet: HTMLElement | null = null;
    const release = () => { if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' }); magnet = null; };
    const move = (e: PointerEvent) => {
      r.style.opacity = d.style.opacity = '1';
      rx(e.clientX); ry(e.clientY);
      d.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      const t = e.target as Element;
      const text = t.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? '';
      label.textContent = text;
      r.dataset.state = text ? 'label' : t.closest('a,button') ? 'hover' : '';
      const m = t.closest<HTMLElement>('[data-magnetic]');
      if (m !== magnet) release();
      if (m) {
        magnet = m;
        const b = m.getBoundingClientRect();
        gsap.to(m, { x: (e.clientX - b.left - b.width / 2) * 0.2, y: (e.clientY - b.top - b.height / 2) * 0.3, duration: 0.3 });
      }
    };
    const leave = () => { r.style.opacity = d.style.opacity = '0'; release(); };
    window.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); release(); };
  }, []);
  return (
    <div aria-hidden="true">
      <div ref={ring} className="cursor-ring"><span /></div>
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
