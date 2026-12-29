interface HoverWordsProps {
  text: string;
  className?: string;
}

const palette = ['#7AA2F7', '#BB9AF7', '#7DCFFF', '#9ECE6A', '#E0AF68', '#F7768E'];

export function HoverWords({ text, className = '' }: HoverWordsProps) {
  const words = text.split(' ');
  return (
    <span className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span
            aria-hidden="true"
            className="hover-word"
            style={{ ['--word-color' as string]: palette[idx % palette.length] }}
          >
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}
