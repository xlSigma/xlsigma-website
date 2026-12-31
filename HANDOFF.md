# xlSigma Website - Technical Handoff

Marketing website for xlSigma LLC (SDVOSB and Veteran-Owned Small Business).
Built with Next.js 16.2.4 App Router, TypeScript strict, Tailwind CSS v4.
Live at: https://xlsigma.com

Status: the editorial redesign is merged into `main` and live on xlsigma.com.

---

## Stack

| Layer      | Technology                                                          |
|------------|---------------------------------------------------------------------|
| Framework  | Next.js 16.2.4 (App Router, React 19)                               |
| Language   | TypeScript (strict)                                                 |
| Styling    | Tailwind CSS v4 with custom @theme tokens in app/globals.css        |
| Fonts      | Newsreader (serif display) and Hanken Grotesk (sans body), via next/font |
| Icons      | lucide-react                                                        |
| Forms      | Resend API (server-side, via /api/contact and /api/careers)         |
| File Store | Vercel Blob (resume uploads on careers form)                        |
| Deploy     | Vercel                                                              |
| DNS        | Vercel DNS (ns1.vercel-dns.com / ns2.vercel-dns.com)                |
| Email      | Microsoft 365 Exchange                                              |
| Domain     | Registered at DomainsPricedRight                                    |

This Next.js version has breaking changes from older releases. Before writing framework code,
read the relevant guide in `node_modules/next/dist/docs/`.

---

## Repository

GitHub org: xlSigma
Repo: https://github.com/xlSigma/xlsigma-website
Local path: C:\dev\xlsigma-website
Default branch: main
Vercel auto-deploys on push to main. Other branches get Vercel preview deployments automatically
(previews may sit behind Vercel Authentication, so sign in to Vercel to view them).

Branches:
- `main`: production.
- All other work uses short-lived branches that are deleted after merge.

---

## Local Development

    npm install
    npm run dev        # http://localhost:3000
    npm run lint       # ESLint
    npx tsc --noEmit   # type-check only
    npm run build      # full production build check

A Claude Code preview config lives in `.claude/launch.json` (port 3001). It is not tracked in git.

---

## Pages & Routes

| Route                    | File                                    | Description                                              |
|--------------------------|-----------------------------------------|----------------------------------------------------------|
| /                        | app/page.tsx                            | Homepage, banner hero, private sector audience           |
| /capabilities            | app/capabilities/page.tsx               | All 10 capabilities, hub diagram, Semantic-to-Action diagram |
| /lean-six-sigma          | app/lean-six-sigma/page.tsx             | Lean Six Sigma for the AI Era, sector-neutral, in the header Capabilities menu (added 2026-12-07, expanded 2026-12-09). Book cover: public/books/smarter-systems-same-old-problems-cover.jpg (600x858, from the OneDrive asset "Ken Feldman - Book Cover.avif", used with Dr. Feldman's written permission) |
| /semantic-to-action      | app/semantic-to-action/page.tsx         | Long-form Semantic-to-Action explainer (16 sections)     |
| /private-ai              | app/private-ai/page.tsx                 | Private AI offering page, sector-neutral (added 2026-11-04) |
| /commercial              | app/commercial/page.tsx                 | Commercial enterprises audience                          |
| /commercial/manufacturing | app/commercial/manufacturing/page.tsx  | Industrial and discrete manufacturing (commercial audience), linked from the Commercial Manufacturing card only, no header or footer link (added 2026-12-10) |
| /government-contracting  | app/government-contracting/page.tsx     | Federal primes audience, leaders' experience (#past-performance) |
| /careers                 | app/careers/page.tsx                    | Talent community page and application form               |
| /contact                 | app/contact/page.tsx                    | Contact form and details                                 |
| /sitemap.xml             | app/sitemap.ts                          | Generated from PUBLIC_PATHS in app/lib/site.ts           |
| /robots.txt              | app/robots.ts                           | Allow all, disallow /api/, points to the www sitemap     |
| /api/contact             | app/api/contact/route.ts                | Server route: sends email via Resend                     |
| /api/careers             | app/api/careers/route.ts                | Server route: uploads resume to Vercel Blob, sends email |

Unlisted static page (not a Next.js route):
- /case-studies/wealth-integration-assessment - served from `public/case-studies/wealth-integration-assessment.html` through a rewrite in `next.config.ts` (no `.html` in the link). A self-contained page with inline CSS and JS, Google Fonts (Bodoni Moda, IBM Plex Sans, IBM Plex Mono), and its own light/dark themes. It has no navbar or footer, a small "xlsigma.com" link back to `/`, `noindex, nofollow`, and is not in `PUBLIC_PATHS` or the sitemap. robots.txt does not mention it. `next.config.ts` sets no Content-Security-Policy, so the Google Fonts hosts need no allowlist. To edit it, change the HTML file directly; copy is frozen (see CONTENT-INVENTORY.md).

Unlisted static files (Capabilities Statements, added 2026-12-09):
- https://www.xlsigma.com/docs/xlsigma-capabilities-statement.pdf - Commercial Capabilities Statement (2 pages), `public/docs/xlsigma-capabilities-statement.pdf`
- https://www.xlsigma.com/docs/xlsigma-federal-capabilities-statement.pdf - Federal Capabilities Statement (1 page), `public/docs/xlsigma-federal-capabilities-statement.pdf`

They are public links for outreach tools (for example Reachium brand profile "Resources"). Not linked from the navbar, footer, or any page, and not in `PUBLIC_PATHS` or the sitemap; no rewrite is needed (Next serves `public/` as is). Keep these exact URLs: for a revision, replace the file in place under the same name, never add a dated name. The Word masters and exported PDFs live in the OneDrive xlCapabilities folder (`xlSigma_Commercial_Capabilities_Statement_YYMMDD` and `xlSigma_Federal_Capabilities_Statement_YYMMDD`); publish the PDF Andres exports and approves, never edit, re-tag, compress, or re-export it in the repo. First published from the 261209 exports.

Shared components (app/components/):
- NavBar.tsx                  - Sticky navy header (client component). From 768 px: the "xlSigma" wordmark at the left and the link row centered over the page body (a 1fr auto 1fr grid inside the same max-w-content container and padding as ContentContainer). Six top-level items: Home | Capabilities | Commercial | Government | Careers | Contact. "Capabilities" is a button that opens a four-link menu (Capabilities Overview, Lean Six Sigma for the AI Era, Semantic-to-Action™, Private AI) on click, tap, Enter, or Space, never on hover; Escape closes it and returns focus to the button, and a click outside, a route change, or tabbing past the last link also closes it. The trigger shows the active style on any of the four pages, and the current page carries aria-current and gold text. From 768 to 1023 px the links use 13 px text and tighter gaps. Below 768 px: the hamburger (aria-expanded, "Open menu" or "Close menu") opens a list with Capabilities as an expandable group, expanded when the current page is one of its four links. The footer keeps its own nine links
- Footer.tsx                  - Navy footer: brand, certifications, navigation, contact, NAICS
- ScrollToTop.tsx             - Forces scroll to the very top on every route change (skipped for #anchors)
- SemanticToActionDiagram.tsx - Six-stage architecture diagram (server component)

UI primitives (app/components/ui/):
- Section             - page band; variants white, paper, navy; sets the tone variables below
- ContentContainer    - max width and gutters
- Eyebrow, Headline, Rule, PullQuote, Tag
- Disclosure           - native details/summary drawer, collapsed by default, server component (no client JS)
- Button              - primary (gold) and secondary (outline); renders a link or a real button
- CapabilityRow       - numbered row with thin rules (CapabilityList wraps rows)
- MedallionHero       - navy hero panel with the centered medallion, used on interior pages
- form.tsx            - Field (label tied to input by id) and INPUT_CLASS

Shared helpers (app/lib/):
- site.ts              - SITE_URL, SITE_NAME, OG_IMAGE, PUBLIC_PATHS, and pageMetadata()

Layout: app/layout.tsx sets the fonts, wraps pages in NavBar, ScrollToTop, and Footer, and sets
`data-scroll-behavior="smooth"` on <html> so Next does not animate route changes.

---

## Source of Truth and Workflow

The TSX files are the source of truth for all copy and layout. The old PowerShell generator scripts
(`xlsigma-files.ps1`, `xlsigma-write-handoff.ps1`, `xlsigma-contact-checkboxes.ps1`) were removed from the
repo because running them would have overwritten the redesign; they remain in git history. This file is
edited directly.

Typical change:
1. git pull
2. Edit the TSX files
3. npm run lint and npm run build
4. Preview locally, then commit
5. Push (a push to a branch creates a Vercel preview; a merge to main deploys to production)

Copy is frozen in `CONTENT-INVENTORY.md`. It lists every page's text and a list of open flags.
Change visible copy only on purpose, and update the inventory when you do.

---

## Metadata and Share Image

- **Origin.** `SITE_URL` in `app/lib/site.ts` is https://www.xlsigma.com (xlsigma.com redirects to www). `app/layout.tsx` passes it as `metadataBase`, so canonical and og:url can be relative paths. `SITE_NAME` is "xlSigma".
- **Page metadata.** Every page's metadata must use the shared `pageMetadata({ title, description, path, ogTitle? })` helper in `app/lib/site.ts`. Do not hand-write `openGraph` or `twitter` objects: a page-level object replaces the layout's instead of merging, which silently drops siteName, the Twitter card, and the image. Edit a title or description in that page's `metadata` export (`layout.tsx` beside the page for /contact and /careers, which are client components).
- **New public page.** Add its path to `PUBLIC_PATHS` in `app/lib/site.ts`; `app/sitemap.ts` reads it. Update CONTENT-INVENTORY.md in the same commit.
- **Share image.** `public/og/xlsigma-banner-v3.jpg` (1200x630) is the canonical OG file (v3 since 2026-10-05; LinkedIn caches by URL, so a new image needs a new file name; the earlier `xlsigma-banner-v2.jpg` and `xlsigma-banner.jpg` were deleted); every page references it through `OG_IMAGE`. `app/opengraph-image.jpg` is a fallback copy that must stay byte-identical (SHA256 `1be38b4d6154a35f1a02c4426b31b07029cbea8917e4d892afbdc5899c42ad02`, checked 2026-10-05). To replace the image, swap both files together, keep 1200x630, and update the alt text in `OG_IMAGE` and in `app/opengraph-image.alt.txt`. Compare with `Get-FileHash public\og\xlsigma-banner-v3.jpg, app\opengraph-image.jpg`.
- **Why the image is named explicitly.** The file convention reaches only the root segment, and each page-level `openGraph` replaced it, so the other pages lost the image until `OG_IMAGE` was set in `openGraph.images` and `twitter.images`. There is no `twitter-image` file.
- **Structured data.** One Organization JSON-LD record, defined as `ORGANIZATION_JSON_LD` in `app/lib/site.ts` and rendered once from `app/layout.tsx`, so every route emits exactly one `application/ld+json` block. Serialized with `JSON.stringify` plus a `<` to `<` escape, per the Next 16 JSON-LD guide. Every field is a public claim and the set is frozen: change it only on approval and update CONTENT-INVENTORY.md in the same commit. `contactPoint` is intentionally omitted because info@xlsigma.com is not shown in site copy; it can be added if info@ appears on the Contact page. The logo URL is `public/medallion.png` (512x512).
- **Favicon and app icons.** Three files in `app/` using the Next file conventions: `favicon.ico` (16, 32, 48 px frames), `icon.png` (256x256 RGBA), and `apple-icon.png` (180x180, opaque, Medallion on navy #001C3F). Next adds the link tags automatically; there is no `icons` key in `app/layout.tsx` or `app/lib/site.ts`, and no manifest, theme-color, SVG, or per-route icons. Do not add another `favicon.ico`, `icon.*`, or `apple-icon.*` elsewhere in `app/`. Specs are in CONTENT-INVENTORY.md. Masters live in the OneDrive xlAssets folder, not in the repo.
- Out of scope so far: twitter:site handle.

---

## Design System (app/globals.css)

Colors (Tailwind @theme tokens, usable as bg-navy, text-gold, border-rule, and so on):

    navy #0B1F3A   navy-dark #07162A   navy-light #1B3A66
    paper #F4F2EA                      (warm off-white sections)
    gold #C9A24B   gold-bright #D9B965 (on navy, rules, buttons)
    gold-ink #8A6A1F                   (small text and numerals on white)
    gold-pale #FDF6E3
    ink #14202F    ink-muted #465163   (text on light sections)
    rule #D8D4C6   rule-navy #2B4162   input-line #7A8394
    banner-top #010D14  banner-bottom #010B11   (sampled from the home banner edges)

Tone variables: sections add a tone class (`tone-light`, `tone-paper`, `tone-navy`) that sets
`--fg`, `--fg-muted`, `--accent`, `--rule`, and button colors. Primitives read these variables, so
they work on any background. Paper uses a slightly darker accent (#826318) to keep 4.5:1 contrast.

Type: `--text-display`, `--text-headline`, `--text-title`, `--text-lead` (fluid sizes), `font-serif`
for headlines, `font-sans` for body. Spacing token `py-section`. Widths `max-w-content` and `max-w-prose`.

Rules of thumb:
- Gold on navy; gold-ink on white or paper for small text.
- Interior pages open with MedallionHero. Home uses the banner image (no medallion).
- Do not hardcode old burnt-yellow values (#B8820A, #D4A017).
- Do not name a color token `field`: Tailwind did not generate classes for it. The input border token is `input-line`.

---

## Home Banner

public/xlsigma-banner-2170x360.png (2170x360) is the canonical home banner since 2026-12-30, an
unaltered copy of "xlSigma banner 2170x360.png" in the SharePoint xlBranding\xlAssets\xlSigma folder.
It displays at up to 1128 px wide, so high-density screens get close to twice the pixels, and its edges
fade into the hero background (see `.banner-mask` and the banner tokens). It is served at quality 90,
which must stay in `images.qualities` in next.config.ts or Next.js falls back to 75. The artwork has no
SDVOSB line; the SDVOSB tag appears elsewhere on the page. It is small on phones.
The previous banner, public/xlsigma_banner_260717.jpg (1128x191), was deleted on 2026-12-30 with
Andres's approval. public/xlSigma Banner 1.png (1933x813) is an older alternative layout; the site
does not use it.

---

## Contact Form

File: app/contact/page.tsx (client component)
API route: app/api/contact/route.ts

Form fields:
- Full Name (required)
- Company (required)
- Email (required)
- Phone (optional)
- Message (required)

Submissions trigger an HTML email via Resend to CONTACT_NOTIFY_EMAIL. The server route requires
name, email, and message. The page also marks company required. Every user-supplied field placed in
the email HTML goes through `escapeHtml` (app/lib/escapeHtml.ts, shared with the Careers route), so
markup arrives as literal text. The name in the subject line goes through `singleLine`
(app/lib/singleLine.ts, also shared with the Careers route), which collapses CR, LF, and other control
characters to spaces, so it cannot add header lines.

Topic links (`/contact?topic=...`). Two keys are known. Each prefills the message (editable) and tags
the notification subject:

| Topic           | Linked from                                                         | Prefill                                                      | Subject prefix     |
|-----------------|---------------------------------------------------------------------|--------------------------------------------------------------|--------------------|
| `private-ai`    | /private-ai CTAs (added 2026-11-04)                                 | I'd like to discuss our private AI requirements.             | `Private AI \| `   |
| `ai-assessment` | Home two-path section, Capabilities #ai-assessment (added 2026-11-30) | We'd like to discuss an AI Opportunity & Value Assessment. | `AI Assessment \| ` |

The prefills live in `TOPICS` in app/contact/page.tsx and the prefixes in `TOPIC_SUBJECT_TAGS` in
app/api/contact/route.ts; add a new topic to both. Unknown values are ignored on the page and in the
route and never echoed. The form reads the parameter inside a Suspense boundary whose fallback is the
form without a prefill, so /contact still prerenders and is unchanged without the parameter.

Bot protection (added 2026-12-07, Session 18). Two checks run on every submission:

- Honeypot. The form has a "website" field inside an off-screen container (not display:none) with
  `aria-hidden="true"`; the input has `tabIndex={-1}` and `autoComplete="off"`, and its label is never
  visible. People never fill it in, so any value flags the submission as "honeypot".
- Vercel BotID, Basic level only (free; Deep Analysis stays off). `instrumentation-client.ts` at the
  repo root calls `initBotId` to protect `{ path: '/api/contact', method: 'POST' }`, and the route
  calls `checkBotId()`. Both sides pin `checkLevel: 'basic'`, which takes precedence over the Vercel
  dashboard setting; the two must match. `isBot` flags the submission as "botid". If `checkBotId()`
  throws, the submission is treated as not flagged (fail open). The `withBotId` wrapper in
  next.config is not used: Vercel's current docs say it routes BotID requests automatically and the
  wrapper is no longer needed. In `next dev`, `checkBotId()` always returns not a bot. A request sent
  without the BotID client (curl, or fetch from outside the site) is flagged in deployed builds. Any
  other path that calls `checkBotId()` must also be listed in `protect`, or every request is flagged.

What happens to a flagged submission (rule set by Andres on 2026-12-30, after the trial that ran from
2026-12-07 to 2026-12-21; results in CLAUDE.md, Session 32):

- Both flags ("honeypot" and "botid"): dropped. No email is sent and there is no copy to recover; the
  only trace is the log line "Submission dropped, flag reasons: honeypot, botid".
- One flag only: still emailed, because it may be a real person. The subject starts with
  "[Suspected bot] " (before any topic prefix, for example
  "[Suspected bot] AI Assessment | New Contact Form Submission | name") and the body gets a
  "Flag reason" row.
- No flags: emailed as usual.

The API returns the same 200 response in all three cases, so a bot learns nothing. The route logs only
the flag reasons for flagged submissions, never field contents.

---

## Careers / Join Us Form

File: app/careers/page.tsx (client component)
API route: app/api/careers/route.ts

Form fields (as shown on the page):
- Full Name (required)
- Email (required)
- Phone (required)
- LinkedIn (optional)
- Area of Expertise / Certifications (optional)
- Message / Cover Note (optional)
- Resume (required; PDF, DOC, or DOCX; max 5 MB; uploaded to Vercel Blob)

Submissions upload the resume to Vercel Blob (signed URL) and send an HTML notification email via
Resend to JOIN_US_NOTIFY_EMAIL. The notice subject is "New Talent Application | {name}", with the name
passed through `singleLine` (control characters collapsed to spaces); body fields go through
`escapeHtml`.

After the internal notice succeeds, the route sends the applicant a confirmation email (HTML and plain
text) from CAREERS_CONFIRM_FROM ("xlSigma Talent Community <talent@xlsigma.com>"), with replyTo
talent@xlsigma.com, so applicant replies reach the Talent distribution list. Subject: "We received your
application | xlSigma Talent Community". The greeting uses the first word of the Full Name, and the email is signed
"Andres Slack, President, xlSigma LLC" (sender display name stays "xlSigma Talent Community"). If the
confirmation fails (Resend error, or the address fails a single-address format check), the error is
logged and the request still returns success, because the application was already received.

Every form field placed in either email's HTML (name, email, phone, LinkedIn, expertise, message, resume
file name) goes through the `escapeHtml` helper in the route, so submitted markup renders as text.

---

## Environment Variables (Vercel)

| Variable              | Purpose                                              | Default fallback          |
|-----------------------|------------------------------------------------------|---------------------------|
| RESEND_API_KEY        | Resend API authentication                            | none (forms fail without) |
| RESEND_FROM_EMAIL     | Sender address for outbound emails                   | onboarding@resend.dev     |
| CONTACT_NOTIFY_EMAIL  | Inbox for contact form submissions                   | andresslack@xlsigma.com   |
| JOIN_US_NOTIFY_EMAIL  | Inbox for careers form submissions                   | talent@xlsigma.com        |
| CAREERS_CONFIRM_FROM  | Sender of the applicant confirmation email           | xlSigma Talent Community <talent@xlsigma.com> |
| BLOB_READ_WRITE_TOKEN | Vercel Blob token for resume file storage            | (Vercel provides this)    |

Note: xlsigma.com is verified in Resend (us-east-1, return path `send`) and RESEND_FROM_EMAIL is set to
noreply@xlsigma.com in Vercel (Production and Preview). If the variable is ever removed, the code falls
back to the onboarding@resend.dev sandbox sender, which can only deliver to the Resend account owner.

Resend DNS records live in Vercel DNS (added 2026-10-04): TXT `resend._domainkey` (DKIM), MX `send`
(priority 10), and TXT `send` (SPF). They sit on subdomains, so the Microsoft 365 root MX and SPF
records are untouched. Do not merge Resend into the root SPF record.

DMARC (added 2026-11-30, approved by Andres): TXT `_dmarc` in Vercel DNS with the value
`v=DMARC1; p=none; rua=mailto:dmarc@xlsigma.com`. Before it, Gmail labeled xlsigma.com mail DMARC
"FAIL" because no record existed, even though SPF and DKIM passed (Resend: selector `resend`, SPF on
`send`; Microsoft 365: selector1 and selector2). `p=none` is monitoring only and does not change
delivery. Aggregate reports go to dmarc@xlsigma.com, an alias on Andres's mailbox. Plan: after 2 to 4
weeks of clean reports (Resend and Microsoft 365 both aligned, no unknown senders), move the policy to
`p=quarantine`. That is a separate DNS change and needs Andres's approval.

JOIN_US_NOTIFY_EMAIL has not been changed (checked 2026-10-04); its value is hidden in Vercel and an
earlier note says andresslack@xlsigma.com. A Careers test submission on 2026-10-04 was delivered to
andresslack@xlsigma.com under that setting.

talent@xlsigma.com exists as a Microsoft 365 distribution list ("Talent", created 2026-07-31), not a
mailbox, so it does not appear in Outlook. Members are andresslack@xlsigma.com and
tjdmochowski@xlsigma.com (Tom Dmochowski, on the list on purpose). "Allow external senders to email this
group" is ON. Delivery to it from Resend has not been tested. If JOIN_US_NOTIFY_EMAIL is ever pointed at
it, keep that setting ON (Resend sends from Amazon's servers, which Exchange treats as external, and a
list that blocks outside senders would reject the notification while Resend still reports success),
then redeploy and run a Careers test.

---

## Email

Provider: Microsoft 365 Exchange
Primary user mailbox: andresslack@xlsigma.com
Shared mailbox (no license used): info@xlsigma.com
  - andresslack@xlsigma.com is a member and can access it in Outlook
  - In Outlook Web: click profile picture -> Open another mailbox -> info@xlsigma.com

---

## DNS (managed in Vercel DNS panel)

Vercel > All Projects > Domains > xlsigma.com > DNS Records

Website records (managed automatically by Vercel):
- xlsigma.com     -> Vercel infrastructure
- www.xlsigma.com -> Vercel infrastructure

Microsoft 365 records (added manually):

| Type  | Name                  | Value                                                              |
|-------|-----------------------|--------------------------------------------------------------------|
| MX    | @                     | xlSigma-com.mail.protection.outlook.com (priority 0)              |
| TXT   | @                     | v=spf1 include:spf.protection.outlook.com -all                    |
| CNAME | autodiscover          | autodiscover.outlook.com                                          |
| CNAME | selector1._domainkey  | selector1-xlSigma-com._domainkey.xlSigmacom.onmicrosoft.com       |
| CNAME | selector2._domainkey  | selector2-xlSigma-com._domainkey.xlSigmacom.onmicrosoft.com       |

Domain registrar: DomainsPricedRight
Nameservers: ns1.vercel-dns.com / ns2.vercel-dns.com
Note: DomainsPricedRight no longer manages DNS. All DNS is in Vercel.

---

## Company Information (used across pages)

Name: xlSigma LLC
Location: Tampa, FL
Mailing address: 4522 W Village Dr, Unit #1563, Tampa, FL 33624 (shown on /contact)
Phone: (813) 539-8229 (call or text)
Email: info@xlsigma.com
Certifications: SDVOSB, Veteran-Owned Small Business, FDOT-Certified Small Business, SAM.gov SDB self-certification (Government page only), Florida OSD Veteran CBE
Registration: SAM.gov (shown on the Government page only)
NAICS codes: 541511 | 541512 | 541611 | 541614 | 541618
Company history references: Accenture, GE, Emerson

Business rules for copy: do not reference MBE or minority-owned status, and do not use em dashes.

---

## Capabilities (10 total, shown on /capabilities)

 1. Lean Six Sigma / DMAIC / Continuous Improvement
 2. AI, Agents & Intelligent Automation
 3. Logistics & Supply Chain
 4. Enterprise Knowledge & Semantic Transformation
 5. Operating Model Design & Strategy Deployment
 6. Data Analytics, KPI Frameworks & Dashboards
 7. Power BI, Tableau, Power Platform, Excel/VBA
 8. End-User Computing (EUC) Application Development
 9. Federal Program & Performance Management Support
10. Agile Delivery, Change & Stakeholder Management

---

## Semantic-to-Action Architecture

The xlSigma Semantic-to-Action architecture (always written with the trademark symbol) is the
strategic positioning framework connecting all capabilities. It appears in four places:

1. Home (/): teaser section with prose, a six-stage row (hidden on mobile), the signature line,
   and a button to /semantic-to-action.
2. Capabilities (/capabilities): section id="semantic-to-action" (scroll-mt-20) with the
   explanatory copy, the SemanticToActionDiagram on a paper panel, the signature line, and
   "Domain by domain. Process by process. Outcome by outcome."
3. Commercial (/commercial): the signature line as a pull quote.
4. /semantic-to-action: the full explainer, whose hero also carries the signature line.

Signature line: "We don't start with the AI agent… We model the business the agent must understand."
It is deliberately not in the Home hero.

SemanticToActionDiagram (app/components/SemanticToActionDiagram.tsx): server component, six stages in
an ordered list (01 Enterprise Systems & Knowledge, 02 Enterprise Semantic Foundation [featured],
03 Process & Policy, 04 Role & Authority, 05 AI Agents & Intelligent Automation, 06 Business
Outcomes). Vertical by default, horizontal at 1280px and up. It expects a tone-light parent.

Context Services band (in the same component): an unnumbered band, never a seventh layer. At xl and
up it sits in a second grid row under cards 2 to 4 (six-column grid, column N = Layer N) with a
connector up to card 5. Below xl it is a full-width card before card 5, and cards 2 to 4 get a gold left
rule. It is an `li role="presentation"` holding a `role="group"` with the aria-label "Context Services
draw on layers 2 to 4 and deliver context to layer 5.", so the list still counts six items. The
component is used on /capabilities and /semantic-to-action only, not on Home.

Context Services on /semantic-to-action (added 2026-10-04, PR #16): the section after the
architecture (semantic, operational, and authority context; the authority-enforcement callout; six
unnumbered capabilities), two illustrative runtime examples (commercial and federal, side by side), the
Minimum Sufficient Semantics block, and a merged technology-neutrality section. Three Disclosure drawers
hold the deeper detail. Approved copy source: the OB1 note "2026-10-04 - myMETA: xlsigma.com | Context
Services Website Incorporation | APPROVED Copy Deck and Decisions". Home and the AI boundary cards were
deliberately left unchanged.

Canonical source: the methodology behind this diagram is defined in the controlled document xlS-MTH-002 v1.0 (stored in the xlSigma SharePoint Semantic-to-Action folder), with OB1 as the decision record; where the two differ in wording, the document governs (2026-10-07 Precedence note, OB1 ID: 6bacaf59-7604-4e80-9414-4e52d869870d). See the Semantic-to-Action™
canonical source bullet in CLAUDE.md for the note titles. V1 is amended by "2026-10-03 - myMETA: Semantic-to-Action | V1 Addendum A | Change Management and Adoption" (OB1 ID: 4f706a63-7e08-40d8-91f7-8a753eb61b00), "2026-10-04 - myMETA: Semantic-to-Action™ | V1 Addendum B | Context Services" (OB1 ID: 38877751-de44-40c1-b361-120e5ba28a31), "2026-10-07 - myMETA: Semantic-to-Action™ | V1 Addendum C | Context Services Placement in Methodology and Maturity" (OB1 ID: c503093b-b5e5-4ec0-ab33-5169388122b5), and "2026-10-30 - myMETA: Semantic-to-Action™ | V1 Addendum D | Principle of Minimum Sufficient Semantics Wording and Supporting Line" (OB1 ID: 7c7353f7-9b0f-4006-adda-d18e54560955); do not restate the methodology here. The six stages above are the marketing and
website chain. Stage 06 is named Business Outcomes here, while the formal Layer 6 name in the Reference
Architecture is Outcomes & Measurement. Neither is to be corrected to match the other.

---

## Known Quirks

- `ScrollToTop` exists because Next lands a new page at the top of its first element, which sits
  below the sticky header. It skips URLs with a #hash so anchor links still work.
- Tall-page screenshots taken through the preview tooling can crop or time out. Navigate again
  after resizing the viewport, or check pages structurally.
- "use client" components: NavBar, ScrollToTop, contact/page.tsx, careers/page.tsx. All others
  are server components.
- Open copy flags (if any) are listed in CONTENT-INVENTORY.md.

---

## Deployment

Push to main triggers an automatic Vercel production deployment. Push to any other branch triggers
a preview deployment (the URL is in the Vercel dashboard and in the bot comment on the pull request).

Required environment variables must be set in Vercel project settings
(Settings > Environment Variables) for both Production and Preview environments.

To deploy a normal change:
1. Pull main, then create a branch.
2. Commit the change, push the branch, and open a pull request against main. The push creates a Vercel preview.
3. Wait for `checks` and the Vercel preview on the pull request to pass. Merge only with Andres's explicit approval for that pull request at its reviewed head commit (CLAUDE.md Working Rule 3), as a squash merge. The merge deploys to production.
4. Delete the branch after the merge.
Do not commit or push directly to main.
