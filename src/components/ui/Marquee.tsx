import { useReducedMotion } from 'framer-motion';

interface MarqueeProps {
  items: string[];
  speed?: number;
}

/** Continuous ticker. Renders as a static wrap list under reduced motion. */
export function Marquee({ items, speed = 42 }: MarqueeProps) {
  const reduced = useReducedMotion();
  const row = [...items, ...items];

  if (reduced) {
    return (
      <ul className="flex flex-wrap gap-x-8 gap-y-2">
        {items.map((item) => (
          <li key={item} className="eyebrow">{item}</li>
        ))}
      </ul>
    );
  }

  return (
    <div className="relative overflow-hidden py-4">
      <div
        className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform"
        style={{ animation: `marquee ${speed}s linear infinite` }}
        aria-hidden="true"
      >
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10">
            <span className="eyebrow">{item}</span>
            <span className="h-1 w-1 rounded-full bg-crimson" />
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      <span className="sr-only">{items.join(', ')}</span>
    </div>
  );
}
