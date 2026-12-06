type Props = {
  quote: string;
  source: string;
  publication: string;
  href: string;
  year?: string;
  className?: string;
};

/**
 * Quoted source card for light sections: quote, then "Source | Publication (Year)".
 * The publication title links to the source in a new tab.
 */
export default function QuoteCard({ quote, source, publication, href, year, className = '' }: Props) {
  return (
    <figure className={`flex h-full flex-col justify-between gap-6 border border-(--rule) border-t-2 border-t-gold bg-white p-7 md:p-8 ${className}`}>
      <blockquote>
        <p className="font-serif text-xl font-medium leading-snug text-balance text-(--fg) md:text-2xl">
          &ldquo;{quote}&rdquo;
        </p>
      </blockquote>
      <figcaption className="text-sm leading-relaxed text-(--fg-muted)">
        {source} |{' '}
        <cite className="not-italic">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-(--fg) underline decoration-(--accent) underline-offset-4 hover:decoration-2"
          >
            {publication}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </cite>
        {year && <> ({year})</>}
      </figcaption>
    </figure>
  );
}
