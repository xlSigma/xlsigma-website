import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /** Optional attribution. When set, the quote renders as a figure with a blockquote and a caption. */
  cite?: ReactNode;
  className?: string;
};

const QUOTE = 'font-serif text-title font-medium leading-snug text-balance text-(--fg)';

export default function PullQuote({ children, cite, className = '' }: Props) {
  if (cite) {
    return (
      <figure className={`border-l-2 border-gold pl-6 md:pl-8 ${className}`}>
        <blockquote>
          <p className={QUOTE}>{children}</p>
        </blockquote>
        <figcaption className="mt-4 text-[0.9375rem] text-pretty text-(--fg-muted)">{cite}</figcaption>
      </figure>
    );
  }
  return (
    <div className={`border-l-2 border-gold pl-6 md:pl-8 ${className}`}>
      <p className={QUOTE}>{children}</p>
    </div>
  );
}
