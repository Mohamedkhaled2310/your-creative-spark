export function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];

  return (
    <div className="mask-fade-x group relative overflow-hidden py-2">
      <div className="marquee-track flex w-max gap-3 group-hover:[animation-play-state:paused]">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-2 rounded-full border border-border bg-surface/60 px-5 py-2.5 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
