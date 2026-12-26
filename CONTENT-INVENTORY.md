# CONTENT-INVENTORY

Copy-freeze checkpoint for the `redesign` branch. Text is extracted from the rendered HTML of each route refreshed after the redesign of every page and the addition of `/semantic-to-action` (commit bec1b51 plus later edits), in document order. `{{→ href}}` marks link targets; `[image alt: ...]` marks images; `[placeholder: ...]` marks form placeholders. Headings use `#` levels as rendered. Bullet and chip glyphs are shown as rendered.

Any visible copy change after this point must be an intentional, approved edit. The redesign changes presentation only. The original freeze at commit 567500c is in git history (`git show 43ba77d:CONTENT-INVENTORY.md`). Approved copy edits since then: Who We Are headline (periods removed), Home hero services as a bullet list, Government hero pills removed, Contact (phone, "Call or text:", mailing address, NAICS and certifications removed), Footer (phone, "Call or text:"), Lean Six Sigma visibility Wave 0 + Wave 1 (2026-11-30: Home "What the Research Says" quote cards and "Our Approach" two-path section, Capabilities "AI Opportunity & Value Assessment" section, /semantic-to-action engagement card 01 renamed to "AI Opportunity & Value Assessment", Commercial meta description and intro "reengineer processes" changed to "redesign processes", Contact ?topic=ai-assessment prefill and "AI Assessment | " subject prefix), Lean Six Sigma visibility Wave 2 (2026-12-07: new /lean-six-sigma page, Capabilities Lean Six Sigma row link, Footer "Lean Six Sigma" link, Government past-performance section relabeled as leadership experience), Lean Six Sigma visibility Wave 3 (2026-12-09: /lean-six-sigma expanded with six new or expanded sections, the Semantic-to-Action™ line in Where AI Fits, and the Our Foundation section; the book subtitle is now "What AI Can't Do - and What Only You Can"), site-wide bullet punctuation (2026-12-09: content bullets take no terminal period, by majority; 29 single-sentence bullets on Capabilities, /lean-six-sigma, /semantic-to-action, and Careers lost their final period; 12 multi-sentence bullets on Home, Capabilities, Commercial, Government, /semantic-to-action, and Private AI were rewritten as one sentence each, as Andres approved), header Capabilities menu (2026-12-09: the header has six top-level items, and the four offering pages are grouped under a Capabilities menu with the new labels "Capabilities Overview" and "Lean Six Sigma for the AI Era"; the footer is unchanged), certification list (2026-12-09: FDOT-Certified Small Business added to Footer, Home, and Government; SAM.gov SDB self-certification added to Government only), signature line (2026-12-09: ellipsis after "agent" in all four placements; /semantic-to-action hero set as one line per sentence from 1280 px).

---

## Global: Social share metadata (all pages)

og:site_name: xlSigma
Twitter card: summary_large_image (title and description match the page meta)
Share image: /og/xlsigma-banner-v3.jpg (1200x630), byte-identical copy at app/opengraph-image.jpg
Share image alt: xlSigma gold medallion logo with a blue XL beside the text AI - Automation & Enterprise Knowledge Transformation, Powered by Lean Six Sigma, on a solid navy background.

---

## Global: Structured data (all pages)

Source: `ORGANIZATION_JSON_LD` in app/lib/site.ts, rendered once from app/layout.tsx as a single `application/ld+json` block. Site-wide: every route emits the same record. Machine-readable only, not visible copy. Published fields (no others):
@context: https://schema.org
@type: Organization
@id: https://www.xlsigma.com/#organization
name: xlSigma
legalName: xlSigma LLC
url: https://www.xlsigma.com
logo: https://www.xlsigma.com/medallion.png (public/medallion.png, 512x512 navy-circle medallion)
address: PostalAddress, addressLocality Tampa, addressRegion FL, addressCountry US
sameAs: https://www.linkedin.com/company/xlsigma/
contactPoint is intentionally omitted (info@xlsigma.com is not public in site copy).

---

## Global: Favicon and app icons (all pages)

Source: file conventions in app/ (no `icons` key in layout or metadata). Image only, not visible copy. The master is the gold and navy Medallion, trimmed to the circle so it fills each icon edge to edge. Measured from the files:
- app/favicon.ico: ICO with three PNG frames at 16x16, 32x32, and 48x48 (32 bpp, transparent background), 9,373 bytes.
- app/icon.png: PNG, RGBA, 256x256, transparent corners, 108,452 bytes.
- app/apple-icon.png: PNG, RGB with no alpha channel, 180x180, 144 px Medallion circle (80 percent) centered on a solid navy square #001C3F, 35,365 bytes.
The earlier yellow-disc XL icon (app/icon.png, 700x700) is replaced.

---

## Global: Navigation bar (all pages)


xlSigma {{→ /}} Home{{→ /}} | Capabilities [menu button] | Commercial{{→ /commercial}} | Government{{→ /government-contracting}} | Careers{{→ /careers}} | Contact{{→ /contact}}

Capabilities menu (opens on click, tap, Enter, or Space; the four links, in this order):
- Capabilities Overview{{→ /capabilities}}
- Lean Six Sigma for the AI Era{{→ /lean-six-sigma}}
- Semantic-to-Action™{{→ /semantic-to-action}}
- Private AI{{→ /private-ai}}

Below 768 px: the hamburger button is labeled "Open menu" or "Close menu" (screen readers only). The menu lists the same items in the same order, with Capabilities as an expandable group of the four links above.

---

## Global: Footer (all pages)


[image alt: xlSigma]
xlSigma LLC
Senior-level consulting and technology services for commercial and government clients.
- SDVOSB
- Veteran-Owned SB
- FDOT-Certified SB
- FL OSD Veteran CBE
-
## Navigation
- Home{{→ /}}
- Capabilities{{→ /capabilities}}
- Lean Six Sigma{{→ /lean-six-sigma}}
- Semantic-to-Action™{{→ /semantic-to-action}}
- Private AI{{→ /private-ai}}
- Commercial{{→ /commercial}}
- Government{{→ /government-contracting}}
- Careers{{→ /careers}}
- Contact{{→ /contact}}
## Contact
- Call or text: (813) 539-8229
- Send a Message{{→ /contact}}
## NAICS
541511 | 541512 | 541611 | 541614 | 541618
## UEI
WRYJB5D4KBA7
## CAGE Code
7ASD1
(c) 2026 xlSigma LLC. All rights reserved. Tampa, FL.

---

## Home (`/`)

Meta title: xlSigma | AI-Enabled Operations, Automation & Enterprise Transformation
Meta description: xlSigma helps commercial and government organizations improve performance through Lean Six Sigma, enterprise knowledge and semantic transformation, AI agents, intelligent automation, analytics, and technology-enabled transformation.

[image alt: xlSigma: AI, Automation and Enterprise Knowledge Transformation. Powered by Lean Six Sigma. Service-Disabled Veteran-Owned Small Business, SDVOSB.]
# Senior-Level Consulting for AI-Enabled Operations
- Operationalizing AI
- AI & Intelligent Automation
- Enterprise Knowledge Transformation
- Process Redesign & Optimization
- Lean Six Sigma
- Advanced Analytics
Backed by Fortune 500 experience in transformation and operational excellence
Who We Are
## Operational Excellence Senior Accountable
xlSigma is a management consulting and technology firm built to deliver enterprise-grade expertise with small-firm agility and direct accountability.
You won't be handed off to a junior delivery team. Every engagement is led by senior practitioners and backed by direct principal oversight.
### Leadership Credentials
President MBA, Michigan Ross · BS Electrical Engineering, FIU · Lean Six Sigma Master Black Belt
Chief Growth & Transformation Officer BS Economics and Accounting, Elizabethtown College · Lean Six Sigma Master Black Belt (PwC) · Former Big 4 Strategy Partner · Led $300M CENTCOM enterprise transformation
Chief Technology Officer MS Computer Science, Washington University in St. Louis · 25+ years enterprise software architecture · Azure platform serving 200,000+ users
Core Capabilities
## What We Do
- 01
### Lean Six Sigma / Continuous Improvement
DMAIC-driven transformation led by a certified Master Black Belt.
- 02
### Enterprise Knowledge & Semantic Transformation
AI-ready knowledge and semantic foundations that connect enterprise concepts, institutional knowledge, and system context.
- 03
### AI, Agents & Intelligent Automation
AI agents, RPA, and intelligent automation that orchestrate work, reduce repetitive effort, and operate within defined controls.
- 04
### Data Analytics & KPI Dashboards
Power BI, Tableau, and custom frameworks that turn data into decisions.
View All Capabilities {{→ /capabilities}}
What the Research Says
## AI amplifies the process it is given
Leading research firms and practitioners keep reaching the same conclusion.
- “Agents don't fix workflow flaws; they accentuate them.”
  McKinsey & Company | Stacking the odds: A blueprint for successfully scaling agentic AI{{→ https://www.mckinsey.com/capabilities/operations/our-insights/stacking-the-odds-a-blueprint-for-successfully-scaling-agentic-ai}} (2026)
- “The single most costly mistake in AI deployment is automating a broken process.”
  Bain & Company | Your AI Budget Is Growing. Your Returns Aren't. Here's Why.{{→ https://www.bain.com/insights/your-ai-budget-is-growing-your-returns-arent-heres-why/}} (2026)
- “Leading enterprises don't simply layer agents onto existing workflows. Instead, they redesign processes to leverage the unique strengths of agents.”
  Deloitte | Tech Trends 2026{{→ https://www.deloitte.com/us/en/insights/topics/technology-management/tech-trends/2026/agentic-ai-strategy.html}}
- “When we set out to reinvent how we worked, we didn't layer AI on top of existing systems.”
  IBM | IBM Transformation case study{{→ https://www.ibm.com/case-studies/ibm-transformation}} (2026)
- “Every workaround is a symptom of a process design that does not match operational requirements.” (full-width card beneath the 2x2 grid)
  Ken Feldman, Ph.D., Lean Six Sigma Master Black Belt | Smarter Systems, Same Old Problems{{→ https://www.amazon.com/SMARTER-SYSTEMS-SAME-OLD-PROBLEMS/dp/B0GZ9GTGZ2}} (2026)
[each publication link opens in a new tab and carries screen-reader-only text: (opens in a new tab)]
Quoted from the linked publications. Inclusion does not imply endorsement of xlSigma.
Our Approach
## Automate what's ready. Redesign what isn't.
We don't require process redesign before implementing AI. We bring the expertise to recognize when it matters.
Some workflows are ready for AI today. Others would only run a broken process faster. Our Lean Six Sigma discipline tells the difference, so you get quick wins where they are sound and redesign where it pays.
[diagram text alternative, screen readers only: An AI Opportunity & Value Assessment leads to one of two paths, Automate now or Redesign first. Both lead to measured results.]
AI Opportunity & Value Assessment
Which workflows are ready, and what is each worth?
- Automate now
  The process is sound. Apply AI or automation to the work as it runs today.
- Redesign first
  The process is the problem. Fix the flow, then apply AI where it adds value.
Measured results
Track the outcome and scale what works.
Start with one workflow, a team, a domain, or the whole enterprise.
Start with an AI Opportunity & Value Assessment {{→ /contact?topic=ai-assessment}}What the assessment covers{{→ /capabilities#ai-assessment}}
Our Transformation Architecture
## From Enterprise Meaning to Intelligent Action
AI can access enterprise information without truly understanding how the business works. xlSigma's Semantic-to-Action™ Architecture connects enterprise systems and knowledge to a shared Semantic Foundation, then adds the processes, policies, roles, decision authority, and controls AI needs to operate effectively.
The result is a governed business architecture that allows AI to move beyond isolated tools and begin reasoning across operations and acting within defined boundaries.
We don't start with the AI agent… We model the business the agent must understand.
- Systems & Knowledge
- Semantic Foundation
- Process & Policy
- Role & Authority
- AI & Automation
- Outcomes
Explore the Semantic-to-Action™ Architecture {{→ /semantic-to-action}}
Why xlSigma
## The Engagement Model Makes the Difference
Large firms send senior partners to sell, then deliver with junior staff. xlSigma operates differently. We deliver with senior-level consultants with Principal oversight from day one through final handoff.
- Senior-only delivery teams on every engagement: no juniors, no bench
- Intelligent Workflow Automation
- Full-stack delivery: strategy, design, build, implement, and training
- Strategy Deployment, Process Improvement, Data Analytics, KPI Dashboards
- Leadership: Lean Six Sigma Master Black Belts with Fortune 500 track record / Professional experience across PwC, Accenture, GE, Emerson, IBM, Xerox, Citi, Discover, TD Bank, and Federal Government agencies (second sentence on its own row, same list item)
- SDVOSB
- FDOT-Certified SB
- FL OSD Veteran CBE
-
## Federal Prime Contractor?
xlSigma is a certified SDVOSB, helping prime contractors meet participation goals while delivering senior-led execution.
View Government Contracting Credentials {{→ /government-contracting}}
## Ready to Get Started?
Tell us about your challenge. We will respond within one business day.
Contact Us{{→ /contact}}

---

## Capabilities (`/capabilities`)

Meta title: Capabilities & Semantic-to-Action™ Architecture | xlSigma
Meta description: Explore xlSigma capabilities in Lean Six Sigma, enterprise knowledge and semantic transformation, AI agents and intelligent automation, operating model design, analytics, digital solutions, and federal program support.

[image alt: xlSigma medallion]
What We Deliver
# Core Capabilities
Ten integrated practice areas
delivered by senior-only teams with principal oversight
Every capability is applied through a disciplined Lean Six Sigma lens
Fact-based, waste-eliminating, and built for repeatable results.
Lean Six Sigma DMAIC discipline AI, Agents & Automation Logistics & Supply Chain Knowledge & Semantic Transformation Operating Model & Strategy Deployment Data Analytics KPIs & Dashboards Power BI / Tableau Power Platform EUC App Development Federal Program Perf. Mgmt Agile Delivery & Change Mgmt
How Our Capabilities Work Together
## The xlSigma Semantic-to-Action™ Architecture
xlSigma's capabilities work together through our Semantic-to-Action™ Architecture, a structured approach that transforms fragmented enterprise systems, data, knowledge, processes, rules, and organizational expertise into the business context AI needs to understand, reason, and act.
Rather than deploying AI as another disconnected tool, we build the operational foundation required for trusted, scalable AI-enabled transformation.
Lean Six Sigma provides the transformation discipline.
Semantic-to-Action™ provides the architecture.
- 01
### Enterprise Systems & Knowledge
Data / Documents / Platforms
-
- 02
### Enterprise Semantic Foundation
Meaning / Entities / Relationships
-
- 03
### Process & Policy
Workflows / Rules / Controls
-
- 04
### Role & Authority
Responsibilities / Decisions / Approvals
-
[band, unnumbered, not a list item; aria-label: "Context Services draw on layers 2 to 4 and deliver context to layer 5."]
Context Services
Semantic, operational, and authority context, delivered to AI at runtime
[below xl only, aria-hidden: Serves Layer 5]
-
- 05
### AI Agents & Intelligent Automation
Agents / Orchestration / RPA
-
- 06
### Business Outcomes
Speed / Adaptability / Control
Business Outcomes, formally Outcomes & Measurement in our reference architecture, is where results are measured and fed back so each use case can build on the last. Context Services deliver the context AI needs, at the moment it acts.
We don't start with the AI agent… We model the business the agent must understand.
Domain by domain. Process by process. Outcome by outcome.
Private AI {{→ /private-ai}}
- 01
### Lean Six Sigma / DMAIC / Continuous Improvement
DMAIC-driven process transformation led by a certified Lean Six Sigma Master Black Belt. From rapid kaizen events to enterprise-wide deployment programs, with governance, metrics, and training infrastructure. This is the discipline behind every other capability on this page. Lean Six Sigma for the AI Era{{→ /lean-six-sigma}}
- 02
### AI, Agents & Intelligent Automation
Design and deployment of AI agents, RPA, and intelligent automation solutions that orchestrate work across systems, apply business rules, support human-in-the-loop decisions, and reduce repetitive effort while preserving appropriate controls and oversight.
- 03
### Logistics & Supply Chain
Operational excellence and intelligent automation for fulfillment operations, delivered through process mining and targeted automation.
- 04
### Enterprise Knowledge & Semantic Transformation
Transform fragmented enterprise knowledge, data, processes, and business definitions into structured, AI-ready foundations. xlSigma captures institutional knowledge, creates governed business semantics, maps concepts across systems, and develops the knowledge and semantic models AI needs to understand how the enterprise actually operates.
- 05
### Operating Model Design & Strategy Deployment
Organizational structure, governance design, role clarity, and strategy deployment frameworks (Hoshin Kanri). Bridges the gap between executive strategy and operational execution.
- 06
### Data Analytics, KPI Frameworks & Dashboards
End-to-end analytics: from defining the right KPIs to building the dashboards that drive decisions. Power BI, Tableau, custom Excel-based solutions, with optional integration into your Enterprise IT Systems and tailored to your reporting environment.
- 07
### Power BI, Tableau, Power Platform, Excel/VBA
Deep hands-on expertise across the Microsoft Power Platform and leading BI tools. Build production-ready reports, automated workflows, and data models that non-technical users can own and maintain.
- 08
### End-User Computing (EUC) Application Development
Custom Excel/VBA workbooks, Access or SQL databases, SharePoint solutions, and lightweight Power Apps, purpose-built for specific operational workflows and designed for adoption.
- 09
### Federal Program & Performance Management Support
Program management, performance metrics, and reporting frameworks for federal agency engagements. Experienced supporting DoD and civilian agency programs through prime contractors.
- 10
### Agile Delivery, Change & Stakeholder Management
Agile project delivery that keeps engagements on schedule, combined with structured change management, ensuring that new processes and tools are adopted, not just installed. Stakeholder communication plans, training, and sustainment.
Differentiators
## What Sets xlSigma Apart
These are not marketing claims. They are structural advantages built into how xlSigma operates.
- Senior-only delivery teams on every engagement: no juniors, no bench
- Lean Six Sigma Master Black Belt (rare at small-business scale)
- Full-stack delivery: strategy, design, build, implement, and train
- AI transformation grounded in operational excellence
- Our lean overhead lets us concentrate on top talent and results
Where to Start
## AI Opportunity & Value Assessment
### Who it's for
Commercial and government leaders who want AI to improve how work gets done, whether in one workflow, one team, or a whole domain, and who want to know where to start before committing to a build. It is an optional starting point. If your requirement and business case are already defined, we can begin implementation directly.
### What it examines
Using Lean Six Sigma discipline, we look at how the work actually flows today and where time, cost, and quality are lost. We sort which activities are best served by AI, by conventional automation, by process redesign, or by human judgment. We also look at what your existing technology can already do.
### What you receive
A prioritized set of opportunities. Each one has an estimated operational value, an AI suitability view, and a recommended path: automate now, or redesign first. For each, you also get the minimum technology it needs and the key risks and governance considerations. A sequenced roadmap ties them together.
Discuss an Assessment {{→ /contact?topic=ai-assessment}}
[section anchor: /capabilities#ai-assessment]
## See How These Apply to Your Situation
Every engagement starts with understanding your specific challenge. Let us show you what senior-level delivery looks like in practice.
Contact Us {{→ /contact}}Government Contracting{{→ /government-contracting}}

---

## Semantic-to-Action (`/semantic-to-action`)

Meta title: Semantic-to-Action™ | AI Transformation Architecture | xlSigma
Meta description: xlSigma Semantic-to-Action™ connects enterprise knowledge, processes, policies, decision authority, and AI to turn business understanding into governed action and measurable outcomes.

[image alt: xlSigma medallion]
xlSigma
# Semantic-to-Action™
We don't start with the AI agent… We model the business the agent must understand.
AI can only act effectively when it understands the organization around it.
Semantic-to-Action™ is xlSigma's approach for connecting enterprise knowledge, business processes, policies, decision authority, and AI-enabled automation into a coherent operating architecture.
The goal is not simply better AI.
The goal is better business performance enabled by AI.
Explore the approach below{{→ #problem}}
On this page
- The Problem{{→ #problem}}
- Architecture{{→ #architecture}}
- Context Services{{→ #context-services}}
- Example{{→ #example}}
- How Clients Can Engage{{→ #engage}}
- Why xlSigma{{→ #why-xlsigma}}
The Problem
## AI is advancing faster than most organizations' ability to operationalize it.
Many organizations have valuable data, capable technology, experienced people, documented processes, and growing access to AI.
What they often lack is a common structure connecting them.
- Information is fragmented across systems and documents
- Business terminology varies by function
- Policies are difficult to interpret consistently
- Processes contain unwritten knowledge
- Decision rights may depend on experience rather than explicit rules
Then an AI agent is introduced and expected to understand all of it.
That creates a fundamental problem:
An AI agent cannot reliably operate a business it does not understand.
Simply connecting an AI model to more data does not solve that problem.
The organization itself must become understandable.
The Core Idea
## From semantic understanding to operational action
A traditional semantic layer helps create consistent meaning across enterprise information.
That is important, but xlSigma takes the concept further.
Semantic-to-Action™ connects what the organization knows with how the organization operates.
It establishes the context needed to answer questions such as:
- 01 What does this information mean?
- 02 How are these business concepts related?
- 03 What process applies?
- 04 What policy governs the situation?
- 05 What decision needs to be made?
- 06 Who has authority to make it?
- 07 What can AI recommend?
- 08 What can AI execute?
- 09 When must a human approve or intervene?
- 10 What action should happen next?
- 11 Did that action improve the intended outcome?
The result is a structured path from enterprise meaning to governed action.
Architecture
## The Semantic-to-Action™ Architecture
- 01
### Enterprise Systems & Knowledge
Data / Documents / Platforms
-
- 02
### Enterprise Semantic Foundation
Meaning / Entities / Relationships
-
- 03
### Process & Policy
Workflows / Rules / Controls
-
- 04
### Role & Authority
Responsibilities / Decisions / Approvals
-
[band, unnumbered, not a list item; aria-label: "Context Services draw on layers 2 to 4 and deliver context to layer 5."]
Context Services
Semantic, operational, and authority context, delivered to AI at runtime
[below xl only, aria-hidden: Serves Layer 5]
-
- 05
### AI Agents & Intelligent Automation
Agents / Orchestration / RPA
-
- 06
### Business Outcomes
Speed / Adaptability / Control
Business Outcomes, formally Outcomes & Measurement in our reference architecture, is where results are measured and fed back so each use case can build on the last. Context Services deliver the context AI needs, at the moment it acts.
- 01
### Enterprise Systems & Knowledge
The information the organization already relies on.
Examples
- Enterprise applications
- Databases
- Documents
- Policies
- Procedures
- APIs
- Analytics
- Institutional knowledge
- 02
### Enterprise Semantic Foundation
A shared representation of what the business means.
It connects
- Business entities
- Terminology
- Relationships
- Definitions
- Rules
- Context
- Structured and unstructured knowledge
The objective is not to move everything into one new system.
It is to create enough shared meaning for people, systems, analytics, and AI to operate from a consistent understanding of the enterprise.
- 03
### Process & Policy
Understanding meaning is not enough.
Semantic-to-Action™ also models how work is performed and what governs it:
- Processes
- Workflows
- Business rules
- Policies
- Exceptions
- Controls
- Escalation paths
This converts enterprise knowledge into operational context.
- 04
### Role & Authority
Knowing what should happen does not automatically determine who should do it.
Semantic-to-Action™ explicitly addresses decision rights:
- Who can decide?
- Who can approve?
- What may AI recommend?
- What may AI execute?
- When is human approval required?
- What must be escalated?
This creates the governance needed to move safely from AI assistance toward AI-enabled execution.
- 05
### AI Agents & Intelligent Automation
AI acts on governed context, within defined authority.
Depending on the use case, AI may
- Find
- Interpret
- Analyze
- Recommend
- Coordinate
- Trigger
- Execute
- Monitor
- Escalate
Rather than navigating every system on its own, AI receives the context it needs through Context Services and acts within the authority the business has defined. Automation is introduced where it improves the operating model, not simply where technology makes automation possible.
- 06
### Business Outcomes
Technology only creates value when something important improves.
Semantic-to-Action™ connects AI transformation to measurable outcomes such as
- Cycle time
- Cost
- Quality
- Service
- Capacity
- Compliance
- Risk
- Revenue
- Mission performance
Context Services
## How AI gets the context it needs
AI agents should not have to navigate every database, application, and document repository on their own. Context Services are the governed runtime interface that assembles and delivers the minimum sufficient semantic, operational, and authority context that people, applications, automation, and AI need to interpret, decide, and act consistently.
- ### Semantic context
  What is this, what does it mean, and how is it related?
  Business entities, definitions, relationships, authoritative facts, and the knowledge behind them. Drawn from the Enterprise Semantic Foundation.
- ### Operational context
  What is happening, how is the work supposed to proceed, and what governs it?
  Current process state, applicable policy, business rules, exceptions, controls, and escalation paths. Drawn from Process & Policy.
- ### Authority context
  Who or what is permitted to decide, approve, recommend, execute, or escalate?
  Decision rights, approval thresholds, limits, prohibited actions, and required human approvals. Drawn from Role & Authority.
Delivered context is governed, traceable, version-aware, source-aware, permission-aware, scoped to the situation, and auditable. Only the context the situation requires is delivered.
[always expanded, no drawer] What an actionable context package contains
For a given situation, the package may contain resolved business entities, authoritative facts, relevant relationships, applicable policies, governing rules, current process state, exceptions, controls, authority thresholds, permitted actions, required approvals, supporting evidence, provenance, effective versions, and escalation options.
[callout] Context Services deliver authority context. They do not enforce it on their own. Enforcement happens at the action boundary, where the approval gate, workflow, or target system independently verifies authority before anything is executed. An AI agent is never the sole control on its own authority.
Six conceptual capabilities (not a fixed sequence). Implementations may combine, reorder, or repeat them.
- ### Resolve
  Identify the right customer, case, contract, or asset across systems.
- ### Retrieve
  Locate the authoritative policies, records, and evidence that apply.
- ### Interpret
  Apply shared enterprise meaning so similar terms are not confused.
- ### Determine
  Establish the process, rules, exceptions, and controls that apply.
- ### Authorize
  Establish what the requesting person or agent may do.
- ### Deliver
  Provide the assembled context to the agent, application, workflow, or person.
Illustrative example. All figures and thresholds are fictional.
### In a commercial setting
A customer requests a $475 refund.
1. Resolve: identifies the customer and the order across systems
2. Retrieve: pulls the transaction, contract terms, current refund policy, and evidence
3. Interpret: determines the applicable policy version, jurisdiction, and authoritative sources
4. Determine: evaluates the refund rule against the facts and finds the eligibility conditions met
5. Authorize: with illustrative limits of $50 for the AI agent, $100 for a service representative, and $1,000 for a supervisor, a $475 refund requires human approval
6. Deliver: returns the context package to the AI agent
Result
The agent recognizes the amount exceeds its authority, prepares the evidence, and routes the request to a supervisor. Independently, the refund workflow verifies the approver's authority and blocks any refund above the approver's limit. After approval, the workflow issues the refund, notifies the customer, records the transaction, and measures the outcome.
### In a government setting
An applicant requests a 60-day extension on a filing deadline.
1. Resolve: identifies the applicant and the case across records and case management systems
2. Retrieve: pulls the case file, governing regulation, current extension policy, and documentation
3. Interpret: determines the applicable policy version, program context, and authoritative sources
4. Determine: evaluates the extension rule against the facts and finds the qualifying conditions met
5. Authorize: with illustrative limits of 30 days for an analyst and 90 days for a supervisor, a 60-day extension requires supervisor approval
6. Deliver: returns the context package to the AI agent
Result
The agent assembles the case summary and routes the request to a supervisor. Independently, the case workflow verifies the approver's authority and blocks any extension beyond the approver's limit. After approval, the workflow records the determination, notifies the applicant, and measures timeliness and compliance.
The Difference
## More than a semantic layer
### Traditional Semantic Layer
Primarily helps systems, analytics, and AI understand enterprise information.
Often focuses on
- Common definitions
- Metrics
- Entities and relationships
- Data consistency
- Metadata
- Knowledge representation
- AI grounding
### xlSigma Semantic-to-Action™
Builds on semantic understanding and connects it to the operating model.
Adds
- Business processes
- Policies and rules
- Decisions
- Roles and responsibilities
- Decision authority
- Human and AI boundaries
- Workflow execution
- Controls and escalation
- Measurable operational outcomes
- Context Services that deliver the right context to AI at runtime
- Authority that is enforced where action happens, not left to the agent
Within Semantic-to-Action™, the Enterprise Semantic Foundation makes the business understandable, Context Services make that understanding usable at runtime, and governed AI acts on it within defined authority.
Outcome-Backward
## We start with the outcome, not the technology.
A Semantic-to-Action™ engagement does not begin by asking:
“Where can we deploy AI?”
It begins by asking:
“What needs to materially improve?”
Then we work backward.
-
01 Outcome What business or mission result must improve?
-
02 Action What actions produce that result?
-
03 Decision What decisions determine those actions?
-
04 Authority Who or what should be allowed to make those decisions?
-
05 Process & Policy What workflow, rules, controls, and exceptions govern them?
-
06 Enterprise Meaning What information and context are required to make the decision correctly?
-
07 Technology What combination of data, systems, automation, and AI can best enable it?
Technology becomes an enabler of the operating model, rather than the starting point for redesigning it.
Design principle
## The Principle of Minimum Sufficient Semantics
Model only enough of the enterprise to support the targeted decisions, actions, governance, and outcomes, then reuse and extend that foundation for the next outcome.
Each iteration builds on the last, extending semantic, operational, and authority context across the enterprise one outcome at a time.
Minimum sufficient does not mean minimal effort or reduced rigor. It means the smallest semantic and operational representation that is complete enough to support the intended decisions and actions with the required reliability, governance, context, and measurability.
The same rule applies at runtime. Context Services deliver only the context needed to interpret, decide, and act correctly for the current situation.
Lean Six Sigma Connection
## AI transformation grounded in operational excellence
Lean Six Sigma is xlSigma's transformation discipline. Semantic-to-Action™ is our AI transformation architecture.
Together they connect two questions organizations increasingly need to answer:
How should the work operate?
and
How can AI help it operate better?
xlSigma combines process analysis, performance improvement, semantic architecture, operating-model design, and AI enablement to identify where technology can materially improve performance.
That means AI opportunities are evaluated in the context of:
- Customer and mission value
- Process performance
- Cycle time
- Quality and defects
- Capacity
- Decision latency
- Handoffs
- Controls
- Exceptions
- Risk
- Measurable business outcomes
We are not trying to automate the current process faster. We are determining how the process should work when people, data, automation, and AI can operate together.
Human + AI Operating Model
## Not every decision belongs to an AI agent.
Responsible AI implementation requires more than determining what AI can do.
Organizations must determine what AI should do.
Semantic-to-Action™ helps define operating boundaries such as:
- 01
### AI may inform
Retrieve information, summarize context, surface relevant policies, identify patterns.
- 02
### AI may recommend
Analyze alternatives, prepare recommendations, prioritize work, propose decisions.
- 03
### AI may act within authority
Execute defined actions when conditions and authority thresholds are satisfied.
- 04
### Human approval required
Route consequential, ambiguous, high-risk, or policy-defined decisions for human authorization.
- 05
### Escalation required
Identify conditions where neither routine automation nor normal human decision paths are appropriate.
The objective is not maximum autonomy. It is the right level of autonomy for the business situation.
Example
## What does Semantic-to-Action™ look like in practice?
Imagine a customer service request that requires an exception.
A conventional AI assistant might:
- 1. Find the customer's information,
- 2. Retrieve the applicable policy,
- 3. Summarize the situation,
- 4. Suggest a response.
Useful, but the work still stops with a recommendation.
A Semantic-to-Action™ operating model could understand:
Customer Who is requesting service?
Situation What happened and what business entities are involved?
Policy Which rules govern the request?
Process What workflow applies?
Exception Does this situation fall outside the normal path?
Authority Who may authorize the exception, and within what limits?
AI role May the agent recommend, prepare the case, act within its authority, or escalate?
Action What should happen in the operational system?
Outcome Was the issue resolved faster, at lower cost, with appropriate control?
That is the difference between AI that understands a question / …and an enterprise that can use AI to perform work. (second sentence part on its own line)
Technology Neutrality
## Built around your enterprise, not a predetermined technology stack
The Enterprise Semantic Foundation is a logical capability, not a single database or product. It is logically unified but physically distributed. It contains and connects enterprise meaning across the platforms you already own, while your systems of record remain authoritative. Context Services work the same way, as a logical runtime layer that draws context from wherever it already lives.
Together they are a reference design, not a product. xlSigma specifies the design and guides implementation on your technology stack.
Semantic-to-Action™ is an architecture and transformation approach, not a requirement to replace your existing technology environment.
The Enterprise Semantic Foundation may use capabilities already available within your ecosystem or incorporate technologies such as:
- Knowledge graphs
- Ontologies
- APIs
- Enterprise applications
- Data platforms
- Vector databases
- Document repositories
- Workflow platforms
- AI models
- Agent frameworks
xlSigma helps determine what architecture is appropriate for the business problem.
[drawer, collapsed] What the Enterprise Semantic Foundation is made of
It may physically consist of several components across several platforms. Typical logical components include a business glossary or semantic catalog, a knowledge graph or ontology, entity resolution, metadata and lineage, and a knowledge and document index, along with the mappings that identify the authoritative source for each fact.
[drawer, collapsed] How Context Services are implemented
Illustratively, through combinations of APIs, retrieval, policy and decision services, entity resolution, workflow, and authorization services, built on the technology you already have. No single product is required.
We do not begin with a preferred AI tool and search for somewhere to deploy it.
We begin with the business and determine what technology is required.
How Clients Can Engage
## Start where the business case justifies starting
- 01
### AI Opportunity & Value Assessment
Identify high-value processes and decisions where AI-enabled transformation could materially improve performance.
Potential outputs
- Prioritized opportunities
- Current-state assessment
- AI and automation suitability
- Value hypothesis
- Risk and governance considerations
- Recommended roadmap
- 02
### Domain Semantic Blueprint
Model the knowledge, processes, policies, decisions, roles, and authority required for a defined business domain.
Potential outputs
- Semantic business model
- Process and decision architecture
- Policy mapping
- Authority model
- Source-system mapping
- AI operating boundaries
- 03
### Operational Pilot
Implement Semantic-to-Action™ around a targeted use case and validate value before scaling.
Potential outputs
- Target operating model
- Semantic foundation
- Workflow integration
- AI-enabled decision or action
- Governance controls
- Performance measurement
- 04
### Enterprise Scale
Extend proven patterns across processes, business units, technologies, and AI use cases while establishing appropriate semantic and AI governance.
Why xlSigma
## Business transformation first / Technology where it creates value (no periods; second part on its own line)
AI transformation sits at the intersection of strategy, operations, data, technology, and organizational change.
xlSigma pulls those disciplines together.
Our approach combines:
- Enterprise transformation Design around the operating model and measurable business result.
- Lean Six Sigma discipline Understand how value flows, where performance is lost, and what should change.
- Semantic architecture Create the shared business meaning AI and automation require.
- Process and decision design Connect knowledge to real operational work.
- AI enablement Apply AI where it can improve decisions, execution, and outcomes.
- Governance by design Define authority, controls, human oversight, and escalation as part of the architecture.
The objective is not to add AI to the enterprise. It is to build an enterprise capable of using AI effectively.
## Move from AI experimentation to operational impact.
If your organization is exploring AI but struggling to connect pilots, data, processes, governance, and measurable business value, Semantic-to-Action™ provides a structured path forward.
Let's identify where AI can materially improve how your organization operates.
Talk With xlSigma {{→ /contact}}Explore Our AI & Technology Capabilities{{→ /capabilities}}Private AI{{→ /private-ai}}

---

## Lean Six Sigma for the AI Era (`/lean-six-sigma`)

Added 2026-12-07 (Wave 2 of Lean Six Sigma visibility; copy approved verbatim by Andres in Claude Chat). Expanded 2026-12-09 (Wave 3; copy and layout approved verbatim by Andres in Claude Chat from the review draft "xlSigma Lean Six Sigma for the AI Era - Review Draft.html"). Built on Dr. Ken Feldman's book; his written permission (2026-12-09) covers the named models with chapter credits, the quotes, the cover image, his bio, his name in the Our Foundation headline, the four iSixSigma links, and his statement. Linked from the header Capabilities menu (since 2026-12-09), the Capabilities Lean Six Sigma row, the footer, and the sitemap. Sector-neutral. No before/after workflow diagram: no primary records exist for the change-order project, so only facts already on the Government page are used.

Typography: a non-breaking space joins "Ch." to its number everywhere, and "Level" to "3" in the Ch. 8 quote. `[br md+]` marks a line break shown at 768 px and wider only; below that the text wraps naturally.

Meta title: Lean Six Sigma for the AI Era | xlSigma
Meta description: How xlSigma applies Lean Six Sigma when AI is part of the work: trustworthy evidence, tested change, and controls that keep results in place.

[image alt: xlSigma medallion]
# Lean Six Sigma for the AI Era
AI accelerates analysis. [br md+] xlSigma turns it into verified improvement and sustained performance.
How We Work
Lean Six Sigma is xlSigma's transformation discipline. Semantic-to-Action™ is our AI transformation architecture.
We combine Lean Six Sigma discipline with operational expertise, AI and change leadership to solve material business and mission problems. We establish trustworthy evidence, test causes and interventions with the people who do the work, and build the ownership and control that keep results in place.
Why It Matters More Now
## Faster Analysis Is Not Better Improvement
"AI makes the capable more capable, and it makes the dysfunctional more visibly dysfunctional."
Dr. Ken Feldman
*Smarter Systems, Same Old Problems*, Foreword
AI can find patterns, draft analyses, and flag anomalies in minutes. That speed is real. It does not decide which problem deserves attention, whether the data describes the work accurately, what actually causes a gap, or whether people will adopt a change and keep it. Those questions are where improvement succeeds or fails, and they are the questions Lean Six Sigma exists to answer.
### Speed is not rigor.
Fast analysis can skip the reflection that good decisions need. We protect that time, even when AI compresses the analytical work.
The Speed Trap, Feldman, Ch. 4
### Bad data scales too.
AI absorbs measurement problems instead of flagging them. We verify the evidence before we scale the analysis.
Feldman, Ch. 6
### Culture decides results.
Improvement programs rarely fail for lack of method. They fail on leadership, trust, and ownership, so we design for those from the first day.
Feldman, Ch. 1 and 2
DMAIC
## Five Questions Behind Every Engagement
AI changes the work inside each phase. It does not remove the question each phase exists to answer. At the end of every phase, a sponsor decides whether the evidence is strong enough to move on.
Phase | Before we move on | Where AI helps (column headings at 900 px and wider, hidden from assistive technology; below 900 px each row shows "Before we move on" and "Where AI helps" labels, which are screen-reader-only at 900 px and wider)
1. Define | What outcome matters?
   Before we move on: An agreed problem, a baseline, and a short set of measures drawn from customer or mission requirements, each with a named owner.
   Where AI helps: Synthesizing documents, stakeholder input, and prior analyses.
2. Measure | What evidence can we trust?
   Before we move on: Data checked for accuracy, completeness, consistency, timeliness, and validity, then passed through six measurement gates, including a human sense-check, before it informs a decision.
   Five Dimensions of Data Quality and Six Gates Before You Trust the Model, Feldman, Ch. 6
   Where AI helps: Extracting, reconciling, and profiling data at scale.
3. Analyze | What causes the gap?
   Before we move on: Every AI-identified relationship treated as a hypothesis, screened for reverse causation, confounding, and coincidence, then tested against a walk of the actual process.
   The Three Causal Traps, Feldman, Ch. 5
   Where AI helps: Anomaly detection, pattern finding, process mining, and hypothesis generation.
4. Improve | What change works in practice?
   Before we move on: A pilot with success measures, side-effect measures, and a way back, plus an explicit decision on how much authority any AI receives.
   Where AI helps: Simulating options, decision support, and intelligent automation.
5. Control | Who sustains the result and responds to drift?
   Before we move on: A control plan with all six elements, including a named person, not a role, as its owner, and a response chain that works beyond the dashboard.
   The six-element Control Plan, Feldman, Ch. 8
   Where AI helps: Continuous monitoring, exception detection, and alerts.
A gate can reopen whenever new evidence changes the problem or the explanation. Walking the process with the people who do the work runs from Define through Control.
People and AI
## AI Prepares the Ground. People Make the Call.
We divide the work using Dr. Ken Feldman's Three-Layer Model. AI leads the data layer, people own the judgment layer, and the analysis between them is a genuine collaboration.
[list label: The Three-Layer Model]
- Judgment | People
  Set objectives and values, weigh trade-offs, authorize action, and own the consequences.
- Analysis | Shared
  AI finds patterns and drafts options. People supply context, challenge assumptions, and choose how to verify.
- Data | AI
  Retrieve, reconcile, summarize, and flag anomalies at a scale no team can match.
The Three-Layer Model, Feldman, Ch. 4
### AI works before the meeting. People work in it.
AI prepares the analytical ground. Interpretation, debate, decision, and commitment happen in the room.
Adapted from Feldman, Ch. 9
### We measure time to resolution, not time to detection.
Acting fast on an unverified cause makes the path to a real fix longer.
Adapted from Feldman, Ch. 5
### Autonomy matches consequence.
The more consequential an AI action, the stronger the evidence, the clearer the authority, and the more explicit the human accountability it requires. When AI moves from informing to acting, Semantic-to-Action™{{→ /semantic-to-action}} governs the design.
### Organizing judgment at scale
As AI absorbs more of the analysis, good human judgment becomes the scarce resource. Dr. Feldman calls this the new scarcity: judgment at scale (Ch. 11). We organize it so it can keep pace:
- Decision classes, with evidence requirements proportionate to consequence
- Named owners and clear escalation paths
- Decision records that capture the evidence, the authority used, and the outcome
- Outcome reviews that measure decision quality, not just throughput
Operational Reality
## The Data Shows Where to Look. The Walk Shows What Is There.
Process mining shows the process as systems record it. It misses the handoffs, waiting, workarounds, and judgment calls that never reach a transaction log. Our practitioners walk the process with the people who do the work, following Dr. Feldman's Process Walk Protocol.
### Workarounds are evidence.
Some are waste. Others are improvements the formal process never adopted. We record each one the same way, so the team can tell which is which.
Trigger: What prompts it | Action: What people do | Rationale: Why they do it | Consequence: What it costs or saves
[list label: Process Walk Protocol]
1. Start at the customer, and define what good looks like from there
2. Walk the physical flow of the work, including the waiting
3. Talk to the people doing the work
4. Map every handoff
5. Note the workarounds
6. Compare what we saw with what the AI analysis showed
The Process Walk Protocol and the workaround record, Feldman, Ch. 7
Sustainment
## Monitoring Detects. People Respond.
Improvements fade when detection is automated but response is not. Software can raise the alert. Acknowledging it, investigating, acting, and confirming the fix take people with clear ownership. We design that response before anyone relies on the dashboard.
[list label: Alert-Response Chain] Alert generated | Acknowledged | Investigated | Action taken | Confirmed resolved
The Alert-Response Chain: only the first step is automated. Feldman, Ch. 8
"The gap to Level 3 is organizational, not technical."
Dr. Ken Feldman
*Smarter Systems, Same Old Problems*, Ch. 8
[list label: Sustainability Maturity Model; a rising four-step ladder from 700 px, stacked with Level 4 on top below that]
1 Reactive | No control system. Problems surface when someone complains.
2 Detected | Monitoring is in place, but no structured response follows an alert.
3 Controlled | Monitoring with a structured, owned response. | OUR HANDOVER STANDARD
4 Adaptive | Monitoring with continuous learning that feeds back into the process. | THE PATH WE LEAVE IN PLACE
The Sustainability Maturity Model, Feldman, Ch. 8. Every control plan we hand over names a person, not a role, as its owner.
The Human Conditions
## The Method Is Rarely What Fails
Improvement seldom fails because of the wrong tools. It fails when people cannot challenge a conclusion, when leaders reward good news over accurate news, or when improvement time disappears under operational pressure. AI raises the stakes, because a confident, data-backed output makes dissent harder. We assess these conditions at the start of every engagement and build them throughout.
### Safety to challenge
People can question an analysis, an AI output, or a leader's view without penalty. Every review asks what the analysis might be missing.
### Leaders who model it
Leaders show intellectual humility, reward honest bad news, and meet failure with curiosity before blame.
### Protected improvement time
Process walks, reviews, and reflection are scheduled and are not the first thing cut when operations get busy.
### Skepticism as information
Experienced practitioners' doubts and resistance are investigated as evidence about the system, not managed as obstruction.
### Commitment, not compliance
The people who will run the changed process help diagnose it and decide on it, so the conclusion is theirs.
### Trust as infrastructure
Trust between colleagues, with leadership, and in AI tools is built through consistent behavior and treated as a design concern.
Agreement without challenge is a warning sign, not a success signal.
Informed by Feldman, Ch. 2, 9, and 10, and by Amy Edmondson's research on psychological safety.
## Where AI Fits
We don't require process redesign before implementing AI. [br md+] We bring the expertise to recognize when it matters.
When AI moves from recommending to acting, [br md+] Semantic-to-Action™{{→ /semantic-to-action}} provides the architecture.
Start with an AI Opportunity & Value Assessment {{→ /contact?topic=ai-assessment}}
What the assessment covers {{→ /capabilities#ai-assessment}}
Leadership Experience
150+ days | Under 70 days (visual figure pair; the figures and the arrow between them are hidden from assistive technology)
[sr-only: Change-order cycle time went from 150+ days to under 70 days.]
Change-order cycle time
## Redesigning a Logistics Change-Order Process
Andres Slack, xlSigma's President, redesigned the change-order process for a large logistics program, cutting cycle time from more than 150 days to under 70 days. He paired Lean Six Sigma process redesign with tracking tools built in Excel, SharePoint, and SQL.
Leadership experience, delivered with Calibre Systems Inc. Not an xlSigma LLC engagement.
More leadership experience {{→ /government-contracting#past-performance}}
Our Foundation
## Grounded in Established Practice and the Work of Dr. Ken Feldman
[aside label: A note from our President]
A Note from Our President
I trained under Dr. Ken Feldman. I joined Accenture's highly selective Lean Six Sigma practice in 2008, shortly after Accenture acquired George Group, the firm whose founder wrote the book that brought Lean and Six Sigma together. Every new consultant went through an intensive five-week program that Ken led, so that every client engagement was delivered the same disciplined way. I later earned my Master Black Belt and was certified by Ken.
When Ken turned his attention to AI, his book became the natural foundation for how xlSigma works.
Andres Slack
President, xlSigma LLC
[image alt: Front cover of Smarter Systems, Same Old Problems by Ken Feldman, Ph.D.]{{→ https://www.amazon.com/SMARTER-SYSTEMS-SAME-OLD-PROBLEMS/dp/B0GZ9GTGZ2, new tab, sr-only " (opens in a new tab)"}}
Smarter Systems, Same Old Problems
*What AI Can't Do - and What Only You Can*
Ken Feldman, Ph.D. | 2026
Get the book {{→ https://www.amazon.com/SMARTER-SYSTEMS-SAME-OLD-PROBLEMS/dp/B0GZ9GTGZ2, new tab, sr-only " (opens in a new tab)"}}
Dr. Ken Feldman is a Lean Six Sigma Master Black Belt with more than 45 years of experience in process improvement, training, and coaching across healthcare, banking, manufacturing, and the public sector, including senior roles at GE Capital, Bank of America, Accenture, and Dr Pepper Snapple Group. He holds a Ph.D. in industrial engineering and psychology from the University of Miami.
"Continuous improvement of processes has always been and will always be critical for organizations to survive. AI, properly used and integrated with the PEOPLE in an organization, will be the mechanism for achieving long term success and operational excellence."
Dr. Ken Feldman
The named models on this page come from Dr. Feldman's book and are used with his permission: the Three-Layer Model, the Speed Trap, the Process Walk Protocol and workaround record, the Alert-Response Chain, the Sustainability Maturity Model, and judgment at scale. DMAIC, measurement system analysis, and psychological safety research are established practice. How we combine them, our decision-gate evidence standard, and the integration with Semantic-to-Action™ are xlSigma's own.
Further Reading by Dr. Feldman
[each link opens in a new tab and carries screen-reader-only text: (opens in a new tab)]
- What Continuous Improvement Programs Should Consider as Organizations Embrace AI{{→ https://www.isixsigma.com/artificial-intelligence/what-continuous-improvement-programs-should-consider-as-organizations-embrace-ai/}} iSixSigma
- How AI Can Be Used in the DMAIC Process{{→ https://www.isixsigma.com/artificial-intelligence/how-ai-can-be-used-in-the-dmaic-process/}} iSixSigma
- Can AI Replace Lean Six Sigma Master Black Belts?{{→ https://www.isixsigma.com/artificial-intelligence/can-ai-replace-lean-six-sigma-master-black-belts/}} iSixSigma
- Preparing Your Workforce for the AI Revolution{{→ https://www.isixsigma.com/artificial-intelligence/preparing-your-workforce-for-the-ai-revolution/}} iSixSigma
## Let's examine the system behind your operational challenge.
Contact Us {{→ /contact}}

---

## Private AI (`/private-ai`)

Added 2026-11-04 (approved by Andres, copy verbatim from the approved handoff). Sector-neutral offering page. "Operationalizing AI" in the eyebrow is plain text: the site has no Operationalizing AI page or anchor (it appears only as a Home hero list item).

Meta title: Private AI | Secure, Governed Enterprise AI | xlSigma
Meta description: xlSigma helps organizations put AI to work on sensitive knowledge inside an enterprise-controlled boundary, led by business outcomes and governed by design.

[image alt: xlSigma medallion]
Private AI | A specialization of Operationalizing AI
# Private AI, Governed for Real Work
Some knowledge can't leave your environment. We help you apply AI to it inside a security boundary you control, starting with the work that has to improve and the constraint that requires it.
Discuss your private AI requirements {{→ /contact?topic=private-ai}}
## Start with the constraint, not the hardware
Managed enterprise AI with contractual data protections is often the fastest path, and sometimes the right one. A private deployment earns its cost when a real constraint rules that out. Common examples include:
- Data residency or customer terms that keep information in a defined environment
- Contractual or regulatory boundaries on where sensitive data may be processed
- Isolated networks, disconnected sites or limited connectivity
- Internal policy that restricts which systems may handle proprietary knowledge
Confidentiality alone does not require private deployment. We test that distinction with you before anything is built.
## Business outcomes first. Architecture in proportion.
Lean Six Sigma is xlSigma's transformation discipline.
Semantic-to-Action™ is our AI transformation architecture.
The deployment choice follows the business case, not a vendor catalog.
1. 01
### A measured result.
A named workflow improves against a baseline, such as search time, rework, cycle time or mission performance, and is sustained through a control plan with a named owner.
2. 02
### An objective deployment choice.
Options are compared on capability, risk, lifecycle cost and operational fit. That includes recommending managed AI when it is sufficient.
3. 03
### Defined, enforced authority.
What AI may inform, recommend or do is defined before deployment and enforced by controls outside the AI itself.
4. 04
### A run model decided before build.
Every deployment has a named owner for day-to-day operation before go-live.
## The right boundary for the requirement
Private, on-premises, disconnected and air-gapped are not interchangeable. We help you choose the least complex option that meets your security, reliability and business requirements.
Option | When it fits (table at 768 px and wider; below that, each option is a stacked item with a "When it fits" label)
- Enterprise-managed AI | Existing platforms with contractual protections meet the requirement
- Private or dedicated hosted AI | Isolation and customer control are required, with hosted operations
- On-premises with controlled connectivity | AI runs locally under enterprise administration, with approved external connections
- Disconnected deployment | No routine external connection, with controlled updates and transfers
- Fully air-gapped deployment | A specific isolation requirement and threat model call for verified isolation
## Three ways to engage
Engagements are sized to the problem, from a single workflow to a team, a domain or the enterprise. Each component can be engaged on its own when requirements are already known.
1. 01
### Private AI Assessment.
Define the business outcome and constraints, compare deployment options including managed AI, and build the lifecycle business case and recommendation. The recommendation may be that a private deployment isn't needed.
2. 02
### Secure AI Implementation & Operationalization.
Deploy with qualified specialists, connect governed knowledge sources, redesign the work, and test access controls and acceptance before go-live.
3. 03
### AI Assurance & Lifecycle Optimization.
Run quality evaluations, operational and benefits reviews, and controlled changes after go-live, coordinated with the named operations owner.
## Traceable answers. Enforced access. Owned operations.
Private deployment alone doesn't make AI trustworthy. We design for what has to hold up in daily use:
- Source traceability: answers cite the authoritative source and current version
- Access enforcement: people see only what their permissions allow, and access controls are tested before go-live
- Honest limits: when evidence is missing or conflicting, the system says so or escalates instead of guessing
- Complete data flows: the boundary covers logging, backups, connectors, administration and support, not only where the model runs
## We own the outcome. Specialists deliver the platform.
xlSigma leads the business outcome, functional design, integration coordination, adoption and benefits realization. Qualified specialists deliver infrastructure, AI engineering and security work within scopes you can see. You keep ownership of your data, access decisions and acceptance. Day-to-day operation is assigned to a named owner before go-live, whether that's your IT team, a platform provider or a specialist partner.
## Have knowledge that can't leave your environment?
Tell us about the work you want to improve and the constraint you're working within.
Discuss your private AI requirements {{→ /contact?topic=private-ai}}

---

## Commercial (`/commercial`)

Meta title: Operational Excellence for Commercial Enterprises | xlSigma
Meta description: xlSigma partners with private-sector organizations to redesign processes, deploy AI and intelligent automation, and build enterprise knowledge foundations.

[image alt: xlSigma medallion]
# Operational Excellence for Commercial Enterprises
xlSigma partners with private-sector organizations to redesign processes, deploy AI and intelligent automation, and build the enterprise knowledge foundations that make transformation stick.
Why Commercial Clients Choose xlSigma
## Practitioner-Led Transformation
We bring the same senior-level rigor used across Fortune 500 engagements to organizations of any size, pairing Lean Six Sigma discipline with modern AI and automation capability.
We don't start with the AI agent… We model the business the agent must understand.
- Senior-only delivery teams with Fortune 500 depth: no juniors, no bench
- Lean Six Sigma-led business process redesign that drives measurable cycle-time and cost results
- AI, agents, and intelligent automation deployed on real operational workflows
- Enterprise knowledge and semantic transformation that makes systems and data AI-ready
- Full-stack delivery: strategy, design, build, implementation, and training
Where We Deliver
## Industries We Serve
-
### Financial Services
Banking, KYC, regulatory operations
-
### Healthcare
Clinical & administrative workflows
-
### Manufacturing
Plant operations, quality & supply chain
Manufacturing at xlSigma {{→ /commercial/manufacturing}} (arrow icon hidden from assistive technology; only the Manufacturing card has a link)
## Let's Talk Transformation
Whether you're tackling a single process bottleneck or an enterprise-wide transformation, xlSigma is ready to engage.
Start the Conversation {{→ /contact}}

---

## Manufacturing (`/commercial/manufacturing`)

Added 2026-12-10 (approved by Andres, copy verbatim from the approved handoff). Commercial audience page for industrial technology and discrete manufacturing. Reached from the Commercial "Industries We Serve" Manufacturing card; no header or footer link. Army depots and arsenals stay on the Government page. Emerson, Alco Controls, Liebert, and GE appear only in the Leadership Experience section.

Meta title: AI-Enabled Operations for Industrial Manufacturers | xlSigma
Meta description: xlSigma helps industrial and discrete manufacturers turn AI, automation, and Lean Six Sigma into measured, sustained operational results.

[image alt: xlSigma medallion]
# AI-Enabled Operations for Industrial Manufacturers
We help manufacturers turn AI and automation into measured, sustained gains on the plant floor and in the operations behind it. Our work is grounded in Lean Six Sigma and led by a Master Black Belt with multi-plant quality leadership experience.
The Challenge
## AI pilots are easy to start. Results are hard to keep.
Manufacturers are not short on AI pilots. What they lack is the discipline that turns a pilot into a lasting result: a clear baseline, a measured gain, and a control plan that holds after the project team moves on. Lean Six Sigma calls this the Control phase, and it is the step AI programs most often skip. It is where we start.
Where We Focus
## Industrial Technology and Discrete Manufacturing
-
### Industrial Automation & Controls
Controls, instrumentation, and automation equipment
-
### HVAC, Refrigeration & Building Technology
Climate, refrigeration, and building systems
-
### Data Center Power & Cooling
Critical power and thermal management
-
### Aerospace & Defense Manufacturing
Mission-critical production for defense programs
Supporting a federal depot, arsenal, or prime contract? See Government Contracting{{→ /government-contracting}}
What We Improve
## Operational Problems Worth Solving
- Quality and defect reduction, from incoming material to final test
- Throughput and capacity without adding headcount or floor space
- Supply chain and materials exceptions that stall production
- Engineering change and new product introduction cycle times
- Field service and project execution performance
- Back-office integration after acquisitions
- Capturing the know-how of experienced operators and engineers before it walks out the door
How We Engage
## Start with one workflow
Most engagements begin with an AI Opportunity & Value Assessment, scoped to one workflow and one operations leader. We look at how the work flows today, where time, cost, and quality are lost, and which steps are ready to automate now and which need redesign first. You leave with a prioritized, sequenced plan tied to measurable results.
Start with an AI Opportunity & Value Assessment {{→ /contact?topic=ai-assessment}}
What the assessment covers {{→ /capabilities#ai-assessment}}
Leadership Experience
10 plants | 4 countries (visual figure pair, stacked; hidden from assistive technology)
[sr-only: Quality leadership across 10 plants in 4 countries.]
## Quality Leadership Across Two Manufacturing Divisions
Andres Slack, xlSigma's President, led quality assurance for 10 manufacturing plants across two divisions of Emerson, Alco Controls and Liebert, with plants in the United States, Mexico, Germany, and the Czech Republic. Before that, at GE, he worked in technical marketing, as the link between manufacturing and sales. A Lean Six Sigma Master Black Belt, he has facilitated more than 20 Kaizen events over his career.
Leadership experience. Not an xlSigma LLC engagement.
More leadership experience {{→ /government-contracting#past-performance}}
## Let's start with the workflow behind your next operating target.
Whether it is a quality problem, a throughput constraint, or an AI pilot that has not paid off, we will help you find where to start.
Start the Conversation {{→ /contact}}

---

## Government Contracting (`/government-contracting`)

Meta title: SDVOSB Subcontracting Partner | xlSigma
Meta description: xlSigma, a Service-Disabled Veteran-Owned Small Business, helps federal primes meet SDVOSB participation goals with senior consulting and technology talent.

[image alt: xlSigma medallion]
# Your Trusted SDVOSB Subcontracting Partner
xlSigma helps federal prime contractors meet small-business SDVOSB participation goals while delivering senior-level consulting and technology capabilities, led by senior leaders with hands-on federal program delivery experience.
Small Business Credits
## Service-Disabled Veteran-Owned Small Business
-
SDVOSB
Service-Disabled Veteran-Owned
-
VOSB
Veteran-Owned Small Business
-
SDB
Small Disadvantaged Business, SAM.gov self-certified
-
FDOT
Certified Small Business
-
SAM.gov
Active Registration
Value to Prime Contractors
## Why Primes Choose xlSigma
We understand the prime-sub relationship. xlSigma integrates seamlessly into your delivery model, providing certified small-business credits, senior technical talent, and zero ramp-up time.
- Satisfies SDVOSB small-business participation goals
- Delivers senior-level execution that hits the ground running with no ramp-up
- Fills capability gaps in operations excellence, process improvement, automation, and analytics
- Augments proposal teams with differentiated technical content
- Scales engagement size to fit subcontract scope and timeline
Leadership Experience
## Selected Experience of Our Leaders
Engagements delivered by xlSigma's leaders. Work done with a prior employer is noted on each entry.
-
### U.S. Army / ARCENT
Reengineered LOGCAP logistics change-order process in the Afghanistan theater (with Calibre Systems Inc.). Cut cycle time from 150+ days to under 70 days. Built supporting EUC tools (Excel, SharePoint, SQL database).
- Business Process Redesign
- EUC Tools
- DoD
-
### CENTCOM / DoD
Developed alternate land-routes logistics for the drawdown (retrograde) in the Afghanistan theater (with Calibre Systems Inc.). A risk-mitigation imperative in case Pakistan closed access to the sea. Designed a stochastic multi-node network-flow optimizer to minimize cost/time/risk while maximizing throughput, safety, and adherence to timelines, subject to constraints.
- Logistics
- Data Analytics
- DoD
-
### U.S. Army / DoD
Designed and deployed IT infrastructure for reporting the location of 90,000+ shipping containers across the war theater in preparation for drawdown (retrograde), with Calibre Systems Inc. Reduced errors 80%+ and accelerated reporting cycle time 4x (raw data intake, cleansing, rationalization, transformations, back-end database, and reporting functionality).
- Data Analytics
- Database Design
- DoD
-
### U.S. Postal Service
Enterprise Lean Six Sigma deployment. Built governance, metrics capture and reporting, IT enablement and infrastructure for project management and training (with Accenture).
- Lean Six Sigma
- Enterprise Deployment
- Federal
-
### Top-Tier Financial Institutions
Designed and deployed AI/RPA solutions automating bank operations such as paper check processing, invoicing, and KYC process (with Citi, Discover, and TD Bank). Supported regulatory consent-order remediation through process and data diagnostics.
- AI/RPA
- Regulatory Compliance
- KYC
- Financial Services
-
### CENTCOM Enterprise Transformation / DoD
Led a $300M enterprise-wide Lean Six Sigma transformation initiative across CENTCOM theater operations (with Calibre Systems Inc.). Directed 23 Master/Black Belts to drive theater-wide readiness, operational alignment, and Warfighter protection outcomes.
- Enterprise Transformation
- Lean Six Sigma
- DoD
-
### U.S. Forces-Afghanistan / DoD
Supported the initial standup of the U.S. Forces-Afghanistan Fusion Cell (with Calibre Systems Inc.). Built foundational business-process design mapping PBUSE and SARSS/SASSY logistics systems, identifying data sources and owners, establishing collection frequencies, and aligning reporting outputs with the commander's information requirements.
- Business Process Redesign
- Data Analytics
- DoD
-
### USF Health
Process improvement and workflow automation supporting the referral process for BRIDGE Clinic operations.
- Healthcare
- Process Improvement
- Workflow Automation
Who We Support
## Agencies & Mission Areas
-
### Department of War
Combatant commands & theater support operations
-
### U.S. Army
Logistics, sustainment & retrograde
-
### Federal Civilian
Enterprise Lean Six Sigma deployment
-
### Public Health
Process improvement, workflow automation
PHAB assessment
NAICS Codes
## Registered Capabilities
- 541511 Custom Computer Programming Services
- 541512 Computer Systems Design Services
- 541611 Administrative Management Consulting
- 541614 Process, Distribution & Logistics Consulting
- 541618 Other Management Consulting Services
## Let's Talk Teaming
Whether you need a compliant subcontractor for an active bid or a long-term teaming partner, xlSigma is ready to engage.
Start the Conversation {{→ /contact}}

---

## Careers (`/careers`)

Meta title: Join Our Talent Community | xlSigma
Meta description: Join the xlSigma talent community of senior consultants and subject-matter experts for project-based work in operational excellence, AI, and automation.

[image alt: xlSigma medallion]
Opportunities
# Join Our Talent Community
Senior consultants and subject-matter experts
who deliver measurable operational results.
## Talent Community Opportunity
By applying, you are expressing interest in joining our network of trusted consultants and subject-matter experts who may partner with us on a contract basis when client project needs arise.
This is not an immediate or guaranteed opening. Engagements are project-based, and xlSigma will reach out when an opportunity aligns with your experience, availability, location, and client requirements.
## Company Description
xlSigma LLC is a management consulting firm that delivers solutions at the intersection of operational excellence, AI, automation, enterprise knowledge transformation, IT, and Lean Six Sigma.
We help private-sector and government organizations improve performance by integrating AI, automation, knowledge management, and Lean Six Sigma into core operations. Our core capabilities include process optimization, AI/RPA-enabled automation, enterprise knowledge management, technology-enabled transformation, KPI and management dashboards, and operational performance improvement.
xlSigma serves clients across industries including manufacturing, healthcare, financial services, and government. Engagements are led by principals with backgrounds at organizations such as Accenture, IBM, GE, Emerson, TD Bank, and Citi.
Headquartered in the Greater Tampa Bay Area, xlSigma serves commercial clients directly and partners with federal prime contractors as a strategic subcontracting partner. The firm is building a talent pool of senior consultants, subject-matter experts, and delivery practitioners who can support high-impact transformation, automation, process improvement, and knowledge-management initiatives.
xlSigma is especially interested in experienced consultants who bring practical delivery expertise, client-facing judgment, and the ability to convert strategy into measurable operational results.
## Senior Management Consultant / SME | Talent Pool
The Senior Management Consultant / SME is a senior practitioner role for future project-based engagements, as client needs, prime-contractor teaming opportunities, and government or commercial work develop. Engagements may be full-time or part-time for their duration, and remote, hybrid, or on-site at client locations.
This role is responsible for leading or supporting consulting engagements that diagnose client challenges and design practical, data-driven solutions integrating AI, automation, Lean Six Sigma, and operational excellence methods. Depending on the engagement, the Senior Management Consultant may serve as an engagement lead, workstream lead, subject-matter expert, or specialized delivery practitioner.
Day-to-day activities may include conducting assessments and analyses, mapping and optimizing business processes, facilitating workshops with client leadership and cross-functional teams, and preparing clear, actionable deliverables such as roadmaps, business cases, operating models, requirements documents, and performance dashboards.
The Senior Management Consultant will collaborate with technical and business stakeholders, mentor project team members, and help build reusable frameworks, tools, and methodologies that support xlSigma's service offerings. This role may also contribute to business development efforts by supporting proposals, participating in client presentations, and identifying opportunities to expand engagement scope and impact.
## Qualifications
- Typically 10 or more years of professional experience, including significant time in management consulting, process improvement, or transformation delivery roles
- Strong analytical skills with the ability to interpret complex data, develop insights, and translate findings into practical recommendations
- Demonstrated expertise in management consulting or internal consulting and transformation roles, including client-facing leadership, engagement delivery, and stakeholder management
- Experience in finance-related analysis, such as building business cases, ROI models, and cost-benefit analyses to support transformation initiatives
- Expertise in business process design and improvement, including current-state / future-state process mapping, performance measurement, and application of Lean Six Sigma methods
- Solid understanding of AI, automation, and RPA concepts and their application in operational and process improvement contexts, including the ability to develop benefit, cost, and risk analyses and define detailed requirements for SMEs who design or implement technical AI/automation/RPA solutions
- Proven track record leading or supporting projects in one or more domains such as manufacturing, healthcare, financial services, IT, or government programs
- Excellent communication, presentation, and facilitation skills, with the ability to work collaboratively with senior leadership and diverse cross-functional teams
- Advanced degree and professional certifications, such as MBA, Lean Six Sigma Master Black Belt, PMP, or related credentials, are a plus
## Engagement Terms and Vetting
Talent community members are engaged as independent contractors (1099) on a project-by-project basis. Joining the talent community is not an offer of employment.
Many federal engagements require U.S. citizenship, and some require the ability to obtain and maintain a security clearance. We match practitioners to engagements based on these client and prime-contractor requirements.
Our vetting process includes a resume and credential review, an interview with an xlSigma principal, professional reference checks, and verification of certifications. Practitioners who complete vetting sign an independent contractor agreement and a nondisclosure agreement before being proposed for client work. We will not include your resume in any proposal without your written consent.
Apply Now
## Submit Your Interest
Full Name *
[placeholder: Jane Smith]
Email *
[placeholder: jane@company.com]
Phone *
[placeholder: (555) 123-4567]
LinkedIn (optional)
linkedin.com/in/ [placeholder: yourname]
Area of Expertise / Certifications (optional)
[placeholder: e.g. Lean Six Sigma MBB, PMP, RPA, Power BI...]
Message / Cover Note (optional)
[placeholder: Tell us about your background, availability, or the type of work you are interested in...]
Resume * PDF, DOC, or DOCX · max 5 MB
Click to upload
Submit Application

---

## Contact (`/contact`)

Meta title: Contact | xlSigma
Meta description: Tell xlSigma about your operational, automation, or AI challenge. Call, text, or send a message and we respond within one business day.

[image alt: xlSigma medallion]
Reach Out
# Contact xlSigma
Tell us about your challenge.
We respond within one business day.
Full Name *
[placeholder: Jane Smith]
Company *
[placeholder: Acme Corp]
Email *
[placeholder: jane@company.com]
Phone (optional)
[placeholder: (555) 123-4567]
Message *
[placeholder: Describe your challenge or what you are looking for...]
[prefill when the URL has ?topic=private-ai (added 2026-11-04), editable: I'd like to discuss our private AI requirements.]
[prefill when the URL has ?topic=ai-assessment (added 2026-11-30), editable: We'd like to discuss an AI Opportunity & Value Assessment.]
[honeypot field, never visible (added 2026-12-07): label "Website", positioned off-screen, aria-hidden, out of the Tab order]
Send Message
Notification email subject (not visible on the site): "New Contact Form Submission | {name}", prefixed with "Private AI | " when the topic is private-ai and with "AI Assessment | " when the topic is ai-assessment. Other topic values are ignored. During the bot-protection trial a flagged submission adds "[Suspected bot] " before any topic prefix, and the email body gets a "Flag reason" row (honeypot, botid, or both).
## Contact Information
- Call or text:
- (813) 539-8229
## Mailing Address
4522 W Village Dr
Unit #1563
Tampa, FL 33624

---

## Unlisted: Wealth Integration Assessment (`/case-studies/wealth-integration-assessment`)

Static page, not a Next.js route. Not in the navbar, footer, `PUBLIC_PATHS`, or the sitemap; `noindex, nofollow`. It was written for a specific prospect, so it must not read as a public site page. The full page copy is frozen in `public/case-studies/wealth-integration-assessment.html`, which is the verbatim source for this page; it is not duplicated here.

Meta title: Wealth Integration Assessment
Meta description: Anonymized case study: an end-to-end wealth management strategy assessment, from business question to a risk-weighted roadmap.
Added by the site wrapper (not case-study copy): a small "xlsigma.com" text link at the top of the page, pointing to `/`.
Flag: the byline names Andres Slack and xlSigma LLC. This is original case-study copy and was not edited.
Change (2026-12-09, approved by Andres): the audience note no longer names Business Talent Group (BTG). Its first paragraph ("Prepared for Business Talent Group (BTG) ...") and the HTML comment above it were removed, and "the kind of deliverable that role calls for..." became "the kind of deliverable a senior data and analytics engagement calls for...".

---

## Unlisted: Capabilities Statements (PDF, added 2026-12-09)

Static files, not pages. Not linked from the navbar, footer, or any page; not in `PUBLIC_PATHS` or the sitemap. The copy lives in the PDFs and their Word masters (OneDrive xlCapabilities folder) and is not duplicated here. The name is always "Capabilities Statement".

- Commercial: `/docs/xlsigma-capabilities-statement.pdf`, from `xlSigma_Commercial_Capabilities_Statement_261209.pdf` (2 pages, "Rev Dec 2026"). Document title "xlSigma Capabilities Statement".
- Federal: `/docs/xlsigma-federal-capabilities-statement.pdf`, from `xlSigma_Federal_Capabilities_Statement_261209.pdf` (1 page, "Rev Dec 2026"). Document title "xlSigma Federal Capabilities Statement".

Approved by Andres on 2026-12-09, where the PDFs differ from site copy rules:
- The federal statement uses (703) 969-8177 on purpose (DC-metro signal for federal buyers); the commercial statement uses (813) 539-8229.
- The commercial statement keeps "Minority-Owned (Hispanic American, self-certified)". The site rule against minority-owned references covers page copy; these PDFs are not linked from any page.
- The federal statement keeps "FDOT-Certified Small Business"; both keep the SAM.gov SDB self-certification.
- The federal statement keeps the en dash after the "EXECUTIVE LEADERSHIP" heading ("... all three principals previously held Secret clearances").

---

## Flags (observed, not changed)

These conflict with, or sit near, the project constraints. Nothing here was edited.

1. The signature line "We don't start with the AI agent… We model the business the agent must understand." appears on Home (teaser), Capabilities, Commercial, and the `/semantic-to-action` hero. This is approved.

## Resolved

- Government past performance, U.S. Army / DoD entry: added the missing opening parenthesis before "Raw data intake" so the closing one matches.
- Footer copyright line keeps "Tampa, FL." (approved); it is consistent with the Contact mailing address.
- Home "Why xlSigma" list: "Workflow Automation" and "Full-stack delivery: ..." split into two bullets; "Bilingual delivery: English, Spanish" removed from Home (it remains on Capabilities).
- "SAM.gov Registered" now appears only on the Government page (the SAM.gov / Active Registration card). Removed from the Home federal section and the Footer.
- NAICS 541512 removed from the Footer and the Government list. Approved codes: 541511, 541611, 541614, 541618. Update 2026-10-02: 541512 (Computer Systems Design Services) re-added to the Footer and the Government list at Andres's direction; approved codes are now 541511, 541512, 541611, 541614, 541618.
- Minority-owned wording removed from `HANDOFF.md`.
- Em dashes removed from Careers copy, API email templates, and code comments.
- Spacing and punctuation fixed in Government past performance ("theater (with", "(retrograde). (with", "KYC process. Supported").
- 2026-11-23, Government grammar pass (approved by Andres): "(retrograde), with Calibre Systems Inc."; no period after "4x"; "x4" became "4x"; "draw-down" became "drawdown"; "raw data" lowercase; "the Afghanistan theater" (ARCENT); "A risk-mitigation imperative in case Pakistan closed access to the sea."; "Designed a stochastic multi-node network-flow optimizer"; duplicate "(with Calibre Systems)" removed; "the referral process for BRIDGE Clinic operations"; Public Health card period removed; "no ramp-up... Hit the ground running".
- Hardcoded `#B8820A` in the careers email template replaced with `#8A6A1F`.
- Stale contact-form checkbox section removed from `HANDOFF.md`.
- 2026-12-10, Home hero service list (approved by Andres): "Business Process Redesign" became "Process Redesign & Optimization". Six bullets, order unchanged; the Government project tags keep "Business Process Redesign".
- 2026-12-10, Manufacturing page and Commercial card (approved by Andres): new page `/commercial/manufacturing` (six sections, in the sitemap, no header or footer link). The Commercial Manufacturing card subtitle "Operations & supply chain" became "Plant operations, quality & supply chain", with a "Manufacturing at xlSigma" link to the new page. Commercial metadata unchanged. Alco Controls and Liebert are named in the new page's Leadership Experience section only.
