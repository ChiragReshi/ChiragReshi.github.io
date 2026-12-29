interface HoverLettersProps {
  text: string;
  className?: string;
}

const palette = ['#7AA2F7', '#BB9AF7', '#7DCFFF', '#9ECE6A', '#E0AF68', '#F7768E'];

export function HoverLetters({ text, className = '' }: HoverLettersProps) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((char, idx) => {
        if (char === ' ') {
          return (
            <span key={idx} aria-hidden="true">
              {' '}
            </span>
          );
        }
        const color = palette[idx % palette.length];
        return (
          <span
            key={idx}
            aria-hidden="true"
            className="hover-letter"
            style={{ ['--letter-color' as string]: color }}
          >
            {char}
          </span>
        );
      })}
    </span>
  );
}
