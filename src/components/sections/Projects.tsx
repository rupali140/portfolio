'use client';
import { useEffect, useRef, useState } from 'react';
import { projects, type Project } from '@/data/profile';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { lenisRef } from '@/lib/scroll';
import Heading from './Heading';

function Shot({ project }: { project: Project }) {
  const [i, setI] = useState(0);
  const tilt = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const b = e.currentTarget.getBoundingClientRect();
    gsap.to(tilt.current, { rotateY: ((e.clientX - b.left) / b.width - 0.5) * 9, rotateX: -((e.clientY - b.top) / b.height - 0.5) * 9, duration: 0.5 });
  };
  const reset = () => gsap.to(tilt.current, { rotateX: 0, rotateY: 0, duration: 0.8 });
  const many = project.images.length > 1;
  return (
    <div className="shot-wrap [perspective:1200px]" onPointerMove={move} onPointerLeave={reset}>
      <div ref={tilt}>
        <button type="button" className="shot group" disabled={!many} onClick={() => setI((v) => (v + 1) % project.images.length)}
          aria-label={many ? `${project.images[i].alt}. Show next screenshot` : project.images[0].alt} data-cursor={many ? 'next' : undefined}>
          {project.images.map((im, k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={im.src} src={im.src} alt={k === i ? im.alt : ''} width={1440} height={900} loading="lazy" decoding="async" className={k === i ? 'opacity-100' : 'opacity-0'} />
          ))}
          <span className="shot-shade" />
          {many && <span className="absolute bottom-3 right-3 rounded-full bg-ink/85 px-3 py-1 font-mono text-xs text-paper">{i + 1} / {project.images.length} →</span>}
        </button>
      </div>
    </div>
  );
}

export default function Projects() {
  const pin = useRef<HTMLDivElement>(null), track = useRef<HTMLOListElement>(null), bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
      const el = pin.current!, t = track.current!;
      el.classList.add('is-horizontal');
      const dist = () => t.scrollWidth - el.clientWidth;
      const tween = gsap.to(t, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => { bar.current!.style.transform = `scaleX(${s.progress})`; } } });
      t.querySelectorAll<HTMLElement>('.panel').forEach((p, i) => {
        if (i) gsap.from(p.querySelector('.shot'), { clipPath: 'inset(0 0 0 100%)', ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left 95%', end: 'left 35%', scrub: true } });
      });
      // Keyboard users: bring a focused project into view.
      const focus = (e: FocusEvent) => {
        if (!(e.target as Element).matches(':focus-visible')) return;
        const panel = (e.target as Element).closest<HTMLElement>('.panel'); const st = tween.scrollTrigger!;
        if (!panel) return;
        el.scrollLeft = 0;
        const y = st.start + Math.min(panel.offsetLeft - (t.firstElementChild as HTMLElement).offsetLeft, dist());
        if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate: true }); else window.scrollTo(0, y);
      };
      el.addEventListener('focusin', focus);
      return () => { el.removeEventListener('focusin', focus); el.classList.remove('is-horizontal'); };
    });
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      track.current!.querySelectorAll('.shot').forEach((s) => gsap.from(s, { clipPath: 'inset(0 100% 0 0)', duration: 1.1, ease: 'power4.inOut', scrollTrigger: { trigger: s, start: 'top 85%' } }));
    });
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => { clearTimeout(t); mm.revert(); };
  }, []);
  return (
    <section id="projects" tabIndex={-1} className="bg-ink">
      <div className="wrap pt-28 md:pt-40"><Heading index="03" label="Projects" title="Four builds, each one running code." /></div>
      <div ref={pin} className="projects-pin">
        <ol ref={track} className="projects-track">
          {projects.map((p, i) => (
            <li key={p.id} className="panel">
              <Shot project={p} />
              <article className="panel-text">
                <p className="eyebrow">{String(i + 1).padStart(2, '0')} — {p.kind}</p>
                <h3 className="mt-2 font-display text-[clamp(2.2rem,4vw,4rem)] font-bold leading-none tracking-tight">{p.title}</h3>
                <p className="mt-4 text-paper/75">{p.description}</p>
                <ul className="features mt-4 space-y-1.5 text-sm text-paper/70">{p.features.map((f) => <li key={f} className="flex gap-3"><span className="text-amber" aria-hidden="true">▸</span>{f}</li>)}</ul>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">{p.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-xs">{s}</li>)}</ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-solid" data-magnetic>Live demo ↗<span className="sr-only"> of {p.title} (new tab)</span></a>
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn" data-magnetic>GitHub ↗<span className="sr-only"> repository for {p.title} (new tab)</span></a>
                </div>
                {(p.note || p.live.includes('onrender')) && <p className="mt-3 text-xs text-paper/50">{p.note ?? 'Hosted on Render; the first load may take a little while.'}{!p.note && p.id === 'prep' ? ' Screenshots use a demo account.' : ''}</p>}
              </article>
            </li>
          ))}
        </ol>
        <div className="progress wrap" aria-hidden="true"><div className="h-px bg-line"><div ref={bar} className="h-px origin-left scale-x-0 bg-amber" /></div></div>
      </div>
    </section>
  );
}
