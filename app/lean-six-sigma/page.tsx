import type { Metadata } from 'next';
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

/* ---------- Content (approved verbatim, 2026-12-07) ---------- */

const DMAIC = [
  { label: 'Define', question: 'What outcome matters?' },
  { label: 'Measure', question: 'What evidence can we trust?' },
  { label: 'Analyze', question: 'What causes the gap?' },
  { label: 'Improve', question: 'What change works in practice?' },
  { label: 'Control', question: 'Who sustains the result and responds to drift?' },
];

const FELDMAN_BOOK_URL = 'https://www.amazon.com/SMARTER-SYSTEMS-SAME-OLD-PROBLEMS/dp/B0GZ9GTGZ2';

const TEXT_LINK =
  'font-semibold text-(--fg) underline decoration-(--accent) underline-offset-4 hover:decoration-2';

/* ---------- Page ---------- */

export default function LeanSixSigmaPage() {
  return (
    <>
      {/* 1. HERO */}
      <MedallionHero>
        <Headline level={1} size="display" className="mx-auto mb-8 max-w-4xl">
          Lean Six Sigma for the AI Era
        </Headline>
        <p className="mx-auto max-w-2xl text-lead text-(--fg-muted)">
          AI accelerates analysis. xlSigma turns it into verified improvement and sustained performance.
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

      {/* 3. DMAIC */}
      <Section variant="paper" aria-labelledby="dmaic-heading">
        <ContentContainer>
          <div className="mb-12 lg:mb-16">
            <Eyebrow className="mb-5">DMAIC</Eyebrow>
            <Rule variant="gold" className="mb-6" />
            <Headline id="dmaic-heading" level={2} size="xl">
              Five Questions Behind Every Engagement
            </Headline>
          </div>
          <ol className="border-b border-(--rule)">
            {DMAIC.map(({ label, question }) => (
              <li
                key={label}
                className="grid gap-x-8 gap-y-2 border-t border-(--rule) py-6 md:grid-cols-12 md:items-baseline md:py-8"
              >
                <span className="font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.18em] text-(--accent) md:col-span-3">
                  {label}
                </span>
                <span className="font-serif text-title font-medium leading-snug text-(--fg) md:col-span-9">
                  {question}
                </span>
              </li>
            ))}
          </ol>
        </ContentContainer>
      </Section>

      {/* 4. WHERE AI FITS */}
      <Section variant="navy" aria-labelledby="ai-fits-heading">
        <ContentContainer className="text-center">
          <Rule variant="gold" className="mx-auto mb-6" />
          <Headline id="ai-fits-heading" level={2} size="xl" className="mb-6">
            Where AI Fits
          </Headline>
          <p className="mx-auto max-w-2xl text-lead text-(--fg-muted)">
            We don&apos;t require process redesign before implementing AI. We bring the expertise to
            recognize when it matters.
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

      {/* 6. SOURCE ACKNOWLEDGMENT */}
      <Section variant="paper" padded={false} className="py-10 md:py-12">
        <ContentContainer>
          <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-(--fg-muted)">
            Our approach is informed by Dr. Ken Feldman&apos;s{' '}
            <a href={FELDMAN_BOOK_URL} target="_blank" rel="noopener noreferrer" className={`italic ${TEXT_LINK}`}>
              Smarter Systems, Same Old Problems: What AI Can&apos;t Do - But What You Can
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            , alongside established Lean Six Sigma practice.
          </p>
        </ContentContainer>
      </Section>

      {/* 7. CLOSING CTA */}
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
