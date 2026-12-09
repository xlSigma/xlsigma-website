import Link from 'next/link';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  href?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
  /** Opens href in a new tab. Put screen-reader-only "(opens in a new tab)" text in the children. */
  newTab?: boolean;
  className?: string;
};

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-sm px-7 py-3.5 text-[0.9375rem] font-semibold ' +
  'transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60';

const VARIANTS = {
  primary:   'bg-gold text-navy hover:bg-gold-bright',
  secondary: 'border border-(--btn-line) text-(--btn-line) hover:bg-(--btn-line) hover:text-(--btn-inv)',
} as const;

export default function Button({
  children, variant = 'primary', href, type = 'button', onClick, disabled, newTab, className = '',
}: Props) {
  const cls = `${BASE} ${VARIANTS[variant]} ${className}`;
  if (href && newTab) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  if (href) {
    return <Link href={href} className={cls}>{children}</Link>;
  }
  return <button type={type} onClick={onClick} disabled={disabled} className={cls}>{children}</button>;
}
