'use client';
import { useState } from 'react';
import { coreSubjects, projects, skillGroups } from '@/data/profile';
import Heading from './Heading';

const usedIn = (s: string) => projects.filter((p) => p.stack.includes(s) || (s === 'SQL' && p.stack.includes('SQLite')) || ((s === 'GitHub' || s === 'Git') && p.github));
const all = skillGroups.flatMap((g) => g.skills.map((name) => ({ name, group: g.name })));

/** A skyline of skills. Tower height shows how many featured projects use it, not a rating. */
export default function Skills() {
  const [group, setGroup] = useState('All');
  const [picked, setPicked] = useState('Python');
  const uses = usedIn(picked);
  return (
    <section id="skills" tabIndex={-1} className="section bg-ink/85 backdrop-blur-[2px]">
      <div className="wrap">
        <Heading index="02" label="Skills" title="The skyline I build with." />
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter skills">
          {['All', ...skillGroups.map((g) => g.name)].map((g) => (
            <button key={g} type="button" aria-pressed={group === g} onClick={() => { setGroup(g); if (g !== 'All') setPicked(skillGroups.find((x) => x.name === g)!.skills[0]); }} className="chip-btn">{g}</button>
          ))}
        </div>
        <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
          <ul className="towers" data-reveal>
            {all.map((s, i) => {
              const n = usedIn(s.name).length, on = group === 'All' || group === s.group;
              return (
                <li key={s.name} className="tower-slot">
                  <button type="button" className="tower" data-on={on} aria-pressed={picked === s.name} style={{ '--h': `${38 + n * 15}%`, '--i': i } as React.CSSProperties}
                    onClick={() => setPicked(s.name)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setPicked(s.name); }} onFocus={() => setPicked(s.name)}>
                    <span className="tower-body"><span className="tower-name">{s.name}</span></span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="flex flex-col rounded-2xl border border-line bg-ink p-6" aria-live="polite">
            <p className="eyebrow">Selected</p>
            <p className="mt-3 font-display text-5xl font-bold text-amber">{picked}</p>
            <p className="mt-6 text-sm text-paper/60">{uses.length ? 'Seen in these projects' : 'Part of my skill set; not shown in a featured project yet.'}</p>
            <ul className="mt-3 space-y-2">{uses.map((p) => <li key={p.id} className="border-t border-line pt-2">{p.title}</li>)}</ul>
          </div>
        </div>
        <p className="mt-4 text-sm text-paper/50">Taller towers appear in more of the featured projects.</p>
        <div className="mt-14" data-reveal>
          <h3 className="eyebrow mb-4">Core subjects</h3>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 font-display text-xl md:text-2xl">{coreSubjects.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
