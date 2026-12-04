'use client';
import { useEffect, useRef } from 'react';
import { education } from '@/data/profile';
import { gsap, MOTION } from '@/lib/gsap';
import Heading from './Heading';

export default function Education() {
  const root = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add(MOTION, () => {
      gsap.from('.road-fill', { scaleY: 0, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 60%', scrub: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="education" tabIndex={-1} className="section bg-gradient-to-b from-ink via-ink/85 to-ink/90">
      <div className="wrap">
        <Heading index="04" label="Education" title="The road so far." />
        <ol ref={root} className="relative space-y-16 pl-8 md:pl-20">
          <span className="absolute bottom-0 left-0 top-0 w-px bg-line md:left-4" aria-hidden="true"><span className="road-fill absolute inset-0 bg-amber shadow-[0_0_18px_#ffab40]" /></span>
          {education.map((e) => (
            <li key={e.short} className="relative">
              <span className="absolute -left-[2.3rem] top-2 size-2.5 rounded-full bg-amber ring-4 ring-ink md:-left-[4.3rem]" aria-hidden="true" />
              <div data-reveal className="spot rounded-2xl border border-line bg-ink/90 p-6 md:p-10" data-spot>
                <p className="eyebrow">{e.period}</p>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="font-display text-[clamp(1.7rem,3.5vw,3rem)] font-bold leading-tight">{e.degree}</h3>
                  <span className="font-display text-5xl font-extrabold md:text-7xl outline-text" aria-hidden="true">{e.short}</span>
                </div>
                <p className="mt-2 text-paper/75">{e.school} · Affiliated to {e.affiliation}</p>
                <dl className="mt-8 flex flex-wrap gap-x-14 gap-y-5">
                  {e.facts.map(([k, v]) => <div key={k} className="flex flex-col-reverse"><dt className="text-sm text-paper/55">{k}</dt><dd className="font-display text-4xl text-amber">{v}</dd></div>)}
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
