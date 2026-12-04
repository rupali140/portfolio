import SplitText from '@/components/ui/SplitText';
export default function Heading({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <div className="mb-12 md:mb-20">
      <p className="eyebrow mb-4 flex items-center gap-4"><span>{index} / {label}</span><span data-wipe className="h-px flex-1 bg-amber/50" /></p>
      <h2 data-split className="max-w-5xl font-display text-[clamp(2.6rem,7vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.03em]"><SplitText text={title} /></h2>
    </div>
  );
}
