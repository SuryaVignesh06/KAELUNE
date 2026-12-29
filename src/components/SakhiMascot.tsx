import { useId } from 'react';

interface SakhiMascotProps {
  className?: string;
  color?: string;
  size?: number | string;
  animated?: boolean;
  listening?: boolean;
  label?: string;
}

/**
 * Exact vector silhouette extracted from the Sakhi mascot icon:
 * rounded gumdrop/ghost dome with soft twin base curves and vertical pill eyes.
 * Uses an SVG mask so eyes remain transparent over any background surface.
 */
export function SakhiMascot({
  className = '',
  color = 'currentColor',
  size,
  animated = true,
  listening = false,
  label,
}: SakhiMascotProps) {
  const maskId = useId();
  const style = size !== undefined ? { width: size, height: 'auto' } : undefined;

  return (
    <svg
      className={
        'sakhi-mascot-icon' +
        (animated ? ' is-animated' : '') +
        (listening ? ' is-listening' : '') +
        (className ? ' ' + className : '')
      }
      style={style}
      viewBox="0 0 100 94"
      fill="none"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="100" height="94" fill="#fff" />
          <g className="sakhi-eyes">
            <rect x="35" y="42" width="11" height="22" rx="5.5" fill="#000" />
            <rect x="57" y="42" width="11" height="22" rx="5.5" fill="#000" />
          </g>
        </mask>
      </defs>
      <path
        mask={`url(#${maskId})`}
        fill={color}
        d="M50 3C60.5 3 68.5 11.5 74.2 24.5C80.5 38.8 89 56.2 91.2 69.2C93 79.8 87.5 89 77 90C68 90.8 61 86.2 50 86.2C39 86.2 32 90.8 23 90C12.5 89 7 79.8 8.8 69.2C11 56.2 19.5 38.8 25.8 24.5C31.5 11.5 39.5 3 50 3Z"
      />
    </svg>
  );
}
