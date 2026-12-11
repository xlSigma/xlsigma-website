import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Section from '../../components/ui/Section';
import ContentContainer from '../../components/ui/ContentContainer';
import MedallionHero from '../../components/ui/MedallionHero';
import Eyebrow from '../../components/ui/Eyebrow';
import Headline from '../../components/ui/Headline';
import Rule from '../../components/ui/Rule';
import Button from '../../components/ui/Button';
import { pageMetadata } from '../../lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'AI-Enabled Operations for Industrial Manufacturers | xlSigma',
  description:
    'xlSigma helps industrial and discrete manufacturers turn AI, automation, and Lean Six Sigma into measured, sustained operational results.',
  path: '/commercial/manufacturing',
});

/* ---------- Content (approved verbatim: 2026-12-10) ---------- */

const FOCUS_AREAS = [
  { title: 'Industrial Automation & Controls', sub: 'Controls, instrumentation, and automation equipment' },
  { title: 'HVAC, Refrigeration & Building Technology', sub: 'Climate, refrigeration, and building systems' },
  { title: 'Data Center Power & Cooling', sub: 'Critical power and thermal management' },
  { title: 'Aerospace & Defense Manufacturing', sub: 'Mission-critical production for defense programs' },
];

const PROBLEMS = [
  'Quality and defect reduction, from incoming material to final test',
  'Throughput and capacity without adding headcount or floor space',
  'Supply chain and materials exceptions that stall production',
  'Engineering change and new product introduction cycle times',
  'Field service and project execution performance',
  'Back-office integration after acquisitions',
  'Capturing the know-how of experienced operators and engineers before it walks out the door',
];

/* ---------- Shared styles ---------- */

const TEXT_LINK =
  'font-semibold text-(--fg) underline decoration-(--accent) underline-offset-4 hover:decoration-2';

/* ---------- Page ---------- */

export default function ManufacturingPage() {
  return (
    <>
      {/* HERO */}
      <MedallionHero>
        <Headline level={1} size="display" className="mx-auto mb-8 max-w-4xl">
          AI-Enabled Operations for Industrial Manufacturers
        </Headline>
        <p className="mx-auto max-w-3xl text-lead text-(--fg-muted)">
          We help manufacturers turn AI and automation into measured, sustained gains on the plant floor and in
          the operations behind it. Our work is grounded in Lean Six Sigma and led by a Master Black Belt with
          multi-plant quality leadership experience.
        </p>
      </MedallionHero>

      {/* 1. THE CHALLENGE */}
      <Section variant="paper" aria-labelledby="challenge-heading">
        <ContentContainer>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Eyebrow className="mb-5">The Challenge</Eyebrow>
              <Rule variant="gold" className="mb-7" />
              <Headline id="challenge-heading" level={2} size="xl">
                AI pilots are easy to start. Results are hard to keep.
              </Headline>
            </div>
            <p className="text-lead text-(--fg-muted) lg:col-span-7 lg:self-end">
              Manufacturers are not short on AI pilots. What they lack is the discipline that turns a pilot into
              a lasting result: a clear baseline, a measured gain, and a control plan that holds after the
              project team moves on. Lean Six Sigma calls this the Control phase, and it is the step AI programs
              most often skip. It is where we start.
            </p>
          </div>
        </ContentContainer>
      </Section>

      {/* 2. WHERE WE FOCUS */}
      <Section variant="white" aria-labelledby="focus-heading">
        <ContentContainer>
          <div className="mb-12 lg:mb-16">
            <Eyebrow className="mb-5">Where We Focus</Eyebrow>
            <Rule variant="gold" className="mb-6" />
            <Headline id="focus-heading" level={2} size="xl">
              Industrial Technology and Discrete Manufacturing
            </Headline>
          </div>
          <ul className="grid gap-x-10 gap-y-8 md:grid-cols-2 xl:grid-cols-4">
            {FOCUS_AREAS.map(({ title, sub }) => (
              <li key={title} className="border-t border-gold pt-6">
                <h3 className="font-serif text-title font-medium text-(--fg)">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-(--fg-muted)">{sub}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-base leading-relaxed text-(--fg-muted)">
            Supporting a federal depot, arsenal, or prime contract?{' '}
            <Link href="/government-contracting" className={TEXT_LINK}>
              See Government Contracting
            </Link>
          </p>
        </ContentContainer>
      </Section>

      {/* 3. WHAT WE IMPROVE */}
      <Section variant="paper" aria-labelledby="improve-heading">
        <ContentContainer>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Eyebrow className="mb-5">What We Improve</Eyebrow>
              <Rule variant="gold" className="mb-6" />
              <Headline id="improve-heading" level={2} size="xl">
                Operational Problems Worth Solving
              </Headline>
            </div>
            <ul className="border-b border-(--rule) lg:col-span-7">
              {PROBLEMS.map((item) => (
                <li key={item} className="border-t border-(--rule) py-5 text-base leading-relaxed text-(--fg) md:py-6">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </ContentContainer>
      </Section>

      {/* 4. HOW WE ENGAGE */}
      <Section variant="navy" aria-labelledby="engage-heading">
        <ContentContainer className="text-center">
          <Eyebrow className="mb-5">How We Engage</Eyebrow>
          <Rule variant="gold" className="mx-auto mb-6" />
          <Headline id="engage-heading" level={2} size="xl" className="mb-6">
            Start with one workflow
          </Headline>
          <p className="mx-auto max-w-3xl text-lead text-(--fg-muted)">
            Most engagements begin with an AI Opportunity &amp; Value Assessment, scoped to one workflow and one
            operations leader. We look at how the work flows today, where time, cost, and quality are lost, and
            which steps are ready to automate now and which need redesign first. You leave with a prioritized,
            sequenced plan tied to measurable results.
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

      {/* 5. LEADERSHIP EXPERIENCE */}
      <Section variant="white" aria-labelledby="experience-heading">
        <ContentContainer>
          <Eyebrow className="mb-5">Leadership Experience</Eyebrow>
          <Rule variant="gold" className="mb-10" />
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <figure className="border border-(--rule) border-t-2 border-t-gold bg-white p-7 md:p-8 lg:col-span-5 lg:self-start">
              <div aria-hidden="true" className="flex flex-col items-start gap-4">
                <span className="whitespace-nowrap font-serif text-headline font-medium leading-none text-(--accent)">
                  10 plants
                </span>
                <span className="whitespace-nowrap font-serif text-headline font-medium leading-none text-(--accent)">
                  4 countries
                </span>
              </div>
              <p className="sr-only">Quality leadership across 10 plants in 4 countries.</p>
            </figure>
            <div className="space-y-6 lg:col-span-7">
              <Headline id="experience-heading" level={2} size="xl">
                Quality Leadership Across Two Manufacturing Divisions
              </Headline>
              <p className="text-lead text-(--fg-muted)">
                Andres Slack, xlSigma&apos;s President, led quality assurance for 10 manufacturing plants across
                two divisions of Emerson, Alco Controls and Liebert, with plants in the United States, Mexico,
                Germany, and the Czech Republic. Before that, at GE, he worked in technical marketing, as the link
                between manufacturing and sales. A Lean Six Sigma Master Black Belt, he has facilitated more than
                20 Kaizen events over his career.
              </p>
              <p className="text-sm leading-relaxed text-(--fg-muted)">
                Leadership experience. Not an xlSigma LLC engagement.
              </p>
              <p>
                <Link
                  href="/government-contracting#past-performance"
                  className={`inline-flex items-center gap-2 ${TEXT_LINK}`}
                >
                  More leadership experience <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </p>
            </div>
          </div>
        </ContentContainer>
      </Section>

      {/* 6. CLOSING CTA */}
      <Section variant="navy" aria-labelledby="manufacturing-cta">
        <ContentContainer>
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Rule variant="gold" className="mb-6" />
              <Headline id="manufacturing-cta" level={2} size="xl" className="mb-5">
                Let&apos;s start with the workflow behind your next operating target.
              </Headline>
              <p className="max-w-xl text-lead text-(--fg-muted)">
                Whether it is a quality problem, a throughput constraint, or an AI pilot that has not paid off,
                we will help you find where to start.
              </p>
            </div>
            <div className="lg:col-span-5 lg:justify-self-end">
              <Button href="/contact" variant="primary">
                Start the Conversation <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </ContentContainer>
      </Section>
    </>
  );
}
