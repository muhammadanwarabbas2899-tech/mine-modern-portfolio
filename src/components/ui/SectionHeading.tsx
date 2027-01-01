interface Props {
  index: string;
  label: string;
  title: string;
  className?: string;
}

export function SectionHeading({ index, label, title, className = '' }: Props) {
  return (
    <div className={className}>
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-[11px] text-crimson">{index}</span>
        <span className="eyebrow">{label}</span>
      </div>
      <h2 className="display-md mt-5 max-w-3xl">{title}</h2>
    </div>
  );
}
