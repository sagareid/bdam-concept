import type { Need, Pillar, PlanStep, WhyStat } from './types';

export const whyLede = 'This role sits where engineering, data science, business and product meet. I’ve worked in each of them, and in marketing transformation, which is the blend a platform like this needs.';

export const pillars: Pillar[] = [
  {
    title: 'Product management',
    role: 'Management Consultant, Accenture Strategy & Consulting (July 2024–present)',
    points: [
      'Took a GenAI market research solution to pilot: wrote the PRDs, led product discovery, and aligned engineering, data science and business on scope, success metrics and a GTM roadmap. Users reported 15–20% time saved.',
      'Built a joint product strategy across Microsoft’s and Accenture’s MarTech portfolio, using user research and a desirability, feasibility and value framework to prioritise.',
      'Shaped an internal agentic marketplace: scope, use cases and a framework for future automation.',
    ],
  },
  {
    title: 'Marketing transformation',
    role: 'CRM and campaign performance work at Accenture, plus MarTech portfolio strategy',
    points: [
      'Led campaign performance strategy for CRM programmes reaching 1M users: offer constructs, A/B tests, and SQL and Monte Carlo forecasts. Conversions rose 8% and customer reactivation 3%.',
      'Owned the end-to-end design and rollout of a CRM performance measurement framework: reusable SQL tables from messy data, plus engagement, AOV and lifecycle metrics.',
      'Built a marketing analytics workflow that evaluates creative performance and target vs. control groups.',
    ],
  },
  {
    title: 'Data science and AI',
    role: 'Senior Associate Consultant, Infosys (May 2022–July 2024)',
    points: [
      'Shaped a GenAI migration platform piloted with clients, with an LLM-as-a-judge evaluation framework and a composite quality score.',
      'Built a transformer-based pilot that finds video clips from a text query for an e-commerce client. That’s multimodal search, the core of this concept.',
      'Led product development of an LLM fine-tuning data tool: roadmap, stakeholder alignment and API integrations.',
    ],
  },
  {
    title: 'Engineering',
    role: 'Robotics Engineer, Perception, Drishti Works (Nov 2017–Jan 2021)',
    points: [
      'Trained an unsupervised model to identify objects from scene geometry for warehouse robots.',
      'Built a 3D tracking application with computer vision.',
      'Still builds hands-on in Python and with Claude Code, Cursor and Lovable, including this page.',
    ],
  },
];

export const whyStats: WhyStat[] = [
  { prefix: '15–', from: 15, value: 20, suffix: '%', label: 'time saved reported by users of the GenAI market research pilot' },
  { prefix: '+', value: 8, suffix: '%', label: 'conversions from the CRM campaign strategy (programmes reaching 1M users)' },
  { prefix: '+', value: 3, suffix: '%', label: 'customer reactivation' },
  { value: 7, suffix: ' years', label: 'across product, AI, data science and engineering' },
];

export const whyStatsCaption = 'Results as reported on projects I led or contributed to. Champion of the Quarter, Accenture (2026). MBA (PGPEM), IIM Bangalore (2023–25).';

export const blend = {
  lead: 'The blend:',
  body: 'I can talk model accuracy with data scientists, integration design with engineers, business cases with senior leaders and workflows with librarians and legal, then turn all of it into a prioritised roadmap.',
};

// Added by the user after the brief (2026-12-20): what the role needs, with evidence. Draws only on the pillars above.
export const needsIntro = 'Open a need to see the evidence.';

export const needs: Need[] = [
  { need: 'Turning messy content into structure people can trust', skill: 'I design data models and taxonomies that make scattered information findable and reliable.', shown: ['Standardised fine-tuning data for an LLM tool so different teams’ inputs followed one structure.', 'Turned messy CRM data into reusable tables with clear definitions for engagement, order value and lifecycle stage.'], forBdam: 'A metadata and rights model the DAM librarian can govern, with consumer colorway names, expiry and AI-edit type as structured fields, not free text.' },
  { need: 'AI-enabled discovery that people actually use', skill: 'I take AI from demo to something people rely on, and I measure whether they do.', shown: ['Built a pilot that finds video clips from a plain-language query for an e-commerce client, which is multimodal search.', 'Took a GenAI research tool to pilot, where users reported 15–20% time saved.'], forBdam: 'Search that understands “woman running, city, evening, black leggings” as well as style codes, judged on search success and time to find.' },
  { need: 'Knowing when AI output is good enough to trust', skill: 'I set quality bars for AI and build the checks that enforce them.', shown: ['Designed an LLM-as-a-judge evaluation with a composite quality score for a GenAI platform piloted with clients.', 'Trained and evaluated computer vision models in production robotics.'], forBdam: 'Agreed accuracy targets for AI tagging and contract extraction, tested before each release, so a wrong “cleared” never ships.' },
  { need: 'Integrations across platforms', skill: 'I shape how systems connect so the product works end to end, not just inside one tool.', shown: ['Defined the API integrations for data ingestion on an LLM data tool.', 'Built hands-on with an engineering background, so I can work through integration design with engineers in their terms.'], forBdam: 'Nuxeo, Figma, Snowflake and the CDN working as one flow, with predictable APIs where rules must hold and MCP where agents need to reason.' },
  { need: 'Owning the backlog and roadmap', skill: 'I turn ambiguous ideas into scoped, sequenced products with clear success measures.', shown: ['Wrote the PRDs and led discovery for a GenAI pilot, agreeing scope, metrics and a go-to-market roadmap.', 'Scoped an internal agentic marketplace from ideation to use cases and an automation framework.'], forBdam: 'A backlog where every release has a measurable outcome and a tolerance limit, and a Q1 that ships on Nuxeo as it is today.' },
  { need: 'Prioritising with evidence', skill: 'I decide what to build from user research and data, and I can explain why.', shown: ['Prioritised a joint MarTech product strategy for two global companies using user research and a desirability, feasibility and value framework.', 'Designed A/B tests and Monte Carlo forecasts for CRM programmes reaching 1M users, which lifted conversions 8% and reactivation 3%.'], forBdam: 'Trade-offs made on value, feasibility, effort and risk, the posting’s own criteria, and shown openly to stakeholders.' },
  { need: 'Leading across Brand, Creative, Legal, Data and Technology', skill: 'I align groups with different goals around one plan.', shown: ['Brought engineering, data science and business stakeholders onto one scope and set of metrics for a GenAI pilot.', 'Consulting roles at Accenture and Infosys built around aligning senior stakeholders across business and technology.'], forBdam: 'Legal agrees the rights policy, Brand owns the guidelines, Technology owns the integrations, and the backlog reflects all of them.' },
  { need: 'Measuring outcomes, not output', skill: 'I define the metrics that show whether a product works, then build the means to track them.', shown: ['Designed and rolled out a CRM performance measurement framework end to end.', 'Built a marketing analytics workflow that compares target and control groups and evaluates creative performance.'], forBdam: 'Baselines for adoption, search success, time to find, reuse, metadata quality, workflow completion and reliability, plus wrong-clear and wrong-block rates.' },
];

export const plan90Caption = 'Each release moves ahead only when it meets its agreed metrics and tolerance limits.';

export const plan90: PlanStep[] = [
  { day: 30, title: 'Discover and plan', points: ['Learn bDAM’s current state and its integrations with Figma, Snowflake and the CDNs.', 'User discovery with librarians, creatives, marketers, e-commerce and legal.', 'Baseline time to find, search success and metadata quality.', 'Build the roadmap and implementation plan with risks, implications, target metrics and tolerance limits for each release.'] },
  { day: 60, title: 'Validate and build the ontology', points: ['Validate the plan with engineering, data science and Legal, including feasibility and the Agent Mesh vs in-house decision, and adjust it.', 'Develop the apparel ontology with the librarians.', 'Upload the ontology to Hyland Nuxeo.', 'Launch the SharePoint connectors, so Agent Mesh or the in-house orchestrator can reach the legal contracts and information held there.'] },
  { day: 90, title: 'Pilot and launch search', points: ['Develop the search function with the end-to-end content supply chain team.', 'Run a pilot and assess it against the baseline and agreed metrics.', 'Then run UAT with business users, respecting their time.', 'Launch to other users, with persona-based training and a champion in each region.', 'Build user feedback into the next releases, and share outcomes and risks in a monthly leadership readout.'] },
];
