interface Props {
  variant: 'radial' | 'columns' | 'bands' | 'grid';
  className?: string;
}

/**
 * Original concept artwork for each project — geometric compositions rather than
 * mock screenshots, so nothing implies a UI that does not exist.
 */
export function ProjectArt({ variant, className = '' }: Props) {
  const common = 'h-full w-full';

  if (variant === 'radial') {
    return (
      <svg viewBox="0 0 400 300" className={`${common} ${className}`} aria-hidden="true">
        <rect width="400" height="300" fill="#0E0E11" />
        {[110, 84, 58, 32].map((r, i) => (
          <circle
            key={r}
            cx="200"
            cy="150"
            r={r}
            fill="none"
            stroke="#C81E29"
            strokeOpacity={0.25 + i * 0.2}
            strokeWidth={i === 1 ? 8 : 1}
          />
        ))}
        <circle cx="200" cy="150" r="12" fill="#F4F1EA" />
        <line x1="0" y1="150" x2="400" y2="150" stroke="#F4F1EA" strokeOpacity="0.1" />
      </svg>
    );
  }

  if (variant === 'columns') {
    return (
      <svg viewBox="0 0 400 300" className={`${common} ${className}`} aria-hidden="true">
        <rect width="400" height="300" fill="#15151A" />
        {Array.from({ length: 9 }).map((_, i) => (
          <rect
            key={i}
            x={28 + i * 40}
            y={70 + ((i * 37) % 110)}
            width="16"
            height={230 - 70 - ((i * 37) % 110)}
            fill={i === 4 ? '#C81E29' : '#F4F1EA'}
            fillOpacity={i === 4 ? 1 : 0.16}
          />
        ))}
        <line x1="0" y1="230" x2="400" y2="230" stroke="#F4F1EA" strokeOpacity="0.35" />
      </svg>
    );
  }

  if (variant === 'bands') {
    return (
      <svg viewBox="0 0 400 300" className={`${common} ${className}`} aria-hidden="true">
        <rect width="400" height="300" fill="#0E0E11" />
        {Array.from({ length: 14 }).map((_, i) => (
          <rect
            key={i}
            x="0"
            y={i * 22}
            width={400}
            height={i % 3 === 0 ? 9 : 3}
            fill={i % 5 === 0 ? '#C81E29' : '#F4F1EA'}
            fillOpacity={i % 5 === 0 ? 0.75 : 0.12}
          />
        ))}
        <rect x="150" y="112" width="100" height="76" fill="#08080A" />
        <rect x="150" y="112" width="100" height="76" fill="none" stroke="#F4F1EA" strokeOpacity="0.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" className={`${common} ${className}`} aria-hidden="true">
      <rect width="400" height="300" fill="#0E0E11" />
      {Array.from({ length: 10 }).map((_, i) =>
        Array.from({ length: 8 }).map((_, j) => {
          const active = (i * 8 + j) % 9 === 0;
          return (
            <rect
              key={`${i}-${j}`}
              x={20 + i * 37}
              y={20 + j * 33}
              width={active ? 22 : 5}
              height={active ? 8 : 5}
              fill={active ? '#C81E29' : '#F4F1EA'}
              fillOpacity={active ? 0.95 : 0.25}
            />
          );
        }),
      )}
    </svg>
  );
}
