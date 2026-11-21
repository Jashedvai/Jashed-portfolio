interface MarqueeDividerProps {
  items: string[];
  variant?: 'light' | 'dark';
}

export function MarqueeDivider({ items, variant = 'light' }: MarqueeDividerProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden py-3.5 border-y select-none ${
        variant === 'dark'
          ? 'bg-[#3e1f0f] border-[#d39a6a]/20 text-[#fff1e8]'
          : 'bg-[var(--surface-page)] border-[var(--border-subtle)] text-[var(--ink-secondary)]'
      }`}
    >
      <div className="animate-marquee">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="font-mono text-xs tracking-wide px-5 whitespace-nowrap">{item}</span>
            <span
              className={variant === 'dark' ? 'text-[#d39a6a] text-xs' : 'text-[var(--ink-accent)] text-xs'}
              aria-hidden="true"
            >
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
