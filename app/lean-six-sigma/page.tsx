import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Section from '../components/ui/Section';
import ContentContainer from '../components/ui/ContentContainer';
import MedallionHero from '../components/ui/MedallionHero';
import Eyebrow from '../components/ui/Eyebrow';
import Headline from '../components/ui/Headline';
import Rule from '../components/ui/Rule';
import Button from '../components/ui/Button';
import PullQuote from '../components/ui/PullQuote';
import { pageMetadata } from '../lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Lean Six Sigma for the AI Era | xlSigma',
  description:
    'How xlSigma applies Lean Six Sigma when AI is part of the work: trustworthy evidence, tested change, and controls that keep results in place.',
  path: '/lean-six-sigma',
});

/* ---------- Content (approved verbatim: 2026-12-07, expanded in Wave 3 on 2026-12-09) ---------- */

/* Non-breaking space, used between "Ch." and its number and inside "Level 3". */
const NBSP = ' ';

const BOOK_TITLE = 'Smarter Systems, Same Old Problems';
const BOOK_SUBTITLE = "What AI Can't Do - and What Only You Can";
const FELDMAN_BOOK_URL = 'https://www.amazon.com/SMARTER-SYSTEMS-SAME-OLD-PROBLEMS/dp/B0GZ9GTGZ2';

const WHY_NOW = [
  {
    title: 'Speed is not rigor.',
    body: 'Fast analysis can skip the reflection that good decisions need. We protect that time, even when AI compresses the analytical work.',
    source: `The Speed Trap, Feldman, Ch.${NBSP}4`,
  },
  {
    title: 'Bad data scales too.',
    body: 'AI absorbs measurement problems instead of flagging them. We verify the evidence before we scale the analysis.',
    source: `Feldman, Ch.${NBSP}6`,
  },
  {
    title: 'Culture decides results.',
    body: 'Improvement programs rarely fail for lack of method. They fail on leadership, trust, and ownership, so we design for those from the first day.',
    source: `Feldman, Ch.${NBSP}1 and 2`,
  },
];

const DMAIC = [
  {
    label: 'Define',
    question: 'What outcome matters?',
    gate: 'An agreed problem, a baseline, and a short set of measures drawn from customer or mission requirements, each with a named owner.',
    source: '',
    ai: 'Synthesizing documents, stakeholder input, and prior analyses.',
  },
  {
    label: 'Measure',
    question: 'What evidence can we trust?',
    gate: 'Data checked for accuracy, completeness, consistency, timeliness, and validity, then passed through six measurement gates, including a human sense-check, before it informs a decision.',
    source: `Five Dimensions of Data Quality and Six Gates Before You Trust the Model, Feldman, Ch.${NBSP}6`,
    ai: 'Extracting, reconciling, and profiling data at scale.',
  },
  {
    label: 'Analyze',
    question: 'What causes the gap?',
    gate: 'Every AI-identified relationship treated as a hypothesis, screened for reverse causation, confounding, and coincidence, then tested against a walk of the actual process.',
    source: `The Three Causal Traps, Feldman, Ch.${NBSP}5`,
    ai: 'Anomaly detection, pattern finding, process mining, and hypothesis generation.',
  },
  {
    label: 'Improve',
    question: 'What change works in practice?',
    gate: 'A pilot with success measures, side-effect measures, and a way back, plus an explicit decision on how much authority any AI receives.',
    source: '',
    ai: 'Simulating options, decision support, and intelligent automation.',
  },
  {
    label: 'Control',
    question: 'Who sustains the result and responds to drift?',
    gate: 'A control plan with all six elements, including a named person, not a role, as its owner, and a response chain that works beyond the dashboard.',
    source: `The six-element Control Plan, Feldman, Ch.${NBSP}8`,
    ai: 'Continuous monitoring, exception detection, and alerts.',
  },
];

const LAYERS = [
  {
    name: 'Judgment',
    owner: 'People',
    body: 'Set objectives and values, weigh trade-offs, authorize action, and own the consequences.',
  },
  {
    name: 'Analysis',
    owner: 'Shared',
    body: 'AI finds patterns and drafts options. People supply context, challenge assumptions, and choose how to verify.',
  },
  {
    name: 'Data',
    owner: 'AI',
    body: 'Retrieve, reconcile, summarize, and flag anomalies at a scale no team can match.',
  },
];

const JUDGMENT_AT_SCALE = [
  'Decision classes, with evidence requirements proportionate to consequence',
  'Named owners and clear escalation paths',
  'Decision records that capture the evidence, the authority used, and the outcome',
  'Outcome reviews that measure decision quality, not just throughput',
];

const WALK_STEPS = [
  'Start at the customer, and define what good looks like from there.',
  'Walk the physical flow of the work, including the waiting.',
  'Talk to the people doing the work.',
  'Map every handoff.',
  'Note the workarounds.',
  'Compare what we saw with what the AI analysis showed.',
];

const WORKAROUND_RECORD = [
  { term: 'Trigger', detail: 'What prompts it' },
  { term: 'Action', detail: 'What people do' },
  { term: 'Rationale', detail: 'Why they do it' },
  { term: 'Consequence', detail: 'What it costs or saves' },
];

const ALERT_CHAIN = ['Alert generated', 'Acknowledged', 'Investigated', 'Action taken', 'Confirmed resolved'];

/* Ladder heights rise left to right from 700 px. Below 700 px the levels stack with Level 4 on top. */
const MATURITY = [
  {
    level: 1,
    name: 'Reactive',
    body: 'No control system. Problems surface when someone complains.',
    tag: '',
    cls: 'order-4 min-[700px]:order-none min-[700px]:min-h-[11rem] border-t-2 border-(--rule) bg-white',
    num: 'text-(--fg-muted)',
  },
  {
    level: 2,
    name: 'Detected',
    body: 'Monitoring is in place, but no structured response follows an alert.',
    tag: '',
    cls: 'order-3 min-[700px]:order-none min-[700px]:min-h-[13rem] border-t-2 border-(--rule) bg-white',
    num: 'text-(--fg-muted)',
  },
  {
    level: 3,
    name: 'Controlled',
    body: 'Monitoring with a structured, owned response.',
    tag: 'Our handover standard',
    cls: 'order-2 min-[700px]:order-none min-[700px]:min-h-[15rem] border-t-4 border-gold bg-gold-wash',
    num: 'text-gold-ink',
  },
  {
    level: 4,
    name: 'Adaptive',
    body: 'Monitoring with continuous learning that feeds back into the process.',
    tag: 'The path we leave in place',
    cls: 'order-1 min-[700px]:order-none min-[700px]:min-h-[17rem] border-t-2 border-dashed border-(--rule) bg-white',
    num: 'text-(--fg-muted)',
  },
];

const HUMAN_CONDITIONS = [
  {
    title: 'Safety to challenge',
    body: "People can question an analysis, an AI output, or a leader's view without penalty. Every review asks what the analysis might be missing.",
  },
  {
    title: 'Leaders who model it',
    body: 'Leaders show intellectual humility, reward honest bad news, and meet failure with curiosity before blame.',
  },
  {
    title: 'Protected improvement time',
    body: 'Process walks, reviews, and reflection are scheduled and are not the first thing cut when operations get busy.',
  },
  {
    title: 'Skepticism as information',
    body: "Experienced practitioners' doubts and resistance are investigated as evidence about the system, not managed as obstruction.",
  },
  {
    title: 'Commitment, not compliance',
    body: 'The people who will run the changed process help diagnose it and decide on it, so the conclusion is theirs.',
  },
  {
    title: 'Trust as infrastructure',
    body: 'Trust between colleagues, with leadership, and in AI tools is built through consistent behavior and treated as a design concern.',
  },
];

const FURTHER_READING = [
  {
    title: 'What Continuous Improvement Programs Should Consider as Organizations Embrace AI',
    href: 'https://www.isixsigma.com/artificial-intelligence/what-continuous-improvement-programs-should-consider-as-organizations-embrace-ai/',
  },
  {
    title: 'How AI Can Be Used in the DMAIC Process',
    href: 'https://www.isixsigma.com/artificial-intelligence/how-ai-can-be-used-in-the-dmaic-process/',
  },
  {
    title: 'Can AI Replace Lean Six Sigma Master Black Belts?',
    href: 'https://www.isixsigma.com/artificial-intelligence/can-ai-replace-lean-six-sigma-master-black-belts/',
  },
  {
    title: 'Preparing Your Workforce for the AI Revolution',
    href: 'https://www.isixsigma.com/artificial-intelligence/preparing-your-workforce-for-the-ai-revolution/',
  },
];

/* ---------- Shared styles ---------- */

const TEXT_LINK =
  'font-semibold text-(--fg) underline decoration-(--accent) underline-offset-4 hover:decoration-2';

const SOURCE = 'text-sm leading-relaxed text-pretty text-(--fg-muted)';
const SOURCE_SM = 'text-[0.8125rem] leading-relaxed text-pretty text-(--fg-muted)';
const CARD_TITLE = 'font-serif text-[1.375rem] font-medium leading-tight tracking-tight text-(--fg)';
const SMALL_LABEL = 'text-xs font-semibold uppercase tracking-[0.12em]';

const NEW_TAB = <span className="sr-only"> (opens in a new tab)</span>;

/** Two-line pull quote citation: the author, then the italic book title and chapter. */
function FeldmanCite({ where }: { where: string }) {
  return (
    <>
      <span className="block">Dr. Ken Feldman</span>
      <span className="block text-sm">
        <i>{BOOK_TITLE}</i>, {where}
      </span>
    </>
  );
}

/* ---------- Page ---------- */

export default function LeanSixSigmaPage() {
  return (
    <>
      {/* 1. HERO */}
      <MedallionHero>
        <Headline level={1} size="display" className="mx-auto mb-8 max-w-4xl">
          Lean Six Sigma for the AI Era
        </Headline>
        <p className="mx-auto max-w-3xl text-lead text-balance text-(--fg-muted)">
          AI accelerates analysis.<br className="hidden md:inline" /> xlSigma turns it into verified improvement and
          sustained performance.
        </p>
      </MedallionHero>

      {/* 2. HOW WE WORK */}
      <Section variant="white">
        <ContentContainer>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Eyebrow className="mb-5">How We Work</Eyebrow>
              <Rule variant="gold" className="mb-8" />
              <PullQuote>
                Lean Six Sigma is xlSigma&apos;s transformation discipline. Semantic-to-Action™ is our AI
                transformation architecture.
              </PullQuote>
            </div>
            <p className="text-lead text-(--fg-muted) lg:col-span-7 lg:pt-14">
              We combine Lean Six Sigma discipline with operational expertise, AI and change leadership to
              solve material business and mission problems. We establish trustworthy evidence, test causes
              and interventions with the people who do the work, and build the ownership and control that
              keep results in place.
            </p>
          </div>
        </ContentContainer>
      </Section>

      {/* 3. WHY IT MATTERS MORE NOW */}
      <Section variant="paper" aria-labelledby="why-now-heading">
        <ContentContainer>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Eyebrow className="mb-5">Why It Matters More Now</Eyebrow>
              <Rule variant="gold" className="mb-7" />
              <Headline id="why-now-heading" level={2} size="xl">
                Faster Analysis Is Not Better Improvement
              </Headline>
            </div>
            <PullQuote className="lg:col-span-6 lg:self-end" cite={<FeldmanCite where="Foreword" />}>
              &quot;AI makes the capable more capable, and it makes the dysfunctional more visibly
              dysfunctional.&quot;
            </PullQuote>
          </div>
          <p className="mt-10 max-w-3xl text-lead text-(--fg-muted)">
            AI can find patterns, draft analyses, and flag anomalies in minutes. That speed is real. It does not
            decide which problem deserves attention, whether the data describes the work accurately, what
            actually causes a gap, or whether people will adopt a change and keep it. Those questions are where
            improvement succeeds or fails, and they are the questions Lean Six Sigma exists to answer.
          </p>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {WHY_NOW.map(({ title, body, source }) => (
              <li key={title} className="border border-(--rule) border-t-2 border-t-gold bg-white p-7">
                <h3 className={`mb-3 ${CARD_TITLE}`}>{title}</h3>
                <p className="text-base leading-relaxed text-(--fg-muted)">{body}</p>
                <p className={`mt-4 ${SOURCE_SM}`}>{source}</p>
              </li>
            ))}
          </ul>
        </ContentContainer>
      </Section>

      {/* 4. DMAIC */}
      <Section variant="white" aria-labelledby="dmaic-heading">
        <ContentContainer>
          <Eyebrow className="mb-5">DMAIC</Eyebrow>
          <Rule variant="gold" className="mb-7" />
          <Headline id="dmaic-heading" level={2} size="xl">
            Five Questions Behind Every Engagement
          </Headline>
          <p className="mt-6 max-w-3xl text-lead text-(--fg-muted)">
            AI changes the work inside each phase. It does not remove the question each phase exists to answer.
            At the end of every phase, a sponsor decides whether the evidence is strong enough to move on.
          </p>
          <div
            aria-hidden="true"
            className={`mt-12 hidden gap-8 pb-3 text-(--fg-muted) min-[900px]:grid min-[900px]:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_minmax(0,3.5fr)] ${SMALL_LABEL}`}
          >
            <span>Phase</span>
            <span>Before we move on</span>
            <span>Where AI helps</span>
          </div>
          <ol className="mt-12 border-b border-(--rule) min-[900px]:mt-0">
            {DMAIC.map(({ label, question, gate, source, ai }) => (
              <li
                key={label}
                className="grid gap-x-8 gap-y-3 border-t border-(--rule) py-7 min-[900px]:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_minmax(0,3.5fr)]"
              >
                <div>
                  <p className="font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.18em] text-(--accent)">
                    {label}
                  </p>
                  <p className="mt-1.5 font-serif text-[clamp(1.25rem,1.1rem+0.6vw,1.5rem)] font-medium leading-tight text-(--fg)">
                    {question}
                  </p>
                </div>
                <div>
                  <p className={`mb-1.5 text-(--fg-muted) min-[900px]:sr-only ${SMALL_LABEL}`}>Before we move on</p>
                  <p className="text-base leading-relaxed text-(--fg)">{gate}</p>
                  {source && <p className={`mt-1.5 ${SOURCE_SM}`}>{source}</p>}
                </div>
                <div>
                  <p className={`mb-1.5 text-(--fg-muted) min-[900px]:sr-only ${SMALL_LABEL}`}>Where AI helps</p>
                  <p className="text-base leading-relaxed text-(--fg-muted)">{ai}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[0.9375rem] leading-relaxed text-(--fg-muted)">
            A gate can reopen whenever new evidence changes the problem or the explanation. Walking the process
            with the people who do the work runs from Define through Control.
          </p>
        </ContentContainer>
      </Section>

      {/* 5. PEOPLE AND AI */}
      <Section variant="navy" aria-labelledby="people-ai-heading">
        <ContentContainer>
          <Eyebrow className="mb-5">People and AI</Eyebrow>
          <Rule variant="gold" className="mb-7" />
          <Headline id="people-ai-heading" level={2} size="xl">
            AI Prepares the Ground. People Make the Call.
          </Headline>
          <p className="mt-6 max-w-3xl text-lead text-(--fg-muted)">
            We divide the work using Dr. Ken Feldman&apos;s Three-Layer Model. AI leads the data layer, people
            own the judgment layer, and the analysis between them is a genuine collaboration.
          </p>
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <ul aria-label="The Three-Layer Model" className="grid gap-2">
                {LAYERS.map(({ name, owner, body }, i) => (
                  <li
                    key={name}
                    className={`grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 border px-6 py-5 ${
                      i === 0 ? 'border-gold bg-gold/10' : 'border-(--rule) bg-white/[0.03]'
                    }`}
                  >
                    <span className="font-serif text-2xl font-medium text-white">{name}</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">{owner}</span>
                    <p className="col-span-full text-base leading-relaxed text-(--fg-muted)">{body}</p>
                  </li>
                ))}
              </ul>
              <p className={`mt-3.5 ${SOURCE}`}>The Three-Layer Model, Feldman, Ch.{NBSP}4</p>
            </div>
            <ul className="grid content-start gap-7 lg:col-span-6">
              <li className="border-t border-(--rule) pt-5">
                <h3 className={`mb-2 ${CARD_TITLE}`}>AI works before the meeting. People work in it.</h3>
                <p className="text-base leading-relaxed text-(--fg-muted)">
                  AI prepares the analytical ground. Interpretation, debate, decision, and commitment happen in the
                  room.
                </p>
                <p className={`mt-2 ${SOURCE_SM}`}>Adapted from Feldman, Ch.{NBSP}9</p>
              </li>
              <li className="border-t border-(--rule) pt-5">
                <h3 className={`mb-2 ${CARD_TITLE}`}>We measure time to resolution, not time to detection.</h3>
                <p className="text-base leading-relaxed text-(--fg-muted)">
                  Acting fast on an unverified cause makes the path to a real fix longer.
                </p>
                <p className={`mt-2 ${SOURCE_SM}`}>Adapted from Feldman, Ch.{NBSP}5</p>
              </li>
              <li className="border-t border-(--rule) pt-5">
                <h3 className={`mb-2 ${CARD_TITLE}`}>Autonomy matches consequence.</h3>
                <p className="text-base leading-relaxed text-(--fg-muted)">
                  The more consequential an AI action, the stronger the evidence, the clearer the authority, and the
                  more explicit the human accountability it requires. When AI moves from informing to acting,{' '}
                  <Link href="/semantic-to-action" className={TEXT_LINK}>
                    Semantic-to-Action™
                  </Link>{' '}
                  governs the design.
                </p>
              </li>
            </ul>
          </div>
          <div className="mt-14 border border-(--rule) p-6 md:p-9">
            <h3 className="mb-3 font-serif text-title font-medium tracking-tight text-(--fg)">
              Organizing judgment at scale
            </h3>
            <p className="leading-relaxed text-(--fg-muted)">
              As AI absorbs more of the analysis, good human judgment becomes the scarce resource. Dr. Feldman
              calls this the new scarcity: judgment at scale (Ch.{NBSP}11). We organize it so it can keep pace:
            </p>
            <ul className="mt-4 grid list-disc gap-1.5 pl-[1.15rem] leading-relaxed text-(--fg-muted) md:grid-cols-2 md:gap-x-10">
              {JUDGMENT_AT_SCALE.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </ContentContainer>
      </Section>

      {/* 6. OPERATIONAL REALITY */}
      <Section variant="paper" aria-labelledby="walk-heading">
        <ContentContainer>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Eyebrow className="mb-5">Operational Reality</Eyebrow>
              <Rule variant="gold" className="mb-7" />
              <Headline id="walk-heading" level={2} size="xl">
                The Data Shows Where to Look. The Walk Shows What Is There.
              </Headline>
              <p className="mt-6 text-lead text-(--fg-muted)">
                Process mining shows the process as systems record it. It misses the handoffs, waiting,
                workarounds, and judgment calls that never reach a transaction log. Our practitioners walk the
                process with the people who do the work, following Dr. Feldman&apos;s Process Walk Protocol.
              </p>
              <div className="mt-10 border border-(--rule) border-l-2 border-l-gold bg-white p-7">
                <h3 className={`mb-2.5 ${CARD_TITLE}`}>Workarounds are evidence.</h3>
                <p className="text-base leading-relaxed text-(--fg-muted)">
                  Some are waste. Others are improvements the formal process never adopted. We record each one the
                  same way, so the team can tell which is which.
                </p>
                <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 min-[600px]:grid-cols-4">
                  {WORKAROUND_RECORD.map(({ term, detail }) => (
                    <div key={term}>
                      <dt className={`text-(--accent) ${SMALL_LABEL}`}>{term}</dt>
                      <dd className="mt-1 text-[0.9375rem] text-(--fg)">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <div className="lg:col-span-6 lg:self-center">
              <ol aria-label="Process Walk Protocol" className="border-b border-(--rule)">
                {WALK_STEPS.map((step, i) => (
                  <li
                    key={step}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-t border-(--rule) py-4 text-[1.0625rem] leading-relaxed text-(--fg)"
                  >
                    <span aria-hidden="true" className="font-serif text-2xl leading-[1.1] text-(--accent)">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className={`mt-3.5 ${SOURCE}`}>
                The Process Walk Protocol and the workaround record, Feldman, Ch.{NBSP}7
              </p>
            </div>
          </div>
        </ContentContainer>
      </Section>

      {/* 7. SUSTAINMENT */}
      <Section variant="white" aria-labelledby="sustainment-heading">
        <ContentContainer>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Eyebrow className="mb-5">Sustainment</Eyebrow>
              <Rule variant="gold" className="mb-7" />
              <Headline id="sustainment-heading" level={2} size="xl">
                Monitoring Detects. People Respond.
              </Headline>
              <p className="mt-6 text-lead text-(--fg-muted)">
                Improvements fade when detection is automated but response is not. Software can raise the alert.
                Acknowledging it, investigating, acting, and confirming the fix take people with clear ownership.
                We design that response before anyone relies on the dashboard.
              </p>
              <ol aria-label="Alert-Response Chain" className="mt-6 flex flex-wrap gap-x-2 gap-y-1.5">
                {ALERT_CHAIN.map((step, i) => (
                  <li
                    key={step}
                    className={`rounded-sm border px-3 py-1.5 text-[0.9375rem] text-(--fg) ${
                      i === 0 ? 'border-(--rule) bg-paper' : 'border-gold'
                    }`}
                  >
                    {step}
                  </li>
                ))}
              </ol>
              <p className={`mt-3 ${SOURCE}`}>
                The Alert-Response Chain: only the first step is automated. Feldman, Ch.{NBSP}8
              </p>
            </div>
            <PullQuote className="lg:col-span-5 lg:self-end" cite={<FeldmanCite where={`Ch.${NBSP}8`} />}>
              &quot;The gap to Level{NBSP}3 is organizational, not technical.&quot;
            </PullQuote>
          </div>
          <ol
            aria-label="Sustainability Maturity Model"
            className="mt-12 grid gap-2 min-[700px]:grid-cols-4 min-[700px]:items-end"
          >
            {MATURITY.map(({ level, name, body, tag, cls, num }) => (
              <li key={level} className={`flex flex-col border px-4 pb-5 pt-4 ${cls}`}>
                <span className={`font-serif text-[2rem] leading-none ${num}`}>{level}</span>
                <span className="mb-1.5 mt-2 block font-serif text-[1.375rem] font-medium text-(--fg)">{name}</span>
                <p className="text-[0.9375rem] leading-relaxed text-(--fg-muted)">{body}</p>
                {tag && <span className={`mt-auto pt-3 text-gold-ink ${SMALL_LABEL}`}>{tag}</span>}
              </li>
            ))}
          </ol>
          <p className={`mt-3.5 ${SOURCE}`}>
            The Sustainability Maturity Model, Feldman, Ch.{NBSP}8. Every control plan we hand over names a person,
            not a role, as its owner.
          </p>
        </ContentContainer>
      </Section>

      {/* 8. THE HUMAN CONDITIONS */}
      <Section variant="paper" aria-labelledby="human-conditions-heading">
        <ContentContainer>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Eyebrow className="mb-5">The Human Conditions</Eyebrow>
              <Rule variant="gold" className="mb-7" />
              <Headline id="human-conditions-heading" level={2} size="xl">
                The Method Is Rarely What Fails
              </Headline>
            </div>
            <p className="text-lead text-(--fg-muted) lg:col-span-6 lg:self-end">
              Improvement seldom fails because of the wrong tools. It fails when people cannot challenge a
              conclusion, when leaders reward good news over accurate news, or when improvement time disappears
              under operational pressure. AI raises the stakes, because a confident, data-backed output makes
              dissent harder. We assess these conditions at the start of every engagement and build them
              throughout.
            </p>
          </div>
          <ul className="mt-12 grid gap-px border border-(--rule) bg-(--rule) sm:grid-cols-2 lg:grid-cols-3">
            {HUMAN_CONDITIONS.map(({ title, body }) => (
              <li key={title} className="bg-paper px-6 pb-7 pt-6">
                <h3 className="mb-2 font-serif text-[1.3125rem] font-medium leading-tight tracking-tight text-(--fg)">
                  {title}
                </h3>
                <p className="text-[0.9875rem] leading-relaxed text-(--fg-muted)">{body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 font-serif text-[clamp(1.25rem,1.1rem+0.6vw,1.5rem)] leading-[1.3] text-(--fg)">
            Agreement without challenge is a warning sign, not a success signal.
          </p>
          <p className={`mt-3 ${SOURCE}`}>
            Informed by Feldman, Ch.{NBSP}2, 9, and 10, and by Amy Edmondson&apos;s research on psychological
            safety.
          </p>
        </ContentContainer>
      </Section>

      {/* 9. WHERE AI FITS */}
      <Section variant="navy" aria-labelledby="ai-fits-heading">
        <ContentContainer className="text-center">
          <Rule variant="gold" className="mx-auto mb-6" />
          <Headline id="ai-fits-heading" level={2} size="xl" className="mb-6">
            Where AI Fits
          </Headline>
          <p className="mx-auto max-w-3xl text-lead text-(--fg-muted)">
            We don&apos;t require process redesign before implementing AI.<br className="hidden md:inline" /> We
            bring the expertise to recognize when it matters.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-lead text-(--fg-muted)">
            When AI moves from recommending to acting,<br className="hidden md:inline" />{' '}
            <Link href="/semantic-to-action" className={TEXT_LINK}>
              Semantic-to-Action™
            </Link>{' '}
            provides the architecture.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/contact?topic=ai-assessment" variant="primary">
              Start with an AI Opportunity &amp; Value Assessment <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button href="/capabilities#ai-assessment" variant="secondary">
              What the assessment covers
            </Button>
          </div>
        </ContentContainer>
      </Section>

      {/* 10. LEADERSHIP EXPERIENCE */}
      <Section variant="white" aria-labelledby="experience-heading">
        <ContentContainer>
          <Eyebrow className="mb-5">Leadership Experience</Eyebrow>
          <Rule variant="gold" className="mb-10" />
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <figure className="border border-(--rule) border-t-2 border-t-gold bg-white p-7 md:p-8 lg:col-span-5 lg:self-start">
              <div
                aria-hidden="true"
                className="flex flex-col items-start gap-4"
              >
                <span className="whitespace-nowrap font-serif text-headline font-medium leading-none text-(--fg-muted)">
                  150+ days
                </span>
                <ArrowRight size={28} className="shrink-0 rotate-90 text-(--accent)" />
                <span className="whitespace-nowrap font-serif text-headline font-medium leading-none text-(--accent)">
                  Under 70 days
                </span>
              </div>
              <p className="sr-only">Change-order cycle time went from 150+ days to under 70 days.</p>
              <figcaption className="mt-5 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-(--fg-muted)">
                Change-order cycle time
              </figcaption>
            </figure>
            <div className="space-y-6 lg:col-span-7">
              <Headline id="experience-heading" level={2} size="xl">
                Redesigning a Logistics Change-Order Process
              </Headline>
              <p className="text-lead text-(--fg-muted)">
                Andres Slack, xlSigma&apos;s President, redesigned the change-order process for a large
                logistics program, cutting cycle time from more than 150 days to under 70 days. He paired
                Lean Six Sigma process redesign with tracking tools built in Excel, SharePoint, and SQL.
              </p>
              <p className="text-sm leading-relaxed text-(--fg-muted)">
                Leadership experience, delivered with Calibre Systems Inc. Not an xlSigma LLC engagement.
              </p>
              <p>
                <Link href="/government-contracting#past-performance" className={`inline-flex items-center gap-2 ${TEXT_LINK}`}>
                  More leadership experience <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </p>
            </div>
          </div>
        </ContentContainer>
      </Section>

      {/* 11. OUR FOUNDATION */}
      <Section variant="paper" aria-labelledby="foundation-heading">
        <ContentContainer>
          <Eyebrow className="mb-5">Our Foundation</Eyebrow>
          <Rule variant="gold" className="mb-7" />
          <Headline id="foundation-heading" level={2} size="xl" className="max-w-[52rem]">
            Grounded in Established Practice and the Work of Dr. Ken Feldman
          </Headline>

          <aside
            aria-label="A note from our President"
            className="mt-12 max-w-[56rem] border border-(--rule) border-l-[3px] border-l-gold bg-white p-6 md:p-10"
          >
            <Eyebrow className="mb-4">A Note from Our President</Eyebrow>
            <div className="space-y-4 font-serif text-[clamp(1.125rem,1.02rem+0.45vw,1.3125rem)] leading-[1.55] text-(--fg)">
              <p>
                I trained under Dr. Ken Feldman. I joined Accenture&apos;s highly selective Lean Six Sigma practice
                in 2008, shortly after Accenture acquired George Group, the firm whose founder wrote the book that
                brought Lean and Six Sigma together. Every new consultant went through an intensive five-week
                program that Ken led, so that every client engagement was delivered the same disciplined way. I
                later earned my Master Black Belt and was certified by Ken.
              </p>
              <p>When Ken turned his attention to AI, his book became the natural foundation for how xlSigma works.</p>
            </div>
            <p className="mt-6 text-[0.9375rem] text-(--fg-muted)">
              <span className="block text-base font-semibold text-(--fg)">Andres Slack</span>
              President, xlSigma LLC
            </p>
          </aside>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <figure className="grid content-start justify-items-start gap-5 lg:col-span-4">
              <a
                href={FELDMAN_BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full max-w-[min(300px,70vw)] shadow-[0_18px_40px_-18px_rgba(11,31,58,0.55),0_2px_6px_rgba(11,31,58,0.18)]"
              >
                <Image
                  src="/books/smarter-systems-same-old-problems-cover.jpg"
                  alt="Front cover of Smarter Systems, Same Old Problems by Ken Feldman, Ph.D."
                  width={600}
                  height={858}
                  sizes="(min-width: 1024px) 300px, 70vw"
                  className="block h-auto w-full"
                />
                {NEW_TAB}
              </a>
              <figcaption className="text-[0.9375rem] text-(--fg-muted)">
                <span className="block font-serif text-xl font-medium leading-tight text-(--fg)">{BOOK_TITLE}</span>
                <i className="mb-1.5 mt-1 block">{BOOK_SUBTITLE}</i>
                Ken Feldman, Ph.D. | 2026
              </figcaption>
              <Button href={FELDMAN_BOOK_URL} variant="primary" newTab>
                Get the book <ArrowRight size={16} aria-hidden="true" />
                {NEW_TAB}
              </Button>
            </figure>

            <div className="grid content-start gap-6 lg:col-span-8">
              <p className="text-lead text-(--fg)">
                Dr. Ken Feldman is a Lean Six Sigma Master Black Belt with more than 45 years of experience in
                process improvement, training, and coaching across healthcare, banking, manufacturing, and the
                public sector, including senior roles at GE Capital, Bank of America, Accenture, and Dr Pepper
                Snapple Group. He holds a Ph.D. in industrial engineering and psychology from the University of
                Miami.
              </p>
              <figure className="border-l-2 border-gold pl-5 md:pl-7">
                <blockquote>
                  <p className="font-serif text-[clamp(1.2rem,1.05rem+0.55vw,1.45rem)] leading-[1.45] text-pretty text-(--fg)">
                    &quot;Continuous improvement of processes has always been and will always be critical for
                    organizations to survive. AI, properly used and integrated with the PEOPLE in an organization,
                    will be the mechanism for achieving long term success and operational excellence.&quot;
                  </p>
                </blockquote>
                <figcaption className="mt-3 text-[0.9375rem] text-(--fg-muted)">Dr. Ken Feldman</figcaption>
              </figure>
              <p className="leading-relaxed text-(--fg-muted)">
                The named models on this page come from Dr. Feldman&apos;s book and are used with his permission:
                the Three-Layer Model, the Speed Trap, the Process Walk Protocol and workaround record, the
                Alert-Response Chain, the Sustainability Maturity Model, and judgment at scale. DMAIC, measurement
                system analysis, and psychological safety research are established practice. How we combine them,
                our decision-gate evidence standard, and the integration with Semantic-to-Action™ are
                xlSigma&apos;s own.
              </p>
              <div>
                <Eyebrow className="mb-1">Further Reading by Dr. Feldman</Eyebrow>
                <ul className="mt-3 grid gap-2">
                  {FURTHER_READING.map(({ title, href }) => (
                    <li key={href}>
                      <a href={href} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                        {title}
                        {NEW_TAB}
                      </a>{' '}
                      <span className="text-sm text-(--fg-muted)">iSixSigma</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ContentContainer>
      </Section>

      {/* 12. CLOSING CTA */}
      <Section variant="navy" aria-labelledby="lss-cta">
        <ContentContainer>
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Rule variant="gold" className="mb-6" />
              <Headline id="lss-cta" level={2} size="xl">
                Let&apos;s examine the system behind your operational challenge.
              </Headline>
            </div>
            <div className="lg:col-span-5 lg:justify-self-end">
              <Button href="/contact" variant="primary">
                Contact Us <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </ContentContainer>
      </Section>
    </>
  );
}
