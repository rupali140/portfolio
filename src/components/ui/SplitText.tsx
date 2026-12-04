/** Splits text into masked words/characters while keeping one readable label. */
export default function SplitText({ text, by = 'word', className = '' }: { text: string; by?: 'word' | 'char'; className?: string }) {
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, i, all) => (
          <span key={i}>
            <span className="split-word">
              {(by === 'char' ? Array.from(word) : [word]).map((part, j) => (
                <span key={j} className="split-unit">{part}</span>
              ))}
            </span>
            {i < all.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </span>
  );
}
