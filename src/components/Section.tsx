import type { ReactNode } from 'react';

export type SurfaceMode = 'light' | 'alabaster' | 'dark' | 'dark-elevated';

interface SectionProps {
  id?: string;
  surface: SurfaceMode;
  padding?: 'default' | 'manifesto' | 'compact' | 'none';
  topRule?: boolean;
  container?: 'editorial' | 'stage' | 'none';
  className?: string;
  children: ReactNode;
}

export function Section({
  id,
  surface,
  padding = 'default',
  topRule = false,
  container = 'editorial',
  className = '',
  children,
}: SectionProps) {
  const padClass =
    padding === 'manifesto'
      ? 'band-pad-manifesto'
      : padding === 'compact'
        ? 'band-pad-compact'
        : padding === 'none'
          ? ''
          : 'band-pad';

  const ruleClass = topRule ? 'band-top-rule' : '';

  const content =
    container === 'editorial' ? (
      <div className="container">{children}</div>
    ) : container === 'stage' ? (
      <div className="container-stage">{children}</div>
    ) : (
      children
    );

  return (
    <section
      id={id}
      data-surface={surface}
      className={`band ${padClass} ${ruleClass} ${className}`.trim()}
    >
      {content}
    </section>
  );
}
