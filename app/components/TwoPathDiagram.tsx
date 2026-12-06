type Node = { title: string; line: string };

const START: Node = {
  title: 'AI Opportunity & Value Assessment',
  line:  'Which workflows are ready, and what is each worth?',
};
const PATHS: Node[] = [
  { title: 'Automate now',   line: 'The process is sound. Apply AI or automation to the work as it runs today.' },
  { title: 'Redesign first', line: 'The process is the problem. Fix the flow, then apply AI where it adds value.' },
];
const END: Node = { title: 'Measured results', line: 'Track the outcome and scale what works.' };

const TEXT_ALTERNATIVE =
  'An AI Opportunity & Value Assessment leads to one of two paths, Automate now or Redesign first. ' +
  'Both lead to measured results.';

function NodeCard({ node, emphasis = false }: { node: Node; emphasis?: boolean }) {
  return (
    <div
      className={`h-full rounded-sm bg-navy-dark px-5 py-5 text-center md:px-6 ${
        emphasis ? 'border-2 border-gold' : 'border border-gold/60'
      }`}
    >
      <p className="font-serif text-xl font-medium leading-snug text-(--fg)">{node.title}</p>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-(--fg-muted)">{node.line}</p>
    </div>
  );
}

/**
 * Phone connector (below md). The two path cards stack, so a gold rail on their left joins them
 * as parallel options. split: from the center of the node above, across to the rail, then down
 * into it. join: from the rail, across to the center, then down to the node below.
 */
function RailConnector({ variant }: { variant: 'split' | 'join' }) {
  return (
    <div aria-hidden="true" className="relative h-8 md:hidden">
      {variant === 'split' ? (
        <>
          <span className="absolute top-0 left-1/2 h-4 w-0.5 -translate-x-1/2 bg-gold" />
          <span className="absolute top-4 right-1/2 left-3 h-0.5 bg-gold" />
          <span className="absolute top-4 bottom-0 left-3 w-0.5 bg-gold" />
        </>
      ) : (
        <>
          <span className="absolute top-0 left-3 h-4 w-0.5 bg-gold" />
          <span className="absolute top-4 right-1/2 left-3 h-0.5 bg-gold" />
          <span className="absolute top-4 bottom-0 left-1/2 w-0.5 -translate-x-1/2 bg-gold" />
        </>
      )}
    </div>
  );
}

/**
 * Connector between the single node and the two path nodes (md and up).
 * split: one line in at the top, two lines out at 25% and 75%. join: the reverse.
 */
function BranchLines({ variant }: { variant: 'split' | 'join' }) {
  const d =
    variant === 'split'
      ? 'M50 0 V20 M25 20 H75 M25 20 V40 M75 20 V40'
      : 'M25 0 V20 M75 0 V20 M25 20 H75 M50 20 V40';
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      className="hidden h-12 w-full text-gold md:block"
    >
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Two-path branching diagram for navy sections. Arrows are decorative; the figcaption is the text alternative. */
export default function TwoPathDiagram({ className = '' }: { className?: string }) {
  return (
    <figure className={`mx-auto max-w-4xl ${className}`}>
      <figcaption className="sr-only">{TEXT_ALTERNATIVE}</figcaption>

      <div className="mx-auto md:max-w-md">
        <NodeCard node={START} emphasis />
      </div>

      <RailConnector variant="split" />
      <BranchLines variant="split" />

      {/* Padding instead of a column gap keeps each column centered at 25% and 75%, under the branch lines.
          Below md the cards are indented, and each item draws its piece of the rail (through the gap below
          it) and a tick into its card, as decorative pseudo-elements. */}
      <ul className="grid list-none gap-4 p-0 pl-8 md:grid-cols-2 md:gap-0 md:pl-0">
        {PATHS.map((node) => (
          <li
            key={node.title}
            className={
              'relative md:px-4 ' +
              'before:absolute before:top-1/2 before:-left-5 before:h-0.5 before:w-5 before:bg-gold ' +
              'after:absolute after:top-0 after:-bottom-4 after:-left-5 after:w-0.5 after:bg-gold ' +
              'last:after:bottom-0 md:before:hidden md:after:hidden'
            }
          >
            <NodeCard node={node} />
          </li>
        ))}
      </ul>

      <RailConnector variant="join" />
      <BranchLines variant="join" />

      <div className="mx-auto md:max-w-md">
        <NodeCard node={END} emphasis />
      </div>
    </figure>
  );
}
