interface TickerRowProps {
  label: string;
  items: string[];
  direction?: 'left' | 'right';
  className?: string;
}

const TickerRow = ({ label, items, direction = 'left', className }: TickerRowProps) => {
  const animation =
    direction === 'left'
      ? 'animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none'
      : 'animate-marquee-reverse group-hover:[animation-play-state:paused] motion-reduce:animate-none';

  return (
    <div className={`group relative overflow-hidden py-3 ${className ?? ''}`}>
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-black to-transparent z-10`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-black to-transparent z-10`}
        aria-hidden="true"
      />

      <div className={`flex w-max ${animation}`}>
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center gap-8 pr-8"
            aria-hidden={copy === 1}
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-zinc-500">
              {label}
            </span>
            {items.map((item) => (
              <span
                key={item}
                className="flex items-center gap-8 text-xs font-mono uppercase tracking-[0.2em] text-zinc-600"
              >
                {item}
                <span className="text-zinc-800" aria-hidden="true">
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

/** Full-bleed dual marquee that separates the two tracks of the work. */
const TrackTicker = () => (
  <div className="bg-black border-y border-white/10 font-sans select-none">
    <TickerRow
      label="Research"
      items={[
        'Prototype',
        'Evaluate',
        'Reproduce',
        'Vision Transformers',
        'Token Classification',
        'Audio & Speech',
        'Anomaly Detection',
      ]}
    />
    <div className="border-t border-white/5" />
    <TickerRow
      label="Engineering"
      direction="right"
      items={[
        'Ship',
        'Observe',
        'Iterate',
        'FastAPI',
        'React',
        'Docker',
        'Kubernetes',
        'MLflow',
        'CI/CD',
      ]}
    />
  </div>
);

export default TrackTicker;
