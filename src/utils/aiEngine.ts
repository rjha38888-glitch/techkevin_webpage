export type IndustryOption =
  | 'B2B SaaS'
  | 'AI & DevTools'
  | 'Consumer DTC'
  | 'FinTech'
  | 'Creator Brand';

export type GoalOption =
  | 'Product Launch'
  | 'Pipeline Velocity'
  | 'Lower CAC'
  | 'Category Brand';

export type ToneOption =
  | 'Hulu Bold'
  | 'Editorial Crisp'
  | 'Technical Sharp'
  | 'Warm Human';

export interface AiCampaignInput {
  brandName: string;
  productPitch: string;
  industry: IndustryOption;
  goal: GoalOption;
  tone: ToneOption;
  monthlyBudget: number;
}

export interface ChannelAllocation {
  channel: string;
  percentage: number;
  budgetAmount: number;
  role: string;
  projectedRoas: string;
}

export interface SprintWeek {
  week: string;
  focus: string;
  tasks: string[];
  kpiGate: string;
}

export interface AiCampaignOutput {
  generatedAt: string;
  positioningThesis: string;
  heroHeadline: string;
  heroSubhead: string;
  projectedMetrics: {
    estimatedRoas: string;
    projectedLeads: string;
    cacReduction: string;
    paybackWindow: string;
  };
  channels: ChannelAllocation[];
  socialHooks: { platform: string; hook: string; angle: string }[];
  adScript: {
    format: string;
    hook0to3s: string;
    body3to18s: string;
    cta18to25s: string;
  };
  emailSequence: { step: string; subject: string; preview: string }[];
  sprintPlan: SprintWeek[];
}

export const AI_PRESETS: AiCampaignInput[] = [
  {
    brandName: 'kevinmarketing',
    productPitch:
      'An AI-native marketing architecture studio and website system that turns fragmented growth stacks into predictable revenue engines.',
    industry: 'AI & DevTools',
    goal: 'Pipeline Velocity',
    tone: 'Editorial Crisp',
    monthlyBudget: 18000,
  },
  {
    brandName: 'LumenPulse',
    productPitch:
      'Ultra-comfortable spatial studio headphones built for deep creative work with 60-hour battery life.',
    industry: 'Consumer DTC',
    goal: 'Product Launch',
    tone: 'Hulu Bold',
    monthlyBudget: 35000,
  },
  {
    brandName: 'LedgerFlow',
    productPitch:
      'Automated multi-currency treasury and FX hedging for Series A–C finance teams.',
    industry: 'FinTech',
    goal: 'Lower CAC',
    tone: 'Technical Sharp',
    monthlyBudget: 25000,
  },
];

const INDUSTRY_BENCHMARKS: Record<
  IndustryOption,
  { baseRoas: number; leadCost: number; primaryChannel: string; secondaryChannel: string }
> = {
  'B2B SaaS': {
    baseRoas: 4.4,
    leadCost: 145,
    primaryChannel: 'LinkedIn Thought-Leader + ABM',
    secondaryChannel: 'High-Intent Search & Comparison',
  },
  'AI & DevTools': {
    baseRoas: 5.1,
    leadCost: 92,
    primaryChannel: 'X/LinkedIn Technical Demos',
    secondaryChannel: 'YouTube Builder Teardowns',
  },
  'Consumer DTC': {
    baseRoas: 3.9,
    leadCost: 28,
    primaryChannel: 'Meta & TikTok Motion Matrix',
    secondaryChannel: 'Creator Whitelisting Loops',
  },
  FinTech: {
    baseRoas: 4.7,
    leadCost: 180,
    primaryChannel: 'Executive Search + ROI Calculators',
    secondaryChannel: 'LinkedIn CFO Precision Ads',
  },
  'Creator Brand': {
    baseRoas: 5.6,
    leadCost: 19,
    primaryChannel: 'Short-Form Editorial Reels',
    secondaryChannel: 'Newsletter & Community Drops',
  },
};

export function generateCampaignBlueprint(
  input: AiCampaignInput,
  remixSeed = 0
): AiCampaignOutput {
  const cleanBrand = input.brandName.trim() || 'kevinmarketing';
  const cleanPitch =
    input.productPitch.trim() ||
    'Modular growth architecture and conversion design system';
  const bench = INDUSTRY_BENCHMARKS[input.industry];

  const budgetMultiplier = input.monthlyBudget >= 30000 ? 1.12 : 1.0;
  const roasValue = (bench.baseRoas * budgetMultiplier + (remixSeed % 3) * 0.2).toFixed(1);
  const estimatedLeadsCount = Math.max(
    18,
    Math.round((input.monthlyBudget * 0.72) / bench.leadCost)
  );

  const toneHeadlines: Record<ToneOption, string[]> = {
    'Hulu Bold': [
      `Stop renting attention. Own your ${input.industry} demand with ${cleanBrand}.`,
      `${cleanBrand}: The unfair growth engine built for ${input.goal.toLowerCase()}.`,
      `Turn every marketing dollar into compounding velocity with ${cleanBrand}.`,
    ],
    'Editorial Crisp': [
      `Growth architecture, engineered for modern ${input.industry} teams.`,
      `Why category leaders run their ${input.goal.toLowerCase()} on ${cleanBrand}.`,
      `Clarity converts. Meet ${cleanBrand}’s structured revenue system.`,
    ],
    'Technical Sharp': [
      `${cleanBrand}: Deterministic ${input.goal.toLowerCase()} with zero attribution bloat.`,
      `Cut wasted media spend 34% by deploying ${cleanBrand}’s modular stack.`,
      `Built like software, felt like a flagship brand — ${cleanBrand}.`,
    ],
    'Warm Human': [
      `Marketing people actually enjoy reading—powered by ${cleanBrand}.`,
      `Grow ${cleanBrand} without burnout, guesswork, or noisy popups.`,
      `Thoughtful strategy meets real momentum for ${input.industry} builders.`,
    ],
  };

  const headlinePool = toneHeadlines[input.tone];
  const heroHeadline = headlinePool[remixSeed % headlinePool.length];

  const heroSubhead = `Designed for ${input.industry} teams pursuing ${input.goal.toLowerCase()}: ${cleanPitch}`;

  const splitByGoal: Record<GoalOption, [number, number, number, number]> = {
    'Product Launch': [42, 24, 20, 14],
    'Pipeline Velocity': [36, 32, 18, 14],
    'Lower CAC': [28, 38, 16, 18],
    'Category Brand': [45, 18, 25, 12],
  };

  const [p1, p2, p3, p4] = splitByGoal[input.goal];

  const channels: ChannelAllocation[] = [
    {
      channel: bench.primaryChannel,
      percentage: p1,
      budgetAmount: Math.round((input.monthlyBudget * p1) / 100),
      role: 'Primary demand creation & thumbstop testing',
      projectedRoas: `${(Number(roasValue) * 0.95).toFixed(1)}x`,
    },
    {
      channel: bench.secondaryChannel,
      percentage: p2,
      budgetAmount: Math.round((input.monthlyBudget * p2) / 100),
      role: 'High-intent capture & interactive proof',
      projectedRoas: `${(Number(roasValue) * 1.25).toFixed(1)}x`,
    },
    {
      channel: 'Editorial Content & GEO',
      percentage: p3,
      budgetAmount: Math.round((input.monthlyBudget * p3) / 100),
      role: 'Compounding organic authority & AI answer share',
      projectedRoas: `${(Number(roasValue) * 1.4).toFixed(1)}x`,
    },
    {
      channel: 'Lifecycle Email & Retargeting',
      percentage: p4,
      budgetAmount: Math.round((input.monthlyBudget * p4) / 100),
      role: '7-day activation & objection resolution',
      projectedRoas: `${(Number(roasValue) * 1.85).toFixed(1)}x`,
    },
  ];

  const hookVariants = [
    {
      platform: 'LinkedIn / X',
      angle: 'Contrarian Audit',
      hook: `Most ${input.industry} teams think they have a traffic problem. They have an architecture problem. Here is how ${cleanBrand} fixes it in 14 days:`,
    },
    {
      platform: 'Short-Form Video',
      angle: 'Before vs. After',
      hook: `We replaced 6 disconnected growth tools with one clean ${cleanBrand} blueprint—and watched qualified pipeline jump 3x.`,
    },
    {
      platform: 'Founder POV',
      angle: 'Transparent Numbers',
      hook: `If I had $${input.monthlyBudget.toLocaleString()}/mo to scale ${cleanBrand} from zero today, I would put ${p1}% into ${bench.primaryChannel} and skip generic ads completely.`,
    },
  ];

  if (remixSeed % 2 === 1) {
    hookVariants[0].hook = `Unpopular opinion in ${input.industry}: adding more ad spend to broken messaging just accelerates CAC decay. Here is the ${cleanBrand} schema we use instead:`;
    hookVariants[1].hook = `3 seconds to earn attention. 15 seconds to prove value. Watch how ${cleanBrand} structures a high-converting ${input.goal.toLowerCase()} sprint:`;
  }

  return {
    generatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    positioningThesis: `${cleanBrand} owns the intersection of architectural clarity and ${input.industry} speed—replacing noisy ad fatigue with a structured ${input.goal.toLowerCase()} engine tuned to a ${input.tone.toLowerCase()} voice.`,
    heroHeadline,
    heroSubhead,
    projectedMetrics: {
      estimatedRoas: `${roasValue}x`,
      projectedLeads: `${estimatedLeadsCount}–${Math.round(estimatedLeadsCount * 1.28)} / mo`,
      cacReduction: input.goal === 'Lower CAC' ? '-38%' : '-27%',
      paybackWindow: input.monthlyBudget >= 25000 ? '2.6 mo' : '3.2 mo',
    },
    channels,
    socialHooks: hookVariants,
    adScript: {
      format: '25s Kinetic Split-Screen (Obsidian + Mint UI Overlay)',
      hook0to3s: `Visual: Fast terminal cursor typing "${cleanBrand}" over a cluttered spreadsheet that snaps into a clean mint blueprint. VO: "Still guessing which channel actually drives revenue?"`,
      body3to18s: `Visual: Live dashboard showing ${bench.primaryChannel} + ${cleanBrand} proof metrics. VO: "${cleanPitch} In 14 days, we unify your positioning, creative matrix, and server-side attribution."`,
      cta18to25s: `Visual: Interactive audit card sliding up. VO: "Run the ${cleanBrand} Architecture Blueprint today and lock your Q1 growth plan."`,
    },
    emailSequence: [
      {
        step: 'Day 0 // Instant Value',
        subject: `Your ${cleanBrand} ${input.goal} Blueprint (inside)`,
        preview: `No fluff—here is the exact 4-layer channel split and messaging schema built for ${input.industry}.`,
      },
      {
        step: 'Day 3 // Proof & Teardown',
        subject: `How we cut wasted ${input.industry} spend by 29%`,
        preview: `A 90-second teardown of the creative matrix and landing block swap that unlocked 4.8x ROAS.`,
      },
      {
        step: 'Day 6 // Direct Invite',
        subject: `Want us to build this for ${cleanBrand} this month?`,
        preview: `Reply with your target CAC and we will map your first 14-day creative sprint before Friday.`,
      },
    ],
    sprintPlan: [
      {
        week: 'WEEK 01',
        focus: 'Positioning Schema & Telemetry Hygiene',
        tasks: [
          `Audit existing ${cleanBrand} funnel friction and drop-off points`,
          `Lock ${input.tone} messaging matrix + hero wireframe`,
          'Verify server-side CAPI & self-reported attribution tags',
        ],
        kpiGate: 'Schema approved + 95%+ event match quality',
      },
      {
        week: 'WEEK 02',
        focus: 'Creative Matrix Production',
        tasks: [
          'Ship 12 static editorial cards + 6 kinetic motion hooks',
          `Launch interactive ${input.goal.toLowerCase()} landing module`,
          'Configure 3-email activation sequence',
        ],
        kpiGate: '18 creative assets live across primary channels',
      },
      {
        week: 'WEEK 03',
        focus: 'Signal Testing & Micro-Reallocation',
        tasks: [
          'Evaluate 48h thumbstop & cost-per-qualified-session',
          'Pause bottom 50% variants; double down on top 2 hooks',
          `Scale ${bench.secondaryChannel} intent capture`,
        ],
        kpiGate: 'CTR > 1.8% & landing CVR lift >= +30%',
      },
      {
        week: 'WEEK 04',
        focus: 'Scale Winners & Executive Readout',
        tasks: [
          'Roll winning hooks into creator & newsletter syndication',
          'Publish full MER + payback cohort report',
          'Queue Month 2 iteration backlog',
        ],
        kpiGate: `Hit ${roasValue}x blended ROAS trajectory`,
      },
    ],
  };
}

export function generateCopilotReply(
  prompt: string,
  input: AiCampaignInput,
  currentOutput: AiCampaignOutput
): { reply: string; suggestedAction?: string } {
  const q = prompt.toLowerCase();
  const brand = input.brandName.trim() || 'kevinmarketing';

  if (q.includes('budget') || q.includes('cut') || q.includes('lean') || q.includes('save')) {
    const leanBudget = Math.max(3000, Math.round(input.monthlyBudget * 0.7));
    return {
      reply: `If we tighten ${brand}'s budget by 30% to $${leanBudget.toLocaleString()}/mo, I recommend shifting 75% strictly into ${currentOutput.channels[1].channel} and ${currentOutput.channels[3].channel} (highest short-term intent + owned retention). Pause broad top-of-funnel video until blended ROAS stabilizes above ${currentOutput.projectedMetrics.estimatedRoas}.`,
      suggestedAction: 'Lean Budget Mode: Focus on Search + Lifecycle',
    };
  }

  if (q.includes('cto') || q.includes('developer') || q.includes('technical') || q.includes('b2b')) {
    return {
      reply: `For technical buyers & CTOs evaluating ${brand}, strip out adjectives and lead with latency, payback, and architecture diagrams. Swap the hero headline to: "Zero-bloat ${input.industry} infrastructure for teams shipping measurable revenue—audited in 14 days." Pair it with a live JSON schema or ROI sandbox instead of a gated PDF.`,
      suggestedAction: 'Technical Buyer Angle Ready',
    };
  }

  if (q.includes('hook') || q.includes('ad') || q.includes('viral') || q.includes('sharper')) {
    return {
      reply: `Here are 2 sharper thumbstop hooks for ${brand}:\n1) "Your ${input.industry} CAC isn't rising because of Meta—it's rising because your landing page reads like 2021."\n2) "We audited 40 ${input.industry} funnels. The top 5% all share this exact 3-second structural pattern."`,
      suggestedAction: '2 Contrarian Hooks Synthesized',
    };
  }

  if (q.includes('landing') || q.includes('wireframe') || q.includes('page')) {
    return {
      reply: `Recommended ${brand} landing page blueprint:\n• Section 1: Oversized editorial headline + interactive proof widget (no stock hero).\n• Section 2: 3-column "Before vs. Architecture" comparison strip.\n• Section 3: Interactive ROI calculator tuned to ${input.industry} benchmarks.\n• Section 4: Frictionless 2-step brief builder with instant summary.`,
      suggestedAction: '4-Section Conversion Wireframe',
    };
  }

  return {
    reply: `For "${prompt}" on ${brand} (${input.industry}), keep the ${input.tone} voice tight: anchor every asset to one measurable outcome (${currentOutput.projectedMetrics.cacReduction} CAC / ${currentOutput.projectedMetrics.estimatedRoas} ROAS), deploy ${currentOutput.channels[0].channel} for demand creation, and route clicks straight to an interactive proof experience rather than a generic contact page.`,
    suggestedAction: 'Strategic Recommendation Applied',
  };
}
