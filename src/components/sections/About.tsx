import SplitText from '@/components/ui/SplitText';
import Heading from './Heading';

const words = ['Python', 'Web apps', 'AI', 'Data', 'Java', 'Problem solving'];
const cards = [
  ['Now', 'Pursuing an MCA at Acropolis Institute of Technology and Research, graduating in June 2027.'],
  ['Interested in', 'Full stack and backend development, applied AI, and working with data.'],
  ['How I work', 'I learn quickly, work hard and enjoy solving problems. I like turning what I study into projects that run.'],
  ['Looking for', 'A first role at a reputed organisation where I can build, learn and keep growing.'],
];

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="section overflow-hidden bg-gradient-to-b from-ink via-ink/95 to-ink/85">
      <div className="wrap">
        <Heading index="01" label="About" title="Curious by habit, a builder by practice." />
        <p data-scrub className="mb-20 max-w-5xl font-display text-[clamp(1.6rem,3.6vw,3.2rem)] leading-[1.2]">
          <SplitText text="I'm Rupali, a developer and AI enthusiast from Indore. My projects so far include an interview practice platform, an expense ledger, a sales analytics dashboard and a website for a catering business." />
        </p>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(([k, v]) => (
            <div key={k} className="spot bg-ink p-7" data-spot>
              <div data-reveal><h3 className="eyebrow mb-5">{k}</h3><p className="text-paper/80">{v}</p></div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-24 select-none whitespace-nowrap" aria-hidden="true">
        <div data-parallax="12" className="flex justify-center gap-10 font-display text-[clamp(3rem,10vw,9rem)] font-extrabold uppercase">
          {words.map((w, i) => <span key={w} className={i % 2 ? 'text-amber' : 'outline-text'}>{w}</span>)}
        </div>
      </div>
    </section>
  );
}
