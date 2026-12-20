import type { Need, Pillar, PlanStep, WhyStat } from './types';

export const whyLede = "This role sits where engineering, data science, business and product meet. I've worked in each of them, and in marketing transformation, which is the blend a platform like this needs.";

export const pillars: Pillar[] = [
  {
    title: 'Product management',
    role: 'Management Consultant, Accenture Strategy & Consulting (July 2024–present)',
    points: [
      'Took a GenAI market research solution to pilot: wrote the PRDs, led product discovery, and aligned engineering, data science and business on scope, success metrics and a GTM roadmap. Users reported 15–20% time saved.',
      "Built a joint product strategy across Microsoft's and Accenture's MarTech portfolio, using user research and a desirability, feasibility and value framework to prioritise.",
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
      "Built a transformer-based pilot that finds video clips from a text query for an e-commerce client. That's multimodal search, the core of this concept.",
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
  { prefix: '15–', value: 20, suffix: '%', label: 'time saved reported by users of the GenAI market research pilot' },
  { prefix: '+', value: 8, suffix: '%', label: 'conversions from the CRM campaign strategy (programmes reaching 1M users)' },
  { prefix: '+', value: 3, suffix: '%', label: 'customer reactivation' },
  { value: 7, suffix: ' years', label: 'across product, AI, data science and engineering' },
];

export const whyStatsCaption = 'Results as reported on projects I led or contributed to. Champion of the Quarter, Accenture (2026). MBA (PGPEM), IIM Bangalore (2023–25).';

export const blend = {
  lead: 'The blend:',
  body: 'I can talk model accuracy with data scientists, integration design with engineers, business cases with senior leaders and workflows with librarians and legal, then turn all of it into a prioritised roadmap.',
};

// The spec names each need; the evidence lines draw only on the pillars above and this concept.
export const needs: Need[] = [
  { need: 'DAM concepts', evidence: 'Metadata, taxonomy, rights, search and lifecycle, worked through end to end in this concept.' },
  { need: 'AI-enabled discovery', evidence: 'Built a transformer-based pilot at Infosys that finds video clips from a text query, which is multimodal search; trained perception models at Drishti Works.' },
  { need: 'Integrations', evidence: 'Figma, Snowflake and Scene7 are sources in the architecture above; learning their integrations, and the CDNs, is the first step of the 90-day plan.' },
  { need: 'Backlog and roadmap ownership', evidence: 'Wrote the PRDs and GTM roadmap for a GenAI pilot at Accenture, and owned the roadmap of an LLM fine-tuning data tool at Infosys. This concept sequences three releases by risk.' },
  { need: 'Cross-functional leadership', evidence: "Aligned engineering, data science and business on scope and success metrics, and built a joint strategy across Microsoft's and Accenture's MarTech portfolio." },
  { need: 'Outcome metrics', evidence: 'Designed a CRM performance measurement framework; campaign strategy lifted conversions 8% and reactivation 3%. Here, six pilot measures are baselined in the first 30 days.' },
];

export const plan90Caption = 'Each release moves ahead only when it meets its agreed metrics and tolerance limits.';

export const plan90: PlanStep[] = [
  { day: 30, title: 'Discover and plan', text: "Learn the current state of bDAM and its integrations with Figma, Snowflake, Scene7 and the CDNs; run user discovery with librarians, creatives, marketers, e-commerce and legal; baseline today's time to find, search success and metadata quality; build the roadmap and implementation plan, with risks, implications, target metrics and tolerance limits for each release." },
  { day: 60, title: 'Validate and pilot', text: 'Run feasibility analysis with engineering and data science; adjust the implementation plan based on what we learn; test internally with the team first, so users only see a version that works; launch a pilot that shows what the platform can do; then run UAT with business users, respecting their time.' },
  { day: 90, title: 'Launch and scale', text: 'Fold pilot and UAT feedback into the product; launch Release 1 to a wider group; add new feature requests to the roadmap and start to scale.' },
];
