import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

interface ButtonBaseProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'text';
  size?: 'md' | 'sm';
  withArrow?: boolean;
  className?: string;
}

interface LinkButtonProps extends ButtonBaseProps {
  to: string;
  onClick?: never;
  type?: never;
  disabled?: never;
}

interface ActionButtonProps extends ButtonBaseProps {
  to?: never;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

type ButtonProps = LinkButtonProps | ActionButtonProps;

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  withArrow = false,
  className = '',
  ...rest
}: ButtonProps) {
  const classes =
    variant === 'text'
      ? `text-link ${className}`.trim()
      : `btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>
      {withArrow && <ArrowRight className="btn-arrow" strokeWidth={1.6} aria-hidden="true" />}
    </>
  );

  if ('to' in rest && typeof rest.to === 'string') {
    return (
      <Link to={rest.to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={rest.type ?? 'button'}
      onClick={rest.onClick}
      disabled={rest.disabled}
      className={classes}
    >
      {content}
    </button>
  );
}
