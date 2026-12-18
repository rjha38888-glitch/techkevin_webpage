export interface ArchitectureLayer {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  schemaCode: string;
  formulaText: string;
  flowNodes: { step: string; role: string; output: string }[];
}

export interface CaseStudy {
  id: string;
  client: string;
  category: 'Paid Growth' | 'Brand System' | 'AI Funnels';
  year: string;
  headline: string;
  summary: string;
  heroMetric: string;
  heroMetricLabel: string;
  secondaryMetrics: { label: string; value: string }[];
  challenge: string;
  architecture: string;
  outcome: string;
  channels: { name: string; share: number; roas: string }[];
  monthlyGrowth: number[];
  deliverables: string[];
}

export interface TemplateModule {
  id: string;
  code: string;
  name: string;
  category: 'Landing Systems' | 'AI Prompts' | 'Ad Matrices' | 'Dashboards';
  description: string;
  readiness: string;
  snippet: string;
}

export interface PricingTier {
  id: string;
  index: string;
  name: string;
  tagline: string;
  monthlyPrice: string;
  annualPrice: string;
  badge?: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'positioning',
    index: '01',
    title: 'Positioning Schema',
    subtitle: 'Narrative & ICP Data Model',
    summary:
      'Every high-converting campaign starts with structured messaging primitives. We codify your ICP pain points, category wedge, and proof points into a single machine- and human-readable narrative schema.',
    metrics: [
      { label: 'Message Clarity', value: '+64%' },
      { label: 'Landing CVR Lift', value: '2.4x' },
      { label: 'Setup Time', value: '72 hrs' },
    ],
    deliverables: [
      'ICP Pain & Trigger Matrix',
      'Category Wedge Manifesto',
      'Modular Hero & Proof Blocks',
    ],
    flowNodes: [
      { step: 'INGEST', role: 'Customer Calls & Win/Loss', output: 'Objection Graph' },
      { step: 'STRUCTURE', role: 'Value-Prop Hierarchy', output: 'Messaging JSON' },
      { step: 'DEPLOY', role: 'Web, Ads & Sales Enablement', output: 'Unified Voice' },
    ],
    schemaCode: `{
  "schema": "kevinmarketing.positioning.v4",
  "brand": "kevinmarketing_client",
  "wedge": "Replace fragmented growth ops with unified AI architecture",
  "icp": {
    "persona": "VP Growth / Technical Founder",
    "trigger": "Rising CAC & creative fatigue",
    "desired_outcome": "Predictable sub-90d payback"
  },
  "proof_primitives": ["4.8x blended ROAS", "14-day creative sprint"]
}`,
    formulaText: `Clarity_Index = (Specificity × Pain_Urgency) / Cognitive_Friction\nTarget: Bounce_Rate < 32%  |  Scroll_Depth_50 > 68%`,
  },
  {
    id: 'demand',
    index: '02',
    title: 'Demand Engine',
    subtitle: 'Multi-Channel Acquisition Grid',
    summary:
      'Stop burning budget on isolated channel silos. Our Demand Engine pairs high-intent search capture with Hulu-grade visual storytelling across social, creator partnerships, and programmatic retargeting.',
    metrics: [
      { label: 'Blended CAC', value: '-38%' },
      { label: 'Qualified Pipeline', value: '+215%' },
      { label: 'Payback Window', value: '2.8 mo' },
    ],
    deliverables: [
      'Paid Social + Search Orchestration',
      'Creator & Newsletter Syndication',
      'Dynamic Retargeting Sequencer',
    ],
    flowNodes: [
      { step: 'CAPTURE', role: 'High-Intent Search & Comparison', output: 'Bottom-Funnel SQLs' },
      { step: 'CREATE', role: 'Short-Form Video & LinkedIn', output: 'Net-New Category Demand' },
      { step: 'CONVERT', role: 'Interactive Demo & Audit Flows', output: 'Booked Revenue' },
    ],
    schemaCode: `{
  "schema": "kevinmarketing.demand.v4",
  "budget_split": {
    "paid_social_video": 0.40,
    "high_intent_search": 0.30,
    "editorial_creators": 0.20,
    "lifecycle_retargeting": 0.10
  },
  "guardrails": {
    "max_cac_ratio": 0.28,
    "creative_refresh_days": 14
  }
}`,
    formulaText: `Pipeline_Velocity = (MQLs × SQL_Rate × Win_Rate × ACV) / Cycle_Days\nAlert Trigger: Refresh creatives when Frequency > 2.6 or CTR drops 15%`,
  },
  {
    id: 'creative',
    index: '03',
    title: 'Creative Matrix',
    subtitle: 'AI-Assisted Hook & Asset Factory',
    summary:
      'Creative is the new targeting. Using our modular hook-body-CTA matrix and AI copy synthesis, we ship 24+ tested ad angles, motion variants, and landing hero experiments every 14 days.',
    metrics: [
      { label: 'Thumbstop Rate', value: '44.2%' },
      { label: 'Variant Velocity', value: '24 / sprint' },
      { label: 'Winner Hit Rate', value: '31%' },
    ],
    deliverables: [
      '3×3 Hook-Body-CTA Ad Grid',
      'Editorial Motion Templates',
      'AI Copy & Angle Generator',
    ],
    flowNodes: [
      { step: 'IDEATE', role: 'AI Signal Mining + Copywriter', output: '12 Raw Angles' },
      { step: 'PRODUCE', role: 'Modular Design System', output: '36 Static & Motion Cuts' },
      { step: 'ITERATE', role: '48h Micro-Spend Readout', output: 'Scale Top 20%' },
    ],
    schemaCode: `{
  "schema": "kevinmarketing.creative_matrix.v4",
  "sprint_cadence": "14d",
  "matrix": {
    "hooks": ["contrarian_stat", "live_teardown", "founder_pov"],
    "formats": ["4:5_motion", "editorial_card", "ugc_split"],
    "cta_variants": ["interactive_audit", "instant_template"]
  }
}`,
    formulaText: `Creative_Efficiency = (3s_Hold_Rate × Click_to_LP_Rate) × LP_CVR\nWinner Rule: CPA <= 0.85 × Target_CPA after 1,500 impressions`,
  },
  {
    id: 'attribution',
    index: '04',
    title: 'Attribution Fetch Layer',
    subtitle: 'Telemetry, Incrementality & LTV',
    summary:
      'Clean revenue truth without dashboard bloat. We wire server-side conversion APIs, self-reported attribution, and cohort LTV tracking into one clean executive readout updated daily.',
    metrics: [
      { label: 'Signal Match', value: '96.4%' },
      { label: 'Wasted Spend Cut', value: '29%' },
      { label: 'Forecast Accuracy', value: '±4.2%' },
    ],
    deliverables: [
      'Server-Side CAPI & Pixel Hygiene',
      'MER & Incrementality Ledger',
      'Weekly Executive Loom + Brief',
    ],
    flowNodes: [
      { step: 'COLLECT', role: 'First-Party Server Events', output: '96%+ Match Quality' },
      { step: 'MODEL', role: 'MER + Cohort Payback', output: 'True Marginal ROAS' },
      { step: 'REALLOCATE', role: 'Automated Budget Rules', output: 'Compounding Efficiency' },
    ],
    schemaCode: `{
  "schema": "kevinmarketing.telemetry.v4",
  "north_star": "contribution_margin_after_ad_spend",
  "metrics": ["MER", "nCAC", "90d_ltv_cac", "pipeline_velocity"],
  "sync": ["Stripe", "HubSpot", "Meta_CAPI", "GA4_Server"]
}`,
    formulaText: `MER = Total_Gross_Revenue / Total_Marketing_Spend\nContribution_Lift = (New_Revenue × Gross_Margin) - Total_Media_Cost`,
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'veloce-cloud',
    client: 'Veloce Cloud',
    category: 'Paid Growth',
    year: '2026',
    headline: 'Re-architecting developer acquisition from $410 CAC down to $158 in 90 days.',
    summary:
      'B2B infrastructure platform struggling with rising search CPCs. We deployed an interactive ROI sandbox and contrarian LinkedIn/YouTube creative matrix.',
    heroMetric: '+312%',
    heroMetricLabel: 'Qualified Demo Pipeline',
    secondaryMetrics: [
      { label: 'Blended CAC', value: '-61%' },
      { label: 'Sales Cycle', value: '-19 days' },
      { label: 'Blended ROAS', value: '5.2x' },
    ],
    challenge:
      'Veloce relied on generic Google Search terms costing $42/click while their landing page buried technical proof beneath vague enterprise jargon.',
    architecture:
      'We rebuilt the primary funnel around a live latency benchmark widget, introduced 18 developer-first technical teardown ads, and wired server-side CRM scoring.',
    outcome:
      'Pipeline tripled in one quarter while total media spend rose only 18%, cutting payback period from 11 months to 4.1 months.',
    channels: [
      { name: 'LinkedIn Thought-Leader Ads', share: 38, roas: '4.9x' },
      { name: 'YouTube Technical Pre-Roll', share: 27, roas: '4.4x' },
      { name: 'High-Intent Search', share: 22, roas: '6.8x' },
      { name: 'Lifecycle Nurture', share: 13, roas: '9.1x' },
    ],
    monthlyGrowth: [28, 36, 49, 64, 82, 115],
    deliverables: [
      'Positioning Schema & Messaging Guide',
      'Interactive Benchmark Landing System',
      '24-Asset Video & Static Ad Matrix',
      'HubSpot + CAPI Attribution Pipeline',
    ],
  },
  {
    id: 'mello-audio',
    client: 'Mello Audio',
    category: 'Brand System',
    year: '2026',
    headline: 'Hulu-grade streaming editorial system for a spatial wireless headphone launch.',
    summary:
      'Direct-to-consumer hardware launch combining dark-mode tactile product storytelling with creator sound-test loops.',
    heroMetric: '$2.4M',
    heroMetricLabel: 'Launch Window Revenue',
    secondaryMetrics: [
      { label: 'Pre-Order CVR', value: '4.9%' },
      { label: 'Email Capture', value: '18.4%' },
      { label: 'Creator MER', value: '4.6x' },
    ],
    challenge:
      'Consumer audio is saturated with sterile white-background renders. Mello needed a dark, high-contrast cultural identity that felt alive on mobile.',
    architecture:
      'Crafted an obsidian-and-mint editorial web flagship paired with a 3-stage VIP waitlist loop and 15-second kinetic sound-wave reels.',
    outcome:
      'Sold out initial 8,500-unit batch within 11 days of public drop, with 41% of launch revenue driven by owned email/SMS flows.',
    channels: [
      { name: 'Meta & TikTok Motion Cuts', share: 44, roas: '4.2x' },
      { name: 'Audio Creator Seeding', share: 26, roas: '5.1x' },
      { name: 'VIP Launch Email/SMS', share: 20, roas: '11.4x' },
      { name: 'Brand Search', share: 10, roas: '8.3x' },
    ],
    monthlyGrowth: [15, 22, 41, 78, 96, 128],
    deliverables: [
      'Full Brand Visual & Motion System',
      'VIP Drop Waitlist Funnel',
      '30+ Creator & Paid Social Variations',
      'Klaviyo Post-Purchase Retention Flows',
    ],
  },
  {
    id: 'kinetix-bio',
    client: 'Kinetix Labs',
    category: 'AI Funnels',
    year: '2025',
    headline: 'AI-personalized onboarding & diagnostic quiz lifting annual subscriptions by 88%.',
    summary:
      'Metabolic health platform replacing static landing pages with a dynamic AI protocol builder.',
    heroMetric: '+88%',
    heroMetricLabel: 'Annual Plan Uptake',
    secondaryMetrics: [
      { label: 'Quiz Completion', value: '76%' },
      { label: '90d Retention', value: '84%' },
      { label: 'CPA Reduction', value: '-34%' },
    ],
    challenge:
      'Visitors bounced on complex scientific copy because they could not immediately picture how Kinetix fit their personal biomarkers and routine.',
    architecture:
      'Built a 6-step diagnostic flow powered by structured AI synthesis that outputs a custom 30-day plan before asking for checkout.',
    outcome:
      'Trial-to-annual conversion nearly doubled while customer support tickets dropped 27% due to clearer expectation setting.',
    channels: [
      { name: 'Podcast & Newsletter Host Reads', share: 34, roas: '4.7x' },
      { name: 'Meta Diagnostic Funnel', share: 41, roas: '3.9x' },
      { name: 'Search Symptom Capture', share: 15, roas: '5.5x' },
      { name: 'Lifecycle Reactivation', share: 10, roas: '8.9x' },
    ],
    monthlyGrowth: [34, 42, 51, 69, 85, 102],
    deliverables: [
      'Interactive Diagnostic UI & Copy',
      'AI Protocol Synthesis Engine',
      'Podcast Attribution & Promo Architecture',
      'Retention Onboarding Sequence',
    ],
  },
  {
    id: 'northstar-pay',
    client: 'Northstar Pay',
    category: 'AI Funnels',
    year: '2026',
    headline: 'Agent-ready programmatic comparison architecture capturing 420+ CFO leads/mo.',
    summary:
      'Global treasury FinTech scaling organic + paid mid-funnel capture with interactive fee calculators.',
    heroMetric: '4.8x',
    heroMetricLabel: 'Pipeline-to-Spend Ratio',
    secondaryMetrics: [
      { label: 'SQL Rate', value: '42%' },
      { label: 'Organic Traffic', value: '+290%' },
      { label: 'Calc Usage', value: '3.1m/avg' },
    ],
    challenge:
      'Enterprise treasury buyers spent weeks comparing hidden FX spreads across legacy banks with zero transparent tooling.',
    architecture:
      'Engineered an interactive FX savings calculator and 45 structured comparison pages built for both human CFOs and AI answer engines.',
    outcome:
      'Organic & AI-referred demos became the #1 acquisition source within 4 months, lowering overall blended CAC by 44%.',
    channels: [
      { name: 'Programmatic SEO & GEO', share: 36, roas: '7.4x' },
      { name: 'LinkedIn CFO Targeting', share: 32, roas: '4.1x' },
      { name: 'Search Competitor Terms', share: 22, roas: '5.2x' },
      { name: 'Executive Briefings', share: 10, roas: '6.3x' },
    ],
    monthlyGrowth: [22, 31, 44, 59, 77, 108],
    deliverables: [
      'Interactive FX Savings Simulator',
      'Answer-Engine Structured Content Kit',
      'ABM LinkedIn Ad Matrix',
      'CFO Executive Deck & Sequence',
    ],
  },
];

export const TEMPLATE_MODULES: TemplateModule[] = [
  {
    id: 'mod-hero',
    code: 'KM-01',
    name: 'Editorial Hero & Node Canvas',
    category: 'Landing Systems',
    description:
      'Cursor-reactive architectural vector grid with dual-theme tokens and blueprint inspection toggle.',
    readiness: 'React + Tailwind v4',
    snippet: `<HeroArchitecture\n  theme="obsidian"\n  accent="#1CE783"\n  blueprintMode={isInspecting}\n/>`,
  },
  {
    id: 'mod-ai',
    code: 'KM-02',
    name: 'AI Campaign Architect Engine',
    category: 'AI Prompts',
    description:
      'Interactive brief-to-campaign synthesizer generating channel mix, hooks, ad scripts, and 30-day sprint plans.',
    readiness: 'Streaming UI + Export',
    snippet: `const blueprint = await generateCampaign({\n  brand: "kevinmarketing",\n  goal: "Product Launch",\n  tone: "Hulu Bold"\n});`,
  },
  {
    id: 'mod-hooks',
    code: 'KM-03',
    name: '3×3 Creative Hook Matrix',
    category: 'Ad Matrices',
    description:
      'Structured framework pairing contrarian, proof, and speed hooks with short-form motion and static cards.',
    readiness: '24 Variants / Sprint',
    snippet: `hooks: [\n  "contrarian_benchmark",\n  "48h_before_after",\n  "founder_teardown"\n]`,
  },
  {
    id: 'mod-roi',
    code: 'KM-04',
    name: 'Live Pipeline & ROI Simulator',
    category: 'Dashboards',
    description:
      'Real-time financial modeling widget showing spend-to-revenue delta and payback compression.',
    readiness: 'Interactive SVG',
    snippet: `projectedRevenue = spend * blendedROAS * (1 + cvrLift);\npaybackMonths = cac / (acv * grossMargin / 12);`,
  },
  {
    id: 'mod-schema',
    code: 'KM-05',
    name: 'Positioning JSON Schema',
    category: 'AI Prompts',
    description:
      'Agent-ready brand context file so any LLM or copywriter generates on-brand assets immediately.',
    readiness: 'JSON + Markdown',
    snippet: `{\n  "voice": "architectural_warm",\n  "forbidden_words": ["synergy", "disrupt"],\n  "cta_style": "imperative_value"\n}`,
  },
  {
    id: 'mod-drawer',
    code: 'KM-06',
    name: 'Case Study Telemetry Drawer',
    category: 'Dashboards',
    description:
      'Slide-over case study reader with channel attribution bars, timeline chart, and deliverable tags.',
    readiness: 'Accessible Modal',
    snippet: `<CaseStudyDrawer\n  study={activeStudy}\n  onClose={() => setActiveStudy(null)}\n/>`,
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'template',
    index: 'TIER // 01',
    name: 'Template System',
    tagline: 'For founders & studios shipping fast with the full kevinmarketing codebase.',
    monthlyPrice: '$290',
    annualPrice: '$190',
    features: [
      'Complete React + Tailwind v4 source template',
      'Dual-Theme system (Hulu Obsidian + Editorial Paper)',
      'AI Marketing Architect UI & prompt schemas',
      'Interactive ROI Simulator & Case Study drawers',
      'Lifetime updates & commercial client license',
    ],
    cta: 'Select Template Kit',
  },
  {
    id: 'studio',
    index: 'TIER // 02',
    name: 'Growth Architecture',
    tagline: 'Full-stack strategy, AI creative sprints, and paid acquisition execution.',
    monthlyPrice: '$6,500',
    annualPrice: '$5,400',
    badge: 'MOST POPULAR',
    highlighted: true,
    features: [
      'Everything in Template System customized to your brand',
      '24+ fresh ad & hook variations every 14 days',
      'Paid Social, Search & Creator channel orchestration',
      'Custom AI growth copilot trained on your ICP data',
      'Weekly telemetry brief + dedicated Slack channel',
    ],
    cta: 'Book Growth Sprint',
  },
  {
    id: 'enterprise',
    index: 'TIER // 03',
    name: 'Enterprise OS',
    tagline: 'Bespoke multi-product marketing architecture for category leaders.',
    monthlyPrice: '$14,000',
    annualPrice: '$11,800',
    features: [
      'Multi-region positioning & programmatic SEO/GEO',
      'Dedicated strategist, motion lead & growth engineer',
      'Server-side attribution & warehouse sync',
      'Custom interactive calculators & diagnostic funnels',
      'Quarterly executive roadmap & board reporting',
    ],
    cta: 'Architect Custom Scope',
  },
];
