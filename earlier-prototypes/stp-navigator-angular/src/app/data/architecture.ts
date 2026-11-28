/**
 * Source-to-Pay architecture, transcribed from the slide
 * "We unlock the Next Wave of Value from our StP landscape".
 */

export type StageId = 'onboarding' | 'sourcing' | 'p2p' | 'reporting';

/** Legend tiers on the slide (card border colour). */
export type Tier = 'dbb' | 'strengthen' | 'strategic';

export type NodeKind = 'platform' | 'agent' | 'enabler';

export interface Stage {
  id: StageId;
  title: string;
  /** Number of platform columns this stage uses on the slide. */
  columns: number;
  outcomes: string[];
}

export interface ArchNode {
  id: string;
  name: string;
  description: string;
  stage: StageId | 'all';
  kind: NodeKind;
  tier: Tier;
  /** Light-bulb marker: new in the landscape. */
  isNew?: boolean;
  /** Robot marker: AI agents. */
  aiAgent?: boolean;
  /** Dotted badge on DBB cards. */
  dotted?: boolean;
  /** Greyed cards: invoice & payment managed by Finance. */
  financeManaged?: boolean;
  /** Target year shown on the card, e.g. 2027. */
  targetYear?: number;
  /** Platform column inside the stage (0-based). */
  col?: number;
  /** Agent boxes: agents sharing a group sit in one box. */
  group?: string;
  partners?: string[];
}

export const TIERS: Record<Tier, { label: string; short: string }> = {
  dbb: { label: 'DBB Fundamentals', short: 'DBB' },
  strengthen: { label: 'Strengthen Fundamentals', short: 'Strengthen' },
  strategic: { label: 'Strategic Investment (AI)', short: 'Strategic AI' },
};

export const HEADLINE = 'We unlock the Next Wave of Value from our StP landscape';
export const SUBHEAD = 'through leading platforms, AI-powered automation and augmented procurement Teams';

export const STAGES: Stage[] = [
  {
    id: 'onboarding',
    title: 'Supplier Onboarding',
    columns: 1,
    outcomes: ['Top vendor experience', 'Third-Party Risks Managed'],
  },
  {
    id: 'sourcing',
    title: 'Sourcing & Contracting',
    columns: 2,
    outcomes: ['Deals that beat competition!', 'AI supported opportunity identification & improved COGS visibility'],
  },
  {
    id: 'p2p',
    title: 'Purchase to Pay',
    columns: 3,
    outcomes: [
      '“Hands-free” procurement for the Business & Proc. Teams',
      'Compliance-by-design & excellent user journey in C&BS',
      'AI supported value leakage monitoring & recovery',
    ],
  },
  {
    id: 'reporting',
    title: 'Reporting & Performance Management',
    columns: 2,
    outcomes: [
      'Competitive advantage through actionable insights from high-quality data',
      'SRM & Vendor co-creation portal',
    ],
  },
];

export const NODES: ArchNode[] = [
  // ── Supplier Onboarding ─────────────────────────────────────────────
  { id: 'heikey', name: 'HeiKey', description: 'One front door for suppliers for onboarding & TPRM',
    stage: 'onboarding', kind: 'platform', tier: 'dbb', isNew: true, col: 0 },
  { id: 'prewave', name: 'PreWave', description: 'Proactively Manage Third Party Risks',
    stage: 'onboarding', kind: 'platform', tier: 'strengthen', isNew: true, col: 0 },

  // ── Sourcing & Contracting ──────────────────────────────────────────
  { id: 'isource', name: 'I-Source (Zycus)', description: 'Esourcing tool for RFx & eauctions',
    stage: 'sourcing', kind: 'platform', tier: 'dbb', col: 0 },
  { id: 'coupa', name: 'Coupa', description: 'Esourcing tool for complex tenders & scenario building',
    stage: 'sourcing', kind: 'platform', tier: 'strengthen', col: 0 },
  { id: 'icontract', name: 'I-contract (Zycus)', description: 'Capture deals and protect HNK in legal contracts',
    stage: 'sourcing', kind: 'platform', tier: 'dbb', col: 1 },
  { id: 'ironclad', name: 'Ironclad', description: 'Capture deals and protect HNK in legal contracts',
    stage: 'sourcing', kind: 'platform', tier: 'strengthen', isNew: true, col: 1 },

  // ── Purchase to Pay ─────────────────────────────────────────────────
  { id: 'ocp-core', name: 'OCP & CORE', description: 'Enable purchasing for Direct Materials',
    stage: 'p2p', kind: 'platform', tier: 'dbb', dotted: true, col: 0 },
  { id: 'zycus-eproc', name: 'Zycus eProc', description: 'Enable purchasing for Indirect Goods & Services',
    stage: 'p2p', kind: 'platform', tier: 'dbb', dotted: true, col: 0 },
  { id: 'candex', name: 'Candex & Marketplaces', description: 'Consolidate low spend purchases, reduce suppliers',
    stage: 'p2p', kind: 'platform', tier: 'dbb', dotted: true, col: 0 },
  { id: 'posm', name: 'POSM eShop', description: 'Consolidate order volumes against better rates',
    stage: 'p2p', kind: 'platform', tier: 'dbb', dotted: true, col: 0 },
  { id: 'agentic-prpo', name: 'Agentic workflow', description: 'Pilot PR/PO Genpact',
    stage: 'p2p', kind: 'platform', tier: 'strategic', isNew: true, aiAgent: true, col: 0,
    partners: ['Genpact'] },
  { id: 'basware', name: 'Basware', description: 'Validating and posting (e)Invoices',
    stage: 'p2p', kind: 'platform', tier: 'dbb', dotted: true, financeManaged: true, col: 1 },
  { id: 'core-pay', name: 'CORE', description: 'Payment to suppliers',
    stage: 'p2p', kind: 'platform', tier: 'dbb', dotted: true, financeManaged: true, col: 2 },
  { id: 'prime-revenue', name: 'Prime Revenue', description: 'Improving Working Capital through Supplier Finance',
    stage: 'p2p', kind: 'platform', tier: 'dbb', dotted: true, col: 2 },

  // ── Reporting & Performance Management ──────────────────────────────
  { id: 'dunes', name: 'DUNES & ProcIQ', description: 'Drive actionable insights through spend analysis',
    stage: 'reporting', kind: 'platform', tier: 'dbb', dotted: true, col: 0 },
  { id: 'heicf', name: 'HeiCF & SSE', description: 'Report emissions and drive Scope 3 carbon reduction',
    stage: 'reporting', kind: 'platform', tier: 'strengthen', col: 0 },
  { id: 'sc-visibility', name: 'SC Visibility', description: 'Tier-N visibility on our full supply chain',
    stage: 'reporting', kind: 'platform', tier: 'strengthen', isNew: true, targetYear: 2027, col: 0 },
  { id: 'whatfix', name: 'Whatfix', description: 'Drive cross-platform digital adoption of HGP solutions',
    stage: 'reporting', kind: 'platform', tier: 'dbb', col: 1 },
  { id: 'snow', name: 'SNOW', description: 'Enhanced Procurement Performance Tracking',
    stage: 'reporting', kind: 'platform', tier: 'strengthen', col: 1 },
  { id: 'supplier-perf', name: 'Supplier Perf Mgt', description: 'Measure & Improve vendor performance',
    stage: 'reporting', kind: 'platform', tier: 'strengthen', isNew: true, targetYear: 2028, col: 1 },

  // ── AI agent layer (Strategic Investment) ───────────────────────────
  { id: 'auto-negotiation', name: 'Autonomous Negotiation', description: 'AI agent that runs supplier negotiations autonomously.',
    stage: 'sourcing', kind: 'agent', tier: 'strategic', isNew: true, aiAgent: true, group: 'sourcing' },
  { id: 'should-cost', name: 'Should Cost Modelling', description: 'AI agent that models what goods and services should cost.',
    stage: 'sourcing', kind: 'agent', tier: 'strategic', isNew: true, aiAgent: true, group: 'sourcing' },
  { id: 'intake', name: 'Intake Management', description: 'AI agent that captures and routes purchase requests.',
    stage: 'p2p', kind: 'agent', tier: 'strategic', isNew: true, aiAgent: true, group: 'p2p-intake' },
  { id: 'price-leakage', name: 'Price Leakage Magentic', description: 'AI agent that detects prices paid above agreed rates.',
    stage: 'p2p', kind: 'agent', tier: 'strategic', isNew: true, aiAgent: true, group: 'p2p-leakage' },
  { id: 'payment-terms', name: 'Payment Terms Leakage', description: 'AI agent that detects payments made off agreed payment terms.',
    stage: 'p2p', kind: 'agent', tier: 'strategic', isNew: true, aiAgent: true, group: 'p2p-leakage' },
  { id: 'spend-reclassifier', name: 'Spend Reclassifier', description: 'AI agent that reclassifies spend into the right categories.',
    stage: 'reporting', kind: 'agent', tier: 'strategic', isNew: true, aiAgent: true, group: 'reporting' },
  { id: 'dsv-opp-id', name: 'DSV Opp ID', description: 'AI agent that identifies value opportunities in spend data.',
    stage: 'reporting', kind: 'agent', tier: 'strategic', isNew: true, aiAgent: true, group: 'reporting' },

  // ── Cross-cutting enabler ───────────────────────────────────────────
  { id: 'augmented-teams', name: 'Upskilled & Augmented Procurement Teams',
    description: 'RFx Agents, Negotiation Agents, Contract Agents, Tail spend Agents..',
    stage: 'all', kind: 'enabler', tier: 'strategic', isNew: true, aiAgent: true,
    partners: ['Deloitte', 'Copilot'] },
];

export const nodeById = (id: string) => NODES.find(n => n.id === id);

export const stageTitle = (id: ArchNode['stage']) =>
  id === 'all' ? 'All stages' : STAGES.find(s => s.id === id)!.title;
