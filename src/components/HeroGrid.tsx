export function HeroGrid({ offset = 0 }: { offset?: number }) {
  return (
    <div className="hero-grid-bg" aria-hidden="true">
      <svg viewBox="-160 -160 320 320" fill="none" stroke="currentColor">
        <g transform={`rotate(${offset})`}>
          {Array.from({ length: 36 }, (_, i) => (
            <ellipse key={i} rx="141" ry="64" transform={`rotate(${i * 5})`}
              stroke={i % 18 === 0 ? 'var(--orange)' : 'currentColor'}
              strokeWidth={i % 18 === 0 ? 2 : 0.7} />
          ))}
          <circle cx="141" r="6" stroke="none" fill="var(--orange)" />
          <circle cy="-141" r="6" stroke="none" fill="var(--orange)" />
        </g>
      </svg>
    </div>
  );
}
