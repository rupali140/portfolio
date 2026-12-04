'use client';
import { useState } from 'react';
import SplitText from '@/components/ui/SplitText';
import { profile } from '@/data/profile';

export default function Contact() {
  const [status, setStatus] = useState('Copy address');
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setStatus('Copied ✓'); }
    catch { setStatus('Copy failed, select it instead'); }
    window.setTimeout(() => setStatus('Copy address'), 2200);
  };
  const links = [
    ['LinkedIn', 'rupali-jat', profile.linkedin],
    ['GitHub', 'rupali140', profile.github],
  ];
  return (
    <section id="contact" tabIndex={-1} className="section flex min-h-svh flex-col justify-end bg-gradient-to-b from-ink/90 via-ink/60 to-ink/90 !pb-8">
      <div className="wrap">
        <p className="eyebrow mb-6">05 / Contact</p>
        <h2 data-split className="font-display text-[clamp(3.4rem,13vw,13rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.04em]"><SplitText text="Let's build something." by="char" /></h2>
        <div className="mt-12 flex flex-wrap items-center gap-4" data-reveal>
          <a href={`mailto:${profile.email}`} className="btn btn-solid !px-8 !py-4 !text-base break-all" data-magnetic data-cursor="write">{profile.email}</a>
          <button type="button" onClick={copy} className="btn !py-4" aria-live="polite">{status}</button>
          <a href={profile.resume} download className="btn !py-4" data-magnetic>Download resume ↓</a>
        </div>
        <ul className="mt-14 border-t border-line">
          {links.map(([k, v, href]) => (
            <li key={k} data-reveal>
              <a href={href} target="_blank" rel="noopener noreferrer" className="row-link" data-cursor="open">
                <span className="font-display text-3xl font-bold md:text-6xl">{k}</span><span className="font-mono text-sm">{v} ↗</span>
              </a>
            </li>
          ))}
        </ul>
        <footer className="mt-16 flex flex-wrap justify-between gap-3 text-sm text-paper/55">
          <p>© {new Date().getFullYear()} {profile.name}</p><p>{profile.location}</p>
        </footer>
      </div>
    </section>
  );
}
