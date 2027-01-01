import { Link } from 'react-router-dom';

interface ArrowProps {
  to: string;
  children: React.ReactNode;
  variant?: 'solid' | 'outline';
  className?: string;
}

export function ArrowLink({ to, children, variant = 'solid', className = '' }: ArrowProps) {
  const base =
    'group inline-flex items-center gap-3 rounded-full px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-300';
  const styles =
    variant === 'solid'
      ? 'bg-bone text-ink-950 hover:bg-crimson hover:text-bone'
      : 'border border-ink-600 text-bone hover:border-crimson hover:text-crimson';

  return (
    <Link to={to} className={`${base} ${styles} ${className}`}>
      {children}
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
