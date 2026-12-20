import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'champagne' | 'outline-light';

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

interface InternalLinkProps extends BaseProps {
  to: string;
  href?: never;
  onClick?: () => void;
}

interface ExternalLinkProps extends BaseProps {
  href: string;
  to?: never;
  target?: string;
  rel?: string;
  onClick?: () => void;
}

interface NativeButtonProps extends BaseProps {
  to?: never;
  href?: never;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
}

export type EditorialButtonProps = InternalLinkProps | ExternalLinkProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-espresso text-ivory border border-espresso hover:bg-charcoal hover:border-charcoal',
  secondary:
    'bg-transparent text-espresso border border-espresso/35 hover:border-espresso hover:bg-espresso/5',
  champagne:
    'bg-champagne text-espresso border border-champagne hover:bg-[#D4B692] hover:border-[#D4B692]',
  'outline-light':
    'bg-transparent text-ivory border border-ivory/40 hover:border-champagne hover:text-champagne',
};

const BASE_CLASSES =
  'inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm px-6 py-3 font-sans text-[16px] font-medium tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne';

export function EditorialButton(props: EditorialButtonProps) {
  const { variant = 'primary', className = '', children } = props;
  const combined = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={combined}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        className={combined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      className={`${combined} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {children}
    </button>
  );
}
