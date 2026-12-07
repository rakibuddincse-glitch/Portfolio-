interface TickerRowProps {
  label: string;
  items: string[];
  direction?: 'left' | 'right';
}

const TickerRow = ({ label, items, direction = 'left' }: TickerRowProps) => {
  const animation =
    direction === 'left'
      ? 'animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none'
      : 'animate-marquee-reverse group-hover:[animation-play-state:paused] motion-reduce:animate-none';

  return (
    <div className="group relative overflow-hidden py-3">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-background to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-background to-transparent z-10"
        aria-hidden="true"
      />

      <div className={`flex w-max ${animation}`}>
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center gap-7 pr-7"
            aria-hidden={copy === 1}
          >
            <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.28em] text-primary">
              {label}
            </span>
            {items.map((item) => (
              <span
                key={item}
                className="flex items-center gap-7 text-xs font-mono tracking-[0.12em] text-muted-foreground"
              >
                {item}
                <span className="text-border" aria-hidden="true">
                  /
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const TrackTicker = () => (
  <div className="bg-surface/40 border-y border-border font-sans select-none">
    <TickerRow
      label="Research"
      items={[
        'Natural Language Processing',
        'Vision-Language Models',
        '3D Vision',
        'Spatial Intelligence',
        'World Models',
        'Embodied AI',
        'Explainable AI (XAI)',
      ]}
    />
    <div className="border-t border-border/60" />
    <TickerRow
      label="Engineering"
      direction="right"
      items={[
        'PyTorch',
        'Transformers',
        'LangChain & RAG',
        'FastAPI',
        'Docker',
        'Kubernetes',
        'MLflow',
        'React & TypeScript',
      ]}
    />
  </div>
);

export default TrackTicker;
