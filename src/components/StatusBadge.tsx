export type StatusTone = 'live' | 'preview' | 'ion' | 'neutral';

interface StatusBadgeProps {
  tone: StatusTone;
  label: string;
}

export function StatusBadge({ tone, label }: StatusBadgeProps) {
  return (
    <span className="status-chip">
      <span className={`status-dot ${tone}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
