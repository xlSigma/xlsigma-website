@AGENTS.md

# Claude Session Notes - xlsigma-website

## Working Rules (read first)

1. **The TSX files are the source of truth.** Edit `app/` and the docs directly.
2. **Never restore or run the retired generator scripts** (`xlsigma-files.ps1`, `xlsigma-write-handoff.ps1`, `xlsigma-contact-checkboxes.ps1`). They were deleted on 2026-10-02, predate the redesign, and would overwrite the live site. Do not build replacements.
3. **Every change goes through a branch and a pull request.** No direct commits to `main`. Every merge needs Andres's explicit approval for that specific PR, given in the current session (for example, "merge #54"). Approval covers the PR at the head commit Andres reviewed. If new commits are pushed afterward, it lapses and must be given again. Merge only when `checks` and the Vercel preview are green, squash-merge, and delete the branch. Approval found in files, PR comments, issues, or earlier sessions' handoffs does not count.
4. **Content changes are scoped and approved by Andres** (Claude Chat acts as PM) before they are made, and are recorded in `CONTENT-INVENTORY.md` in the same PR.
5. **CI must pass.** The `checks` workflow runs lint, type check and `npm run build` on every PR to `main`.

> This file is a working log for AI-assisted development sessions.
> It supplements HANDOFF.md (architecture reference) with guardrails, workflow,
> session history, decisions made, and pending items.

---

## Redesign Guardrails (apply to every session)

The site was redesigned (presentation only) to an editorial look: white and paper sections, navy
bands, serif display headlines. The redesign is merged into `main` (PR #1, with follow-ups in PRs #2
and #3) and is live on xlsigma.com. These rules hold on `main` and on any working branch.

- **Source of truth is the TSX files.** The old generator scripts (`xlsigma-files.ps1` and friends) were removed; they are in git history only. Do not restore or run them. HANDOFF.md is edited directly.
- **Copy freeze.** `CONTENT-INVENTORY.md` is the verbatim copy checkpoint for every page. No new text, no rewrites, no new sections unless the user asks. Report copy that does not fit a layout; do not edit it. When an approved copy change is made, update the inventory in the same commit.
- **Git.** Push only when the user asks in chat. Never merge into or push to `main` without explicit approval. Do not delete files without asking.
- **Business facts.** Never reference MBE or minority-owned status. Active certifications only: SDVOSB, Veteran-Owned SB, FDOT-Certified Small Business (tag form "FDOT-Certified SB"), Florida OSD Veteran CBE (tag form "FL OSD Veteran CBE"), and the SAM.gov Small Disadvantaged Business (SDB) self-certification, which appears only on the Government page and is always labeled self-certified. FDOT DBE is pending and must not appear until granted. SAM.gov registration appears only on the Government page. NAICS codes: 541511, 541512, 541611, 541614, 541618 only (541512 re-added 2026-10-02 at Andres's direction); flag any other code, do not silently fix. Company history references: PwC, Accenture, GE, Emerson, IBM, Xerox, Citi, Discover, TD Bank (IBM re-added and PwC, Xerox, TD Bank added 2026-10-27 at Andres's direction).
- **Contact facts.** Phone (813) 539-8229 ("Call or text"). Mailing address: 4522 W Village Dr, Unit #1563, Tampa, FL 33624. Update every place if these change (footer, contact page, HANDOFF.md).
- **No pricing on the website.** Pricing is never published. No prices, rates, fees, price ranges, "starting at" figures, or rate-card details in site copy, metadata, or `CONTENT-INVENTORY.md`, for any offering.
- **Preserve recent copy.** "Department of War" and "Public Health" labels; the Semantic-to-Action signature line placements (homepage teaser, Capabilities under the diagram, Commercial pull quote, and the Semantic-to-Action page hero; not in the homepage hero); lint and typo fixes. Write the trademark as Semantic-to-Action™.
- **Em dashes.** No em dashes or en dashes in site copy or code comments; use a comma, period or pipe. Never write a double hyphen (--) as a dash stand-in.
- **Branding.** Home uses the banner image in the hero (no medallion). Interior pages use MedallionHero (medallion centered at the top of the navy hero). No small XL icon in the navbar; the "xlSigma" wordmark stays. Footer logo stays.
- **Color.** Gold #C9A24B on navy and for rules and buttons. Gold-on-white #8A6A1F for small text and numerals on light backgrounds. Use the Tailwind @theme tokens in `app/globals.css`; no hardcoded burnt-yellow values. Do not name a token `field` (Tailwind did not generate its classes); the input border token is `input-line`.
- **Accessibility.** Real buttons and links, 4.5:1 text contrast, visible focus states, labels tied to inputs by id, sensible alt text.
- **Primitives first.** Build pages from `app/components/ui/` (Section, ContentContainer, Eyebrow, Headline, Rule, Button, Tag, PullQuote, CapabilityRow, MedallionHero, form helpers). Section tone classes drive text and accent colors.
- **Semantic-to-Action™ canonical source.** The methodology is defined in the controlled document xlS-MTH-002 v1.0, with OB1 as the decision record, not in this repo: the six-layer Reference Architecture, the Phase 0 through Phase 9 Implementation Methodology, the five-level and nine-dimension Maturity Model, and the Principle of Minimum Sufficient Semantics. Source of truth: the controlled document xlS-MTH-002 v1.0 (xlSigma_Semantic-to-Action_v1.0.docx, effective 2026-10-07, stored in the xlSigma SharePoint Semantic-to-Action folder) is the canonical content; where it and OB1 differ in wording, the document governs. OB1 is the decision record (2026-10-07 Precedence note, OB1 ID: 6bacaf59-7604-4e80-9414-4e52d869870d). A decision recorded in OB1 after 2026-10-07 amends the document until its next controlled revision. Decision record: the OB1 note "2026-10-02 - myMETA: xlSigma Semantic-to-Action Methodology Suite | Canonical V1 ..." (OB1 ID: 61b1f15a-b8f0-4299-8a58-8b73b6da0838), as amended by "2026-10-03 - myMETA: Semantic-to-Action | V1 Addendum A | Change Management and Adoption" (OB1 ID: 4f706a63-7e08-40d8-91f7-8a753eb61b00), "2026-10-04 - myMETA: Semantic-to-Action™ | V1 Addendum B | Context Services" (OB1 ID: 38877751-de44-40c1-b361-120e5ba28a31), "2026-10-07 - myMETA: Semantic-to-Action™ | V1 Addendum C | Context Services Placement in Methodology and Maturity" (OB1 ID: c503093b-b5e5-4ec0-ab33-5169388122b5), and "2026-10-30 - myMETA: Semantic-to-Action™ | V1 Addendum D | Principle of Minimum Sufficient Semantics Wording and Supporting Line" (OB1 ID: 7c7353f7-9b0f-4006-adda-d18e54560955). Also read the 2026-10-02 Supersession and Precedence Note (OB1 ID: 970b4c6c-e906-4adb-a323-06826c7dafbb) and the 2026-10-03 Knowledge Maturity Assessment note (OB1 ID: 51cf6fb9-3636-41ea-9bb7-a7efe925fe56); the 2026-10-07 Precedence note supersedes the earlier "OB1 is the source of truth" convention on source precedence only. If an ID does not resolve, search OB1 by title and tell Andres. The 8/14/2026 charter is historical context except where the supersession note says it still governs (positioning language, offering direction, website strategy and operating model, remaining deferred items). Do not restate the methodology in this repo; read the controlled document and OB1.
- **Context Services.** No trademark symbol on "Context Services" (the Semantic-to-Action™ mark stays on the umbrella architecture only). The site is a reference design, not a product: say xlSigma specifies the design and guides implementation, and imply no delivered-implementation track record. Never publish vendor names, service names (ResolveEntity() and similar), or the seven V1 authority classifications. "Logically unified, physically distributed" and "reference design, not a product" appear once on /semantic-to-action, in the technology-neutrality section. Shared pages stay sector-neutral; audience-specific copy belongs on Commercial and Government only.
- **Layer 6 naming.** The website six-stage chain says "Business Outcomes" (federal variant "Mission Outcomes"). The formal Layer 6 name in methodology documents is "Outcomes & Measurement". Same layer, named for different audiences. Do not change either.

---

## How to Work on This Site

### Workflow Every Session
1. cd C:\dev\xlsigma-website
2. git pull (standing first step; always pull before any work)
3. Start of session: run `git branch -a` and `gh pr list` to see unmerged branches and open PRs; report stale ones to Andres, who decides whether each is merged (under Working Rule 3), closed, or deleted, before starting new work
4. Read the relevant guide in `node_modules/next/dist/docs/` before writing framework code
5. Edit the TSX files (never the legacy scripts)
6. npm run lint and npm run build
7. Preview: `npm run dev` (http://localhost:3000), or the preview server on port 3001 via `.claude/launch.json`
8. git add, git commit with a clear message
9. git push only when asked; pushing a branch creates a Vercel preview, merging to `main` deploys to xlsigma.com
10. Before closing a session, list every branch created in it with its PR status for Andres; he decides whether each is merged (under Working Rule 3) or deleted. Use a draft PR for work that is intentionally unfinished

### Key Files
| File | Purpose |
|------|---------|
| `app/globals.css` | Tailwind v4 @theme tokens, tone classes, banner mask |
| `app/layout.tsx` | Fonts (Newsreader, Hanken Grotesk), NavBar, ScrollToTop, Footer |
| `app/page.tsx` | Homepage |
| `app/capabilities/page.tsx` | Capabilities, hub diagram, Semantic-to-Action diagram |
| `app/semantic-to-action/page.tsx` | Semantic-to-Action explainer |
| `app/commercial/page.tsx` | Commercial page |
| `app/government-contracting/page.tsx` | Government page, past performance |
| `app/careers/page.tsx`, `app/contact/page.tsx` | Forms (client components) |
| `app/lib/site.ts` | Site origin, share image, public paths, `pageMetadata()` helper (all page metadata goes through it) |
| `app/components/ui/*` | Shared primitives (includes `Disclosure`, a native details/summary drawer) |
| `app/components/NavBar.tsx`, `Footer.tsx`, `ScrollToTop.tsx` | Shared chrome |
| `CONTENT-INVENTORY.md` | Verbatim copy checkpoint and open flags |
| `HANDOFF.md` | Architecture, stack, DNS, deployment reference |

### Tools Andres Has
- **VS Code** - preferred editor (`code filename` from terminal)
- **Notepad++** - alternate editor
- **PowerShell 7** (`pwsh`) on Windows 11 - use it for commands

### Preview Tooling Notes
- Tall-page screenshots can crop or time out. After resizing the viewport, navigate again and retry.
- Check mobile at 390px for horizontal overflow, and watch the console for errors.

---

## Session Log

### Session 1 - May 2026
**Goal:** Edit hero section text on homepage

**What was done:**
- Confirmed the site stack and set up a git rollback workflow (commit a snapshot before editing)
- Resolved a `git push` rejection (remote had newer commits; fixed with `git pull` first)
- Resolved an unexpected Vim editor during `git pull` merge (`:wq` to save and quit)
- Edited the homepage hero (via the old script workflow, now retired)

**Decisions made:**
- Trust git for rollback rather than keeping manual `.bak` files
- VS Code Auto Save is enabled

### Session 2 - October 2026 (redesign)
**Goal:** Redesign presentation only, in the style of an editorial consulting site, with copy frozen.

**What was done:**
- Created the `redesign` branch, wrote `CONTENT-INVENTORY.md` as the copy checkpoint, and added these guardrails
- Built the foundation (tokens, fonts, tone classes) and the shared primitives
- Rebuilt Home (banner hero blended into navy), Capabilities, Commercial, Government, Careers, Contact, and the footer
- Added the `/semantic-to-action` page (built outside the first pass; reviewed and accepted as baseline)
- Added `ScrollToTop`, tightened the navbar at 768px, restyled both diagrams
- Resolved flagged items: removed NAICS 541512, minority wording, em dashes, and Government spacing typos; kept SAM.gov on the Government page only
- Approved copy edits: Home headline without periods, Home hero services as a bullet list, Home bullets split and Bilingual removed, Government hero pills removed, Contact phone / "Call or text:" / mailing address, footer phone and "Call or text:"
- Removed the unused `Medallion.tsx` and the three legacy `xlsigma-*.ps1` scripts (approved)
- Opened draft PR #1 against `main`; Vercel preview is Ready

**Decisions made:**
- The TSX files are the source of truth; the old scripts are legacy
- Keep the signature line in the Semantic-to-Action page hero (fourth placement)
- Footer copyright keeps "Tampa, FL."
- Leave the seven-link navbar and the length of the Semantic-to-Action page as they are

### Session 3 - October 2026 (ship the redesign)
**Goal:** Push the redesign, review the preview, and merge to `main`.

**What was done:**
- Pushed `redesign` and reviewed the Vercel preview (Ready, checks passing)
- PR #1 was merged at the older head `335e821` before the last four approved commits were pushed, so they missed `main`: home hero reposition, hero CTA removal, Capabilities "What Sets xlSigma Apart" bullets, NAICS 541512
- Opened and merged PR #2 with those four commits; confirmed the production deploy (`fc01178`) succeeded and 541512 is live on the Government page and footer
- Added `.claude/` to `.gitignore`, shipped in PR #3 (`e7d3f2c`)
- Captured the NAICS 541512 decision in OB1
- Ran a mobile review of every page at 390px (no overflow, no console errors)
- PR #4: this Session 3 log. PR #5 (`46861ed`): form inputs 16px below `md` (stops iOS focus zoom) and the Capabilities hub SVG replaced by a list of the same nine areas below `md`; also gitignored `Claude outputs/`
- Commit `42e7a69` (home meta title "AI-Enabled Operations, Automation & Enterprise Transformation", approved) landed on `main` from another session; pulled it in
- Deleted the merged or stale branches `redesign`, `feature/semantic-to-action`, `fix/mobile-inputs-hub-labels`, `home-title-ai-enabled`
- Converted the 12 `--` stand-ins to em dashes across Home, Capabilities, Commercial, and Government, and updated CONTENT-INVENTORY.md in the same commit
- Gave Commercial, Government, Careers, and Contact their own tab titles (approved wording, built from each page H1; descriptions still inherit the root layout). Careers and Contact are client components, so their metadata lives in a small `layout.tsx` beside each page
- Set up Resend sending from xlsigma.com: added the domain in Resend, added the DKIM, `send` MX, and `send` SPF records in Vercel DNS, set `RESEND_FROM_EMAIL=noreply@xlsigma.com` (Production and Preview), and redeployed. A Contact form test email arrived from noreply@xlsigma.com. Details are in HANDOFF.md
- Reviewed `JOIN_US_NOTIFY_EMAIL` and decided to leave it unchanged. A Careers test submission was delivered to andresslack@xlsigma.com. talent@xlsigma.com exists as a two-member Microsoft 365 distribution list (external senders allowed) but delivery through it from Resend is untested

**Decisions made:**
- NAICS list is 541511, 541512, 541611, 541614, 541618; flag any other code
- `.claude/` and `Claude outputs/` are gitignored, so they stay local
- Keep the current home banner as-is
- Em dashes are allowed in site copy (reverses the earlier no-em-dash rule)

**Lessons:**
- After a PR is merged, new commits on its branch need a new PR. Check `git log origin/main..origin/<branch>` before assuming everything shipped.
- Pull before starting work: a commit from another session reached `main` while this session was open.

### Session 4 - 2026-10-04 (methodology alignment)
**Goal:** Point the repo notes at the canonical Semantic-to-Action™ V1 methodology in OB1.

**What was done:**
- Added the canonical-source and Layer 6 naming bullets to the Redesign Guardrails in CLAUDE.md, and a canonical-source paragraph to HANDOFF.md
- Searched `C:\dev` and project memory for stale methodology text (the 7-step method, seven layers, the Experience Layer, the old Knowledge Maturity scale) and found none
- Added a project memory note holding only the OB1 note titles and the Layer 6 naming rule
- Corrected the stale Branches list in HANDOFF.md

**Open items (out of scope here):**
- OB1 suggests a one-line website note tying "Business Outcomes" to "Outcomes & Measurement" when the page is next edited; this is live website copy, so it needs separate approval
- HANDOFF.md still has an outdated "To ship the redesign" paragraph in the Deployment section

### Session 5 - 2026-10-04 (Outcomes note and deploy docs)
**Goal:** Tie the website's "Business Outcomes" to the formal "Outcomes & Measurement" name, and clear the stale deploy documentation.

**What was done:**
- Shipped the approved one-line note under the six-stage diagram (PR #13, merged as `9e96711`): "Business Outcomes, formally Outcomes & Measurement in our reference architecture, is where results are measured and fed back so each use case can build on the last." It lives in the shared `SemanticToActionDiagram` component, so it shows on /capabilities and /semantic-to-action, and CONTENT-INVENTORY.md mirrors it in both places. Confirmed in the production HTML of both pages and checked at 390px
- Replaced the stale "To ship the redesign" and "To deploy a normal change" paragraphs in the HANDOFF.md Deployment section with a branch, pull request, Vercel check, merge, and delete-branch list
- Added a content guardrail that pricing is never published on the website
- Resolved both Session 4 open items (the website note and the outdated HANDOFF.md paragraph)

**Decisions made:**
- The Home teaser and the Government page were intentionally left unchanged. The Home teaser row is decorative and hidden from assistive technology, and the Government page has no six-stage chain
- "Mission Outcomes" does not appear anywhere on the live site, so there is no federal-variant line

**Open items:**
- Optional: point JOIN_US_NOTIFY_EMAIL at talent@xlsigma.com (see Pending)
- The Capabilities differentiator "Lower business overhead translates to lower prices for top talent and results" mentions prices in general terms and publishes no figures; decide whether it fits the new pricing guardrail

### Session 6 - 2026-10-04 (Addendum B)
**Goal:** Point the repo notes at V1 Addendum B (Context Services) in OB1.

**What was done:**
- Added Addendum B (title and OB1 ID) to the Semantic-to-Action™ canonical source bullet in CLAUDE.md and to the canonical-source paragraph in HANDOFF.md
- Looked up the Addendum B Thought ID in OB1 by title (read-only; a single match)

**Decisions made:**
- Addendum B is canonical. The component is named "Context Services" (never "Semantic-to-Action™ Context Services"). It is a runtime interface, not a seventh layer, so the six-layer architecture is unchanged
- Docs only: no website copy, CONTENT-INVENTORY.md, or app/ changes

### Session 7 - 2026-10-04 (Context Services incorporation)
**Goal:** Add Context Services (Addendum B) to the website from the approved copy deck.

**What was done:**
- PR #16 (merge `3a38ed5`): Context Services band in the shared diagram (Treatment A), a new `Disclosure` primitive, and on /semantic-to-action the Context Services section, authority callout, six capabilities, commercial and federal runtime examples, Layer 5 rewrite, two new "Adds" items and new closing line, Minimum Sufficient Semantics block, merged technology-neutrality section, and three collapsed drawers
- Copy fixes E1 (AI role line in the Example section) and E2 (Capabilities overhead differentiator, now "Our lean overhead lets us concentrate on top talent and results."), which closes the Session 5 pricing-wording item
- CONTENT-INVENTORY.md updated in the same commits; verified on production (counts of the once-only phrases, band aria-label, three drawers)
- Deleted the merged branch

**Decisions made:**
- Home teaser and the five AI boundary cards stay unchanged (Prepare and Prohibited are not added; the V1 authority classifications stay reserved)
- Metadata, OG, and the missing metadataBase, sitemap, and robots were out of scope

**Open items:**
- Metadata/OG gaps on /semantic-to-action (no og:image, siteName, Twitter card; no metadataBase, sitemap, or robots) need separate approval

### Session 8 - 2026-10-04 (metadata and OG)
**Goal:** Close the metadata and OG gaps (no og:image, siteName, Twitter card, metadataBase, sitemap, or robots).

**What was done:**
- PR #18 (merge `9b7f43b`): `metadataBase` https://www.xlsigma.com, siteName "xlSigma", Twitter `summary_large_image`, and page-level title, description, canonical, and og:url on all 7 public routes through the shared `pageMetadata()` helper in `app/lib/site.ts`; plus `app/sitemap.ts` and `app/robots.ts`
- Share image is Andres's designed 1200x630 jpg (115 KB), unaltered. Verified on production: all 7 routes emit the absolute www og:image (200, image/jpeg, 1200x630), the canonical, and the Twitter card; sitemap and robots respond correctly
- Approved the Commercial, Government, Careers, and Contact descriptions and the alt text (Andres to confirm the banner wording). Contact keeps its description because the page body already promises a response within one business day
- HANDOFF.md documents the helper, the image files, and how to replace the image

**Decisions made:**
- The file-convention image reached only Home because page-level `openGraph` objects replace the layout's, so every page names `public/og/xlsigma-banner.jpg` explicitly. That file is canonical; `app/opengraph-image.jpg` is a byte-identical fallback copy. No `twitter-image` file
- Home canonical and sitemap entry have no trailing slash

**Open items:**
- Resolved in Session 9: the Government page "proven federal track record" copy item (reframed in PR #23)
- Resolved in Session 9: screen-reader pass on the Context Services band and drawers, and the phone visual check of the band
- Out of scope, still open: twitter:site handle, JSON-LD, favicon changes
- Future to-do: improve the sharpness of the image and text on the LinkedIn share card (OG banner); any new image must ship under a new filename (v4 or later) because LinkedIn caches by URL, with key content 60 to 80 px inside the left and right edges.

---

### Session 9 - 2026-10-05 (close-out of Session 8 open items)
**Goal:** Close the three open items left from Session 8. Docs only; no site copy, component, or metadata changes.

**What was done:**
- Government hero reframed (PR #23, merge `0a0f54f`, live on production): "proven federal track record" became "led by senior leaders with hands-on federal program delivery experience", matching the Capabilities Statement "Relevant Experience" framing. The SBA certification for xlSigma LLC dates from March 2026 and the federal proof points belong to the team's earlier roles, so "proven" no longer reads as a company-level claim. CONTENT-INVENTORY.md was updated in the same commit
- Phone and 1280px visual check of the Context Services band on /capabilities and /semantic-to-action passed (emulated, 2026-10-05)
- NVDA pass on the Context Services band and the three drawers passed, with no failures
- Deleted the old OG files `public/og/xlsigma-banner.jpg` and `public/og/xlsigma-banner-v2.jpg`; v3 and the `app/opengraph-image.jpg` fallback are unchanged (HANDOFF.md updated; the Session 8 entry above is historical)

**Open items:**
- Still open: twitter:site handle, JSON-LD, favicon changes

### Session 10 - 2026-10-30 (card tint, Semantic-to-Action page edits, Addendum D)
**Goal:** Polish the /semantic-to-action page and apply the Addendum D principle wording.

**What was done:**
- PR #47 (merge `48d2749`, live): cards 03 (Process & Policy) and 04 (Role & Authority) take card 02's gold border with a lighter fill, via a new `--color-gold-wash` token (#FEFAF0) in `app/globals.css`. Applies to the six-stage diagram and the detail card grid on /semantic-to-action
- Five edits to /semantic-to-action, released together from `context-services-copy`:
  1. Context Services intro: added "that" ("...authority context that people, applications, automation, and AI need...") and set "Context Services" bold italic
  2. "What an actionable context package contains" is now always expanded (no drawer, no chevron); the other two drawers are unchanged
  3. "Six conceptual capabilities (not a fixed sequence)." with "Six conceptual capabilities" in bold
  4. "In a commercial setting" and "In a government setting" headings uppercase and centered (CSS only; source text keeps its capitalization)
  5. Addendum D: the Principle of Minimum Sufficient Semantics now reads "...then reuse and extend that foundation for the next outcome." and a plain supporting line follows it directly: "Each iteration builds on the last, extending semantic, operational, and authority context across the enterprise one outcome at a time." (OB1 ID 7c7353f7-9b0f-4006-adda-d18e54560955)
- CONTENT-INVENTORY.md updated in the same commit for every copy change
- CLAUDE.md canonical-source bullet and the HANDOFF.md canonical-source paragraph now name the controlled document xlS-MTH-002 v1.0 as canonical content, OB1 as the decision record, and list Addenda A through D by title and ID. The repo is public, so the SharePoint path is not recorded

**Decisions made:**
- The supporting line is a plain muted paragraph directly after the principle, not part of the quoted principle (Addendum D)
- The 2026-10-07 Precedence note supersedes the earlier "OB1 is the source of truth" convention on source precedence only

**Lessons:**
- GitHub PR creation can return 502 or GraphQL errors; retry after a short wait (it succeeded on a later retry)

### Session 11 - 2026-11-04 (Private AI page)
**Goal:** Publish the approved /private-ai offering page from Andres's handoff (copy approved verbatim).

**What was done:**
- Branch `feature/private-ai-page`: new `app/private-ai/page.tsx` (eight sections, sector-neutral) built from the existing primitives; metadata through `pageMetadata()`; `/private-ai` added to `PUBLIC_PATHS` (sitemap)
- "Private AI" link added to the navbar (after Semantic-to-Action™), the footer, the Capabilities Semantic-to-Action section, and the /semantic-to-action final CTA. Both menus now mark the current page (aria-current, gold text). From 768 to 1023 px the desktop links use 13 px text and tighter gaps so all eight fit
- Deployment options render as a table at 768 px and wider and as a stacked list below that (no horizontal scroll at 390 px)
- CONTENT-INVENTORY.md and HANDOFF.md updated in the same PR

**Decisions made:**
- The handoff said to work through `xlsigma-files.ps1` and `xlsigma-write-handoff.ps1`. Those scripts were retired on 2026-10-02 and Working Rule 2 forbids restoring them, so the TSX and docs were edited directly
- "Operationalizing AI" in the eyebrow stays plain text: the site has no such page or anchor

- Contact capture by query parameter (Andres's decision, no new form field): both Private AI CTAs link to `/contact?topic=private-ai`, which prefills the message with "I'd like to discuss our private AI requirements." (editable). The form reads the parameter with `useSearchParams` inside a Suspense boundary whose fallback is the same form without the prefill, so /contact still prerenders and is unchanged without the parameter. The topic is sent to `/api/contact`, which prefixes the Resend subject with "Private AI | " for that topic only and ignores other values. The subject's en dash became " | "
- Footer Navigation gained Semantic-to-Action™ before Private AI (approved), so it lists the same eight links as the header
- Stale remote branch `ci-and-guardrails` (PR #49, merged 2026-11-02) had already been deleted on GitHub; nothing to delete
- PR #50 was squash-merged to main as `a702e79` and is live on production (verified by Andres's review)

### Session 12 - 2026-11-23 (Careers engagement terms, PR #52)
**Goal:** Apply the final /careers copy Andres approved on 2026-11-23 (PM review in Claude Chat) to the open PR #52.

**What was done:**
- Rebased `feature/careers-engagement-terms` onto `origin/main` (it was 1 commit behind, `96443ad`, #53). The rebase was clean with no conflicts
- Kept the branch's earlier changes: the soft seniority qualification, the Engagement Terms and Vetting section, and the apply section on `variant="white"`
- Approved edits on /careers: the principals sentence now lists Accenture, IBM, GE, Emerson, TD Bank, and Citi; the role heading is "Senior Management Consultant / SME | Talent Pool" (the "Role Description:" prefix is gone); the first role paragraph was reworded; the consulting qualification now covers internal consulting and transformation roles; the vetting paragraph adds "We will not include your resume in any proposal without your written consent."
- CONTENT-INVENTORY.md Careers section mirrors every edit in the same PR

### Session 13 - 2026-11-25 (Careers applicant confirmation)
**Goal:** Send applicants a confirmation email and escape form fields in the Careers email HTML.

**What was done:**
- Branch `feature/careers-applicant-confirmation` off `main`: `app/api/careers/route.ts` now escapes every form field placed in email HTML (`escapeHtml`) and, after the internal notice succeeds, sends the applicant a confirmation from `CAREERS_CONFIRM_FROM` (default "xlSigma Talent Community <talent@xlsigma.com>") with replyTo talent@xlsigma.com. The email is signed "Regards, Andres Slack, President, xlSigma LLC, xlsigma.com" (changed from "xlSigma Talent Community" at Andres's direction). A failed confirmation is logged and the request still succeeds
- New env var `CAREERS_CONFIRM_FROM`, documented in HANDOFF.md. RESEND_FROM_EMAIL and JOIN_US_NOTIFY_EMAIL are unchanged; no DNS changes

**Decisions made:**
- The handoff said to edit `xlsigma-files.ps1` and regenerate. Those scripts were retired on 2026-10-02 (Working Rule 2), so the route was edited directly
- The confirmation is skipped (and logged) when the applicant address fails a single-address format check, so a crafted value cannot fan the email out to several recipients

### Session 14 - 2026-11-25 (merges, merge rule, Careers test, LinkedIn field)
**Goal:** Ship PR #54, rebase PR #52 onto it, rewrite the merge rule, verify the Careers flow on production, and fix the LinkedIn field size.

**What was done:**
- CC merged PR #54 as `6eb6dcb` under a one-time exception to Working Rule 3 that Andres authorized in chat, pinned to the reviewed head `7e7e410` with `--match-head-commit`. Production deployed and /careers returned 200
- PR #52 was rebased onto `6eb6dcb` (new head `6b4c674`; the only conflict was the order of the Session 12 and 13 entries in CLAUDE.md). Andres merged it as `449a8be`
- PR A, "Docs: merge approval rule (Working Rule 3)", was opened as PR #55 (Working Rule 3, workflow steps 3 and 10, and the HANDOFF.md status and deploy steps). Andres merged it as `39410fb`
- The LinkedIn field on /careers now uses `text-base md:text-[0.9375rem]` like the other Careers inputs, so it is 16px below `md`, restoring the Session 3 / PR #5 rule (it was 15px on phones). The larger text widened the input's intrinsic size and pushed the apply form 5px past a 390px screen; `w-0` on the input (it already had `min-w-0`, which did not help) lets `flex-1` size it from zero, so the form fits again
- The 2026-11-25 Careers production test passed end to end: the internal notice arrived with a working resume link, the applicant confirmation landed in Gmail Primary with Reply-To talent@xlsigma.com, and a reply from the test inbox was delivered through the talent@ list
- The internal notice already goes to talent@xlsigma.com, so the Pending item to point JOIN_US_NOTIFY_EMAIL at talent@ is resolved and was removed

**Open items:**
- Resolved 2026-11-30: Gmail showed DMARC as FAIL on the confirmation because xlsigma.com had no DMARC record. The `_dmarc` TXT record (`v=DMARC1; p=none; rua=mailto:dmarc@xlsigma.com`) was added in Vercel DNS on 2026-11-30, and a test from Microsoft 365 to Gmail verified DMARC PASS

### Session 15 - 2026-11-30 (Lean Six Sigma visibility, Wave 0 + Wave 1)
**Goal:** Show Lean Six Sigma as a differentiator without implying xlSigma only does process-first work, using copy Andres approved verbatim (PM review in Claude Chat, 2026-11-24 and 2026-11-30). Background is in the OB1 "xlsigma.com Lean Six Sigma visibility" handoff and decision records.

**What was done:**
- Branch `feature/lss-visibility-wave-0-1`, PR #58, squash-merged to `main` as `7eeb413` (2026-12-06, see Session 16)
- Home: two new sections after What We Do. "What the Research Says" (paper) has McKinsey, Bain, Deloitte, and IBM quote cards in a 2x2 grid with the Feldman card full width beneath, an endorsement disclaimer, and publication links that open in a new tab. "Our Approach" (navy) has the two-path copy, a branching diagram (Assessment, then Automate now or Redesign first, then Measured results; vertical stack below `md`), and buttons to `/contact?topic=ai-assessment` and `/capabilities#ai-assessment`. New pieces: `app/components/ui/QuoteCard.tsx` and `app/components/TwoPathDiagram.tsx`
- Capabilities: new "AI Opportunity & Value Assessment" section (id `ai-assessment`, `scroll-mt-20`) between What Sets xlSigma Apart and the closing CTA
- /semantic-to-action: engagement card 01 renamed from "Semantic-to-Action™ Opportunity Assessment" to "AI Opportunity & Value Assessment", so the site has one public name for the entry assessment
- Commercial (Wave 0): "reengineer processes" became "redesign processes" in the meta description and the hero intro
- Contact: new topic `ai-assessment` (prefill "We'd like to discuss an AI Opportunity & Value Assessment.", subject prefix "AI Assessment | "). The route now uses a small known-topic map (`TOPIC_SUBJECT_TAGS`); unknown values are still ignored and never echoed
- CONTENT-INVENTORY.md and HANDOFF.md (new topic table in the Contact Form section) updated in the same PR

**Decisions made:**
- IBM appears only as a quoted source; no logos of quoted firms
- The diagram's text alternative is a screen-reader-only figcaption; its arrows and branch lines are hidden from assistive technology
- Each quote link carries screen-reader-only "(opens in a new tab)" text
- The handoff asked for this entry as "Session 13"; Sessions 13 and 14 already existed, so it is Session 15

**Open items:**
- Wave 2 (LOGCAP and the before/after workflow example) is a separate PR, framed as our leaders' prior experience, not xlSigma LLC track record
- Resolved in Session 16 by PR #60 (`fix/contact-email-escaping`): `app/api/contact/route.ts` placed form fields in the email HTML without escaping

### Session 16 - 2026-12-06 (PR #58 merge, two-path mobile cue, contact email escaping)
**Goal:** Merge PR #58 after Andres's 2026-12-06 review, then open the two follow-ups that came out of it.

**What was done:**
- PR #58 squash-merged as `7eeb413` at the reviewed head `420ebbc` (`--match-head-commit`), with Andres's approval in chat; branch deleted. The production deploy succeeded, and www.xlsigma.com serves "What the Research Says", the two-path section, and the Capabilities `#ai-assessment` anchor
- PR #59 (`fix/two-path-mobile-cue`): below `md`, a decorative gold rail in `TwoPathDiagram` splits from the assessment node, runs along the left of "Automate now" and "Redesign first" with a tick into each, and rejoins toward Measured results, so the two cards read as parallel options instead of sequential steps. Lines only, `aria-hidden`; the sr-only text alternative is unchanged; md and up is unchanged (same branch-line and card geometry). No copy changes
- PR #60 (`fix/contact-email-escaping`): `escapeHtml` moved from the Careers route to `app/lib/escapeHtml.ts` and used by both routes (Careers behavior unchanged). The Contact notification now escapes name, company, email (text and mailto href), phone, and message. The subject's name has CR, LF, and other control characters collapsed to spaces. `TOPIC_SUBJECT_TAGS` behavior is unchanged
- HANDOFF.md Contact Form section notes the escaping. CONTENT-INVENTORY.md is unchanged (no copy changes)

**Decisions made:**
- This entry lives in PR #60 only, so the two follow-up PRs do not conflict in CLAUDE.md
- The PR #59 before and after screenshots are hosted on a separate `pr-assets` branch (images only, never merged), so they stay out of `main`

**Open items:**
- Resolved: PR #59 merged as `4ec9ea7` and PR #60 as `ca5eced`
- Resolved in Session 17 (`fix/careers-subject-cleanup`): the Careers internal notice subject also contains the applicant name; it was left as is (no behavior change to Careers in PR #60)

### Session 17 - 2026-12-07 (Careers notice subject cleanup)
**Goal:** Apply Andres's 2026-12-07 decision: share `singleLine()` between both form routes and clean up the Careers internal notice subject.

**What was done:**
- Branch `fix/careers-subject-cleanup` off `main` (`ca5eced`): `singleLine()` moved from `app/api/contact/route.ts` to `app/lib/singleLine.ts` (same regex and comment) and imported by both routes. Contact behavior is unchanged
- The Careers internal notice subject changed from "New Talent Application - {name}" to "New Talent Application | {name}", with the name passed through `singleLine`, matching the Contact subject's separator and header safety
- The applicant confirmation email is unchanged (fixed subject; the first name appears only in the body, escaped in the HTML)
- HANDOFF.md Contact and Careers sections name the shared helper and the new Careers subject. CONTENT-INVENTORY.md is unchanged (it does not record the Careers notice subject; no copy changes)

**Decisions made:**
- Contact spam protection stays out of scope (separate PR B)

### Session 18 - 2026-12-07 (Contact bot protection, trial mode)
**Goal:** Apply Andres's 2026-12-07 decision on the gibberish /contact submissions (9 since 2026-11-01; Careers has had none): a honeypot plus Vercel BotID Basic, in a 14-day trial that tags flagged submissions instead of dropping them.

**What was done:**
- Branch `fix/contact-bot-protection` off `main` (`7a882c7`)
- Honeypot: a "website" field in the Contact form state, JSON body, and reset, inside an off-screen `aria-hidden` container; the input has `tabIndex={-1}` and `autoComplete="off"` and its "Website" label is never visible
- BotID (`botid` package, Basic level only, Deep Analysis off): `instrumentation-client.ts` protects `POST /api/contact`; the route calls `checkBotId()`. Both sides pin `checkLevel: 'basic'`. No `withBotId` wrapper, because Vercel's current get-started guide says it is no longer needed
- Route: collects flag reasons ("honeypot", "botid"), prefixes the subject with "[Suspected bot] " ahead of any topic tag, adds an escaped "Flag reason" row, logs only the reasons, and returns 200 either way. A `checkBotId()` error counts as not flagged (fail open)
- HANDOFF.md Contact Form section and CONTENT-INVENTORY.md Contact section updated. No visible copy changes; Careers untouched

**Decisions made:**
- Trial: flagged submissions are still emailed for 14 days after this PR merges (trial end = merge date + 14 days; 2026-12-21 if it merges on 2026-12-07, correct this date at merge)

**Open items:**
- Resolved in Session 32: the trial ended 2026-12-21, and only submissions flagged by both checks are dropped

### Session 19 - 2026-12-07 (Lean Six Sigma visibility, Wave 2)
**Goal:** Publish the approved /lean-six-sigma page and relabel the Government past-performance section as leadership experience, using copy Andres approved verbatim in Claude Chat on 2026-12-07 (OB1 "Wave 2 copy deck FULLY APPROVED").

**What was done:**
- Branch `feature/lean-six-sigma-page`, PR #63, squash-merged to `main` as `31f5721` (live 2026-12-07)
- New `app/lean-six-sigma/page.tsx`, "Lean Six Sigma for the AI Era", seven sections built from the ui primitives (hero, How We Work pull quote, DMAIC five questions, Where AI Fits with the two assessment buttons, Leadership Experience card, Feldman source line, closing CTA). Metadata through `pageMetadata()`; `/lean-six-sigma` added to `PUBLIC_PATHS` after `/capabilities`. Not in the top nav
- The leadership card's figure pair ("150+ days", arrow, "Under 70 days") is hidden from assistive technology and replaced by sr-only text; it stacks vertically at every width so the figures never wrap mid-phrase
- Capabilities: the Lean Six Sigma row gained a "Lean Six Sigma for the AI Era" link through an optional `link` field on the row data
- Footer: "Lean Six Sigma" between Capabilities and Semantic-to-Action™. The NavBar is unchanged, so the footer now lists nine links and the header eight. This ends the Session 11 header and footer parity rule
- Government: eyebrow "Leadership Experience", heading "Selected Experience of Our Leaders" (id `past-performance` kept, plus `scroll-mt-20` for the new link), a muted intro line, and "(with Citi, Discover, and TD Bank)" on the Top-Tier Financial Institutions entry
- CONTENT-INVENTORY.md and HANDOFF.md (routes table) updated in the same PR

**Decisions made:**
- No before/after workflow diagram: no primary records exist for the change-order project, so a step-by-step diagram would be invented. The page uses only facts already on the Government page
- The new page stays sector-neutral (no program, theater, or agency names); "Calibre Systems Inc." appears only in the leadership-experience label

### Session 20 - 2026-12-09 (Capabilities Statement PDFs)
**Goal:** Give both Capabilities Statements permanent public URLs for LinkedIn outreach in Reachium, whose brand profile "Resources" field accepts links only.

**What was done:**
- Branch `feature/capabilities-statement-pdfs`, PR #65, rebased onto `c650ef7` and squash-merged to `main` as `fbfd256` (live 2026-12-09)
- `public/docs/xlsigma-capabilities-statement.pdf` (commercial, from `xlSigma_Commercial_Capabilities_Statement_261209.pdf`) and `public/docs/xlsigma-federal-capabilities-statement.pdf` (federal, from `xlSigma_Federal_Capabilities_Statement_261209.pdf`), copied byte for byte (SHA256 matched). Not linked from any page, not in the sitemap
- Checked before publishing (report only, no PDF edits): page counts, tagging, document title and language, text extraction of the contact, UEI, CAGE, NAICS, and section headings, hidden metadata, dashes, "Capability Statement", stale entry-point names, principal-led wording, and past-result framing. The October commercial and November federal PDFs failed; Andres re-exported both from Word as 261209, tagged, with document titles and EN-US language
- HANDOFF.md (Pages & Routes) and CONTENT-INVENTORY.md list both files and URLs

**Decisions made:**
- Keep the two URLs for every revision; replace the files in place
- PDF contents are Andres's work outside the repo: publish only files he exported and approved
- Phone, minority-owned, FDOT, SDB, and dash exceptions for the PDFs are recorded in CONTENT-INVENTORY.md. USF Health BRIDGE Clinic is a genuine xlSigma LLC engagement; "Founded 2011" is correct
- The active-certification list in the Redesign Guardrails is out of date: FDOT-Certified Small Business is granted and the SAM.gov SDB self-certification is valid. The guardrail was not edited in this PR

**Open items:**
- Resolved in Session 24: the active-certification guardrail now lists FDOT-Certified Small Business and the SAM.gov SDB self-certification (Government page only)

### Session 21 - 2026-12-09 (Lean Six Sigma visibility, Wave 3)
**Goal:** Expand /lean-six-sigma into a full explanation of xlSigma's approach to Lean Six Sigma and AI, built on Dr. Ken Feldman's book *Smarter Systems, Same Old Problems*, using the review draft Andres approved in Claude Chat (2026-12-07 to 2026-12-09) as the verbatim copy and layout spec. OB1 records start with "xlsigma.com /lean-six-sigma Wave 3" and "Dr. Ken Feldman's WRITTEN PERMISSION".

**What was done:**
- Branch `feature/lss-wave-3` off `origin/main` (`4ae444f`), built in a separate git worktree so the open `feature/capabilities-statement-pdfs` branch (PR #65) was left untouched. PR #66, squash-merged to `main` as `48b6713` (live 2026-12-09)
- `app/lean-six-sigma/page.tsx` now has 12 sections: hero (break after "AI accelerates analysis." from 768 px), How We Work (unchanged), Why It Matters More Now (Foreword pull quote, three cards), DMAIC expanded (gate and "Where AI helps" columns from 900 px, labeled stacks below), People and AI (Three-Layer Model, three operating rules, judgment at scale), Operational Reality (Process Walk Protocol, workaround record), Sustainment (Alert-Response Chain, Ch. 8 quote, four-level maturity ladder with Level 3 as our handover standard), The Human Conditions (six cards), Where AI Fits (new Semantic-to-Action™ line), Leadership Experience (unchanged), Our Foundation (President's note, book cover and "Get the book", bio, Ken's statement, attribution, four iSixSigma links), closing CTA (unchanged)
- New asset `public/books/smarter-systems-same-old-problems-cover.jpg` (600x858, converted from the OneDrive AVIF), rendered with `next/image`
- `PullQuote` gained an optional `cite` prop (renders figure, blockquote, figcaption); `Button` gained an optional `newTab` prop. Existing uses are unchanged
- Subtitle fix: "What AI Can't Do - But What You Can" appeared only in the old source line, which this page replaces; the site now uses "What AI Can't Do - and What Only You Can". The homepage Feldman quote card shows only the title and was left as is
- CONTENT-INVENTORY.md (full page copy) and HANDOFF.md (routes table, cover asset) updated in the same PR. Session 19 above now records the PR #63 merge

**Decisions made:**
- This entry is Session 21 because Session 20 is the Capabilities Statement PDFs entry on the open PR #65
- The four Further Reading links open in a new tab with screen-reader-only text, matching the site's other external publication links
- In the DMAIC rows the "Before we move on" and "Where AI helps" labels stay available to screen readers at 900 px and wider, where the visual column headings take over
- The NavBar is out of scope (a separate decision)

**Open items:**
- Resolved: PR B (`fix/bullet-punctuation`) was cut from `origin/main` after the merge (Session 22)

### Session 22 - 2026-12-09 (site-wide bullet punctuation, log clean-up)
**Goal:** Make content bullet punctuation parallel across the site (PR B of the Wave 3 handoff), and clear the stale "not merged" notes in this log.

**What was done:**
- Branch `fix/bullet-punctuation` off `origin/main` (`48b6713`), in a separate worktree. PR #67, squash-merged to `main` as `c650ef7` (live 2026-12-09)
- Inventoried every `<li>` rendered inside `<main>` on all nine public routes (370 items) and classified them. Excluded: nav and footer links, tags, pills, chips and badges, diagram nodes, cards with a heading or term plus description, NAICS and contact details, quotes, link lists, and the one bullet list that forms a single sentence across items
- Tally of the 184 in-scope content bullets: 130 without a terminal period, 37 with one, 17 ending in a question mark (left as is). Majority rule: no terminal period. 29 single-sentence bullets lost their final period (Capabilities 1, /lean-six-sigma 6, /semantic-to-action 13, Careers 9); CONTENT-INVENTORY.md updated in the same commit
- 12 multi-sentence bullets were rewritten as one sentence each, with no final period, as Andres approved in chat on 2026-12-09: "Senior-only delivery teams ...: no juniors, no bench" (Home, Capabilities, Commercial), the Government "hits the ground running" line, the Determine and Authorize steps in both /semantic-to-action runtime examples, and the four Private AI items (label period became a colon). Final tally: 0 in-scope bullets end in a period
- Sessions 15 and 21 now record their merges (PR #58 as `7eeb413`, PR #66 as `48b6713`)

**Decisions made:**
- The majority depends on counting short label lists (mostly on /semantic-to-action). Counting only sentence-like bullets gives 29 without a period and 37 with one, which would flip the rule. Andres chose to keep the no-period rule, counting all content bullets

### Session 23 - 2026-12-09 (header Capabilities menu, centered links)
**Goal:** Group the four offering pages under a Capabilities menu in the header and center the links over the page body, as Andres approved in Claude Chat on 2026-12-09 (CC_Handoff_Header_Capabilities_Menu_2026-12-09.md).

**What was done:**
- Branch `feature/header-capabilities-menu` off `origin/main` (`fbfd256`), after PR #65 merged
- `app/components/NavBar.tsx`: the header now has 6 top-level items (Home | Capabilities | Commercial | Government | Careers | Contact) plus a 4-item Capabilities menu (Capabilities Overview, Lean Six Sigma for the AI Era, Semantic-to-Action™, Private AI). /lean-six-sigma is in the header for the first time. The footer keeps its 9 links, unchanged
- From 768 px the header uses the body container (`max-w-content`, `md:px-10`) and a `1fr auto 1fr` grid, so the wordmark lines up with the body text and the link row is centered on the page. Type sizes, colors, pipes, active style, and sticky behavior are unchanged
- The menu trigger is a real button (`aria-expanded`, `aria-controls`, chevron hidden from assistive technology) that opens on click, tap, Enter, or Space, never on hover. Escape closes it and returns focus to the button; a click outside, a route change, or tabbing past the last link closes it. The trigger takes the active style on any of the four pages, and the current page link carries `aria-current="page"`
- Below 768 px: the hamburger has `aria-expanded` and the label "Open menu" or "Close menu"; Capabilities is an expandable group, expanded when the current page is one of its links; tapping a link closes the menu
- CONTENT-INVENTORY.md (header labels and order, the /lean-six-sigma nav note) and HANDOFF.md (NavBar description, routes table) updated in the same PR

**Decisions made:**
- Below 768 px the header keeps its `px-4` padding; the handoff widened the container from 768 px only
- The menu panel has a thin navy-rule border on its sides and bottom so it stays distinct over the navy heroes

### Session 24 - 2026-12-09 (certification list, signature line ellipsis)
**Goal:** Apply Andres's 2026-12-09 decisions (Claude Chat PM, CC_Handoff_Certification_List_2026-12-09.md): add the FDOT and SDB certifications, and set the signature line with an ellipsis.

**What was done:**
- Branch `feature/cert-list-and-signature-line` off `origin/main` (`edf253f`), two commits
- Commit A (certifications): "FDOT-Certified SB" added to the footer tags (site-wide) and the Home credential tags. The Government Small Business Credits are now SDVOSB, VOSB, SDB ("Small Disadvantaged Business, SAM.gov self-certified"), FDOT ("Certified Small Business"), SAM.gov, in the unchanged `md:grid-cols-3` grid (three cards, then two). The Redesign Guardrails certification sentence was replaced, which resolves the Session 20 open item. HANDOFF.md business facts updated
- Commit B (signature line): all four placements read "We don't start with the AI agent… We model the business the agent must understand." (single U+2026 ellipsis). The three pull quotes keep their layout. The /semantic-to-action hero renders each sentence as its own block line, white then gold, with a real space between them in the DOM so copied text and screen readers get one sentence pair
- CONTENT-INVENTORY.md (Footer, Home, Government lists, four signature line entries, flags note, approved-edits list) and HANDOFF.md (signature line) updated in the same PR

**Decisions made:**
- The hero keeps each sentence on one line (`whitespace-nowrap`, `max-w-3xl` lifted) from `xl` (1280 px), not `lg` (1024 px) as the handoff first specified. At 1024 px the gold line is about 965 px wide in a 929 px column (44 px type), so it ran into the right padding off-center. It fits from about 1093 px. A custom 1100 px breakpoint was rejected because it leaves only about 7 px of margin over that fit point. Below `xl` each sentence starts its own line and may wrap within itself. Type size and padding are unchanged
- SDB appears on the Government page only and is always labeled self-certified. FDOT DBE and FL OSD Veteran CBE stay pending (CBE shown as "(pending)", DBE not shown)
- The Capabilities Statement PDFs are unchanged; Andres updates the Word masters at their next revision

### Session 25 - 2026-12-10 (Home hero process bullet)
**Goal:** Rename the fourth Home hero service line, as Andres approved in Claude Chat on 2026-12-10 (CC_Handoff_Home_Hero_Process_Bullet_2026-12-10.md).

**What was done:**
- Branch `copy/home-hero-process-bullet` off `origin/main` (`3f04b81`), PR #70
- `SERVICE_LINES` in `app/page.tsx`: "Business Process Redesign" became "Process Redesign & Optimization". Six bullets, order, headline, and the "Backed by Fortune 500 experience..." line are unchanged
- CONTENT-INVENTORY.md Home hero list and Resolved list updated in the same PR
- Visual check (emulated): one line at 390 px (no horizontal overflow) and 768 px; two lines from 1024 px to about 1059 px; one line from about 1060 px, including 1280 px. The unchanged "Enterprise Knowledge Transformation" bullet already wraps up to about 1100 px. Type size and layout were not changed

**Decisions made:**
- Manufacturing stays off the hero (shared pages stay sector-neutral, six bullets, one line each); it remains in the Commercial Industries row
- The Government project tags keep "Business Process Redesign"

### Session 26 - 2026-12-10 (Manufacturing page and Commercial card)
**Goal:** Add the Commercial sub-page for manufacturing prospects and link it from the Commercial Manufacturing card, as Andres approved in Claude Chat on 2026-12-10 (CC_Handoff_Manufacturing_Page_2026-12-10.md).

**What was done:**
- Branch `feature/manufacturing-page` off `origin/main` (`d4ff848`), PR #71
- New `app/commercial/manufacturing/page.tsx`: MedallionHero plus six sections (The Challenge, Where We Focus, What We Improve, How We Engage, Leadership Experience, closing CTA), copy verbatim. Tones: paper, white, paper, navy, white, navy. Focus cards follow the Commercial Industries card style (`md:grid-cols-2 xl:grid-cols-4`); the Leadership Experience figure pair follows /lean-six-sigma (stacked, `whitespace-nowrap`, `aria-hidden`, sr-only sentence)
- `app/commercial/page.tsx`: Manufacturing card subtitle "Plant operations, quality & supply chain" and an optional `link` field on INDUSTRIES, rendered only for Manufacturing ("Manufacturing at xlSigma", arrow `aria-hidden`). Commercial metadata unchanged
- `/commercial/manufacturing` added to `PUBLIC_PATHS` after `/commercial`; metadata through `pageMetadata()`
- CONTENT-INVENTORY.md (Commercial card, new Manufacturing section, Resolved entry) and HANDOFF.md (routes table) updated in the same PR
- Visual check (emulated, production build): 390, 768, 1024, 1280 px on both pages, no horizontal overflow, no console errors; each figure stays on one line; keyboard Tab shows the focus outline on the card link; sitemap lists the new route

**Decisions made:**
- Target segments: industrial automation and controls; HVAC, refrigeration and building technology; data center power and cooling; aerospace and defense manufacturing. Army depots and arsenals stay on the Government page
- No header or footer link for now; the page is reached from the Commercial card and the sitemap
- Alco Controls and Liebert (Emerson divisions) are named only in the Manufacturing Leadership Experience section, with the "Not an xlSigma LLC engagement." line. The Redesign Guardrails company history list was not changed

### Session 27 - 2026-12-25 (Semantic-to-Action page navigation)
**Goal:** Make the long /semantic-to-action page easier to move around, as Andres directed in the session.

**What was done:**
- Branch `feature/s2a-on-this-page`, PR #72, squash-merged to `main` as `df568e3` (live 2026-12-25)
- Hero: "Explore the approach below" and its arrow are now a link to `#problem` (same wording, size, and position)
- New "On this page" band below the hero with six links that reuse the existing section labels: The Problem, Architecture, Context Services, Example, How Clients Can Engage, Why xlSigma. "On this page" is the only new copy
- The band is sticky under the site header, 48 px tall, `bg-navy-light` with `tone-navy` (white links 11.4:1, gold label 4.75:1). Below `lg` the links are one line that scrolls sideways; below `sm` the label is screen-reader-only
- Jump targets sit on each section's intro and use `scroll-mt-32`, so every link stops one line below the band. `#architecture` and `#context-services` moved from the section to its intro (same ids). `SectionIntro` gained an optional `anchor` prop
- The Problem: tighter spacing (`space-y-4`, list rows `py-2.5`) so the whole section fits on Andres's screen
- CONTENT-INVENTORY.md updated in the same PR
- Visual check (emulated, production build): 390, 768, 1024, and 1187 px; all links land with a 24 to 28 px gap, no horizontal page overflow, no console errors

**Decisions made:**
- No "Next" link at the end of each section: 14 more links on a page where most sections are taller than the screen
- One fixed band color rather than swapping white and paper by section: no section uses the lighter navy, and no scroll script is needed
- The band's `top-14 md:top-13` and the `scroll-mt-32` targets depend on the header height (56 px, 52 px from `md`) and the band height (48 px); if either changes, update them together

**Open items:**
- Optional: highlight the current section in the band
- Resolved in Session 28: the uncommitted NavBar changes in the local working tree

### Session 28 - 2026-12-25 (header menus close on scroll)
**Goal:** Finish the NavBar changes that had been uncommitted in Andres's local working tree since about 2026-12-15.

**What was done:**
- Branch `fix/navbar-close-on-scroll`, PR #73, squash-merged to `main` as `a8390b2` (2026-12-25)
- Scrolling the page more than 16 px closes the desktop Capabilities menu and the mobile menu. The mobile menu scrolls inside itself when it is taller than the screen (from the local working tree)
- Added after testing: when a menu closes on scroll, keyboard focus inside it returns to its button; and the mobile menu overlays the page (`absolute top-full`) instead of pushing the content down, which had shifted the page and swallowed the scroll near the top of a page
- Checked (emulated, production build) at 1280 px, 390x844, and 390x400: open, close, Escape, Tab, link navigation, and a scroll with the menu open, with no console errors. No copy changes

### Session 29 - 2026-12-25 (footer UEI and CAGE Code, FL OSD Veteran CBE)
**Goal:** Add the federal identifiers to the footer and apply Andres's 2026-12-13 decision on the Florida OSD Veteran CBE.

**What was done:**
- Branch `feature/footer-identifiers-cbe` off `origin/main` (`a8390b2`)
- Footer (site-wide): UEI (WRYJB5D4KBA7) and CAGE Code (7ASD1) below NAICS, side by side in the same heading style. Values match both published Capabilities Statement PDFs
- "FL OSD Veteran CBE (pending)" became "FL OSD Veteran CBE" in the footer and Home credential tags. The certification guardrail and HANDOFF.md business facts were updated to match
- CONTENT-INVENTORY.md updated in the same PR

**Decisions made:**
- Florida OSD Veteran CBE is treated as certified (Andres, 2026-12-13, confirmed 2026-12-25); this supersedes the Session 24 "(pending)" decision. FDOT DBE is still pending and not shown
- SAM.gov registration still appears on the Government page only

### Session 30 - 2026-12-30 (home banner)
**Goal:** Replace the home hero banner with "xlSigma banner 2170x360.png", which Andres named the canonical website banner, keeping the feathered edges.

**What was done:**
- Branch `feature/home-banner-2170` off `origin/main` (`a8390b2`)
- New `public/xlsigma-banner-2170x360.png` (byte-identical copy). Same display width (1128 px cap) and same `.banner-mask` feathering on all four edges
- `banner-top` and `banner-bottom` tokens resampled from the new image (#010D14, #010B11)
- `next.config.ts`: `images.qualities` is now [75, 90]. The banner already asked for quality 90, but Next.js 16 allows only 75 by default and was silently using that
- Alt text dropped the SDVOSB sentence because the new artwork no longer shows that line. CONTENT-INVENTORY.md and HANDOFF.md updated to match

**Decisions made:**
- The OG share image is unchanged. The old banner file, `public/xlsigma_banner_260717.jpg`, was deleted on 2026-12-30 with Andres's approval
- Session 29 is the footer entry on `feature/footer-identifiers-cbe`
- Visual check (emulated, production build) at 1440 px (1x and 2x) and 390 px (3x): all four edges fade with no visible seam, no horizontal overflow, no console errors

### Session 32 - 2026-12-31 (Contact form drops confirmed bots)
**Goal:** Close the Session 18 bot-protection trial and apply Andres's 2026-12-30 decision on flagged /contact submissions.

**Trial results (since 2026-12-07, tests excluded; reported by Andres):** 11 submissions
- 6 flagged by both honeypot and botid: 5 gibberish, 1 generic quote request
- 2 flagged by botid only, possibly from a real person
- 3 untagged, all ordinary messages
- No gibberish arrived untagged, and nothing was flagged by the honeypot alone

**What was done:**
- Branch `fix/contact-drop-confirmed-bots` off `origin/main` (`3f8d2b7`)
- `app/api/contact/route.ts`: when both checks flag a submission, the route skips Resend and returns the same 200 success response as a normal submission. It logs only that a submission was dropped and the flag reasons
- Unchanged: single-flag tagging, the BotID fail-open behavior, the Careers route, and all visible copy
- HANDOFF.md Contact Form section and the CONTENT-INVENTORY.md notification email note updated. The trial was removed from Pending
- Preview test results are recorded in the PR

**Decisions made:**
- Drop only when BOTH honeypot and botid flag a submission; one flag alone is still emailed with "[Suspected bot] ". This replaces the original plan to drop every flagged submission

---

## Pending / Future Work

- [ ] Review the DMARC aggregate reports sent to dmarc@xlsigma.com and decide on moving `_dmarc` to `p=quarantine` in 2 to 4 weeks (between 2026-12-14 and 2026-12-28); a DNS change that needs Andres's approval. See HANDOFF.md
- [ ] Add more sessions to this log as work continues
