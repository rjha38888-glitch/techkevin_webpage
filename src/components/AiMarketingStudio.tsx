import React, { useEffect, useState } from 'react';
import {
  Bot,
  Calendar,
  Check,
  Copy,
  Download,
  RefreshCw,
  Send,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import {
  AI_PRESETS,
  AiCampaignInput,
  AiCampaignOutput,
  GoalOption,
  IndustryOption,
  ToneOption,
  generateCampaignBlueprint,
  generateCopilotReply,
} from '../utils/aiEngine';

interface AiMarketingStudioProps {
  externalPresetIndex: number | null;
}

type ResultTab = 'strategy' | 'copy' | 'sprint' | 'copilot';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  tag?: string;
}

const INDUSTRIES: IndustryOption[] = [
  'B2B SaaS',
  'AI & DevTools',
  'Consumer DTC',
  'FinTech',
  'Creator Brand',
];

const GOALS: GoalOption[] = [
  'Pipeline Velocity',
  'Product Launch',
  'Lower CAC',
  'Category Brand',
];

const TONES: ToneOption[] = [
  'Editorial Crisp',
  'Hulu Bold',
  'Technical Sharp',
  'Warm Human',
];

const SYNTHESIS_STEPS = [
  '[01/04] Parsing ICP triggers & category wedge...',
  '[02/04] Allocating multi-channel budget weights...',
  '[03/04] Drafting conversion headlines, hooks & ad script...',
  '[04/04] Compiling 30-day sprint gates & attribution targets...',
];

export const AiMarketingStudio: React.FC<AiMarketingStudioProps> = ({ externalPresetIndex }) => {
  const [input, setInput] = useState<AiCampaignInput>(AI_PRESETS[0]);
  const [remixSeed, setRemixSeed] = useState(0);
  const [output, setOutput] = useState<AiCampaignOutput>(() =>
    generateCampaignBlueprint(AI_PRESETS[0], 0)
  );
  const [activeTab, setActiveTab] = useState<ResultTab>('strategy');
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [stepProgress, setStepProgress] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: 'kevin.ai is synced with your current campaign blueprint. Ask me to sharpen hooks for CTOs, trim ad spend by 30%, or map a landing page wireframe.',
      tag: 'CONTEXT READY',
    },
  ]);

  const runSynthesis = (nextInput: AiCampaignInput, nextSeed: number) => {
    setIsSynthesizing(true);
    setStepProgress(1);

    setTimeout(() => setStepProgress(2), 180);
    setTimeout(() => setStepProgress(3), 360);
    setTimeout(() => setStepProgress(4), 540);
    setTimeout(() => {
      setOutput(generateCampaignBlueprint(nextInput, nextSeed));
      setIsSynthesizing(false);
      setStepProgress(0);
    }, 740);
  };

  useEffect(() => {
    if (externalPresetIndex !== null && AI_PRESETS[externalPresetIndex]) {
      const preset = AI_PRESETS[externalPresetIndex];
      setInput(preset);
      setRemixSeed(0);
      runSynthesis(preset, 0);
    }
  }, [externalPresetIndex]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleExportBrief = () => {
    const markdown = `# ${input.brandName} — kevinmarketing AI Campaign Brief
Generated: ${output.generatedAt}
Industry: ${input.industry} | Goal: ${input.goal} | Tone: ${input.tone} | Budget: $${input.monthlyBudget.toLocaleString()}/mo

## Positioning Thesis
${output.positioningThesis}

## Hero Copy
- **Headline:** ${output.heroHeadline}
- **Subhead:** ${output.heroSubhead}

## Projected KPIs
- Estimated ROAS: ${output.projectedMetrics.estimatedRoas}
- Projected Qualified Leads: ${output.projectedMetrics.projectedLeads}
- CAC Reduction: ${output.projectedMetrics.cacReduction}
- Payback Window: ${output.projectedMetrics.paybackWindow}

## Channel Allocation
${output.channels
  .map(
    (c) =>
      `- **${c.channel}** (${c.percentage}% / $${c.budgetAmount.toLocaleString()}): ${c.role} — Est. ${c.projectedRoas}`
  )
  .join('\n')}

## Social & Ad Hooks
${output.socialHooks.map((h) => `- [${h.platform} / ${h.angle}] ${h.hook}`).join('\n')}

## 25s Video Ad Script
- 0-3s Hook: ${output.adScript.hook0to3s}
- 3-18s Body: ${output.adScript.body3to18s}
- 18-25s CTA: ${output.adScript.cta18to25s}
`;
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(input.brandName || 'kevinmarketing').toLowerCase().replace(/\s+/g, '-')}-campaign-brief.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSendChat = (promptOverride?: string) => {
    const text = (promptOverride ?? chatInput).trim();
    if (!text) return;
    const { reply, suggestedAction } = generateCopilotReply(text, input, output);
    setChatMessages((prev) => [
      ...prev,
      { role: 'user', text },
      { role: 'assistant', text: reply, tag: suggestedAction },
    ]);
    if (!promptOverride) setChatInput('');
  };

  return (
    <section
      id="ai-studio"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-secondary)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1 font-mono-tech text-[11px] font-semibold text-[var(--accent)]">
              <Bot className="h-3.5 w-3.5" />
              [ 02 // KEVIN.AI CAMPAIGN ARCHITECT ]
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Interactive AI{' '}
              <span className="font-editorial font-normal italic text-[var(--accent)]">
                Growth Copilot.
              </span>
            </h2>
          </div>

          {/* Preset Quick Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">QUICK PRESETS:</span>
            {AI_PRESETS.map((preset) => (
              <button
                key={preset.brandName}
                type="button"
                onClick={() => {
                  setInput(preset);
                  setRemixSeed(0);
                  runSynthesis(preset, 0);
                }}
                className={`rounded-lg border px-3 py-1.5 font-mono-tech text-xs transition-colors ${
                  input.brandName === preset.brandName
                    ? 'border-[var(--accent)] bg-[var(--accent-soft-strong)] text-[var(--accent)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {preset.brandName}
              </button>
            ))}
          </div>
        </div>

        {/* Studio Workspace Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Prompt & Parameter Configurator */}
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 lg:col-span-4">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                INPUT PARAMETERS
              </span>
              <span className="font-mono-tech text-[11px] text-[var(--accent)]">LIVE MODEL</span>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-1.5 block font-mono-tech text-xs text-[var(--text-secondary)]">
                  BRAND / PRODUCT NAME
                </label>
                <input
                  type="text"
                  value={input.brandName}
                  onChange={(e) => setInput({ ...input, brandName: e.target.value })}
                  placeholder="e.g. kevinmarketing"
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono-tech text-xs text-[var(--text-secondary)]">
                  VALUE PROPOSITION / PITCH
                </label>
                <textarea
                  rows={3}
                  value={input.productPitch}
                  onChange={(e) => setInput({ ...input, productPitch: e.target.value })}
                  className="w-full resize-none rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono-tech text-xs text-[var(--text-secondary)]">
                  INDUSTRY VERTICAL
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {INDUSTRIES.map((ind) => (
                    <button
                      key={ind}
                      type="button"
                      onClick={() => setInput({ ...input, industry: ind })}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        input.industry === ind
                          ? 'border-[var(--accent)] bg-[var(--accent-soft-strong)] text-[var(--accent)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {ind}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block font-mono-tech text-xs text-[var(--text-secondary)]">
                    PRIMARY GOAL
                  </label>
                  <select
                    value={input.goal}
                    onChange={(e) => setInput({ ...input, goal: e.target.value as GoalOption })}
                    className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
                  >
                    {GOALS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono-tech text-xs text-[var(--text-secondary)]">
                    BRAND TONE
                  </label>
                  <select
                    value={input.tone}
                    onChange={(e) => setInput({ ...input, tone: e.target.value as ToneOption })}
                    className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
                  >
                    {TONES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="font-mono-tech text-xs text-[var(--text-secondary)]">
                    MONTHLY MEDIA BUDGET
                  </label>
                  <span className="font-mono-tech text-sm font-semibold text-[var(--accent)]">
                    ${input.monthlyBudget.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={4000}
                  max={80000}
                  step={2000}
                  value={input.monthlyBudget}
                  onChange={(e) => setInput({ ...input, monthlyBudget: Number(e.target.value) })}
                  className="hulu-slider"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => runSynthesis(input, remixSeed)}
                  disabled={isSynthesizing}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-ink)] transition-all hover:bg-[var(--accent-hover)] disabled:opacity-60"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>{isSynthesizing ? 'Synthesizing...' : 'Generate Blueprint'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextSeed = remixSeed + 1;
                    setRemixSeed(nextSeed);
                    runSynthesis(input, nextSeed);
                  }}
                  title="Remix headline and hook angles"
                  className="inline-flex items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3.5 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <RefreshCw className={`h-4 w-4 ${isSynthesizing ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Live AI Output & Copilot Panel */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] lg:col-span-8">
            {/* Output Tabs Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/60 px-5 py-3.5">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'strategy', label: '01 / Strategy & Mix', icon: Target },
                  { id: 'copy', label: '02 / Copy & Hooks', icon: Zap },
                  { id: 'sprint', label: '03 / 30-Day Sprint', icon: Calendar },
                  { id: 'copilot', label: '04 / AI Copilot Chat', icon: Bot },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id as ResultTab)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono-tech text-xs transition-colors ${
                        active
                          ? 'bg-[var(--accent)] font-semibold text-[var(--accent-ink)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleExportBrief}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Download className="h-3.5 w-3.5" />
                Export .MD
              </button>
            </div>

            {/* Synthesis Loading Overlay */}
            {isSynthesizing ? (
              <div className="flex flex-1 flex-col justify-center p-8 sm:p-12">
                <div className="mx-auto w-full max-w-md rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-terminal)] p-6">
                  <div className="mb-4 flex items-center gap-2 font-mono-tech text-xs text-[#1CE783]">
                    <span className="h-2 w-2 animate-ping rounded-full bg-[#1CE783]" />
                    KEVIN.AI SYNTHESIS ENGINE RUNNING
                  </div>
                  <div className="space-y-2.5 font-mono-tech text-xs">
                    {SYNTHESIS_STEPS.map((step, i) => (
                      <div
                        key={step}
                        className={`transition-opacity duration-200 ${
                          stepProgress >= i + 1 ? 'text-[#E6F0EA] opacity-100' : 'text-[#5E7066] opacity-40'
                        }`}
                      >
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 p-6">
                {activeTab === 'strategy' && (
                  <div className="animate-fade-up space-y-6">
                    {/* Positioning Thesis */}
                    <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] p-4">
                      <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent)]">
                        POSITIONING THESIS // GENERATED AT {output.generatedAt}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                        {output.positioningThesis}
                      </p>
                    </div>

                    {/* Projected Metrics */}
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {[
                        { label: 'Est. Blended ROAS', val: output.projectedMetrics.estimatedRoas },
                        { label: 'Qualified Leads', val: output.projectedMetrics.projectedLeads },
                        { label: 'Projected CAC Lift', val: output.projectedMetrics.cacReduction },
                        { label: 'Payback Window', val: output.projectedMetrics.paybackWindow },
                      ].map((kpi) => (
                        <div
                          key={kpi.label}
                          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-3.5"
                        >
                          <p className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                            {kpi.label}
                          </p>
                          <p className="mt-1 font-display text-xl font-bold text-[var(--accent)]">
                            {kpi.val}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Channel Allocation Breakdown */}
                    <div>
                      <p className="mb-3 font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                        RECOMMENDED CHANNEL ALLOCATION (${input.monthlyBudget.toLocaleString()}/MO)
                      </p>
                      <div className="space-y-3">
                        {output.channels.map((ch) => (
                          <div
                            key={ch.channel}
                            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <p className="text-sm font-semibold text-[var(--text-primary)]">
                                  {ch.channel}
                                </p>
                                <p className="text-xs text-[var(--text-secondary)]">{ch.role}</p>
                              </div>
                              <div className="text-right font-mono-tech">
                                <span className="text-sm font-bold text-[var(--accent)]">
                                  ${ch.budgetAmount.toLocaleString()}
                                </span>
                                <span className="ml-2 text-xs text-[var(--text-muted)]">
                                  ({ch.percentage}% · {ch.projectedRoas})
                                </span>
                              </div>
                            </div>
                            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-secondary)]">
                              <div
                                className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
                                style={{ width: `${ch.percentage}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'copy' && (
                  <div className="animate-fade-up space-y-5">
                    {/* Hero Copy */}
                    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-mono-tech text-[11px] uppercase text-[var(--accent)]">
                          LANDING HERO LOCKUP
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy('hero', `${output.heroHeadline}\n${output.heroSubhead}`)
                          }
                          className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--text-secondary)] hover:text-[var(--accent)]"
                        >
                          {copiedKey === 'hero' ? (
                            <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          {copiedKey === 'hero' ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                        {output.heroHeadline}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--text-secondary)]">
                        {output.heroSubhead}
                      </p>
                    </div>

                    {/* Social Hooks */}
                    <div className="grid gap-3 md:grid-cols-3">
                      {output.socialHooks.map((item, idx) => (
                        <div
                          key={item.platform}
                          className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4"
                        >
                          <div>
                            <div className="mb-2 flex items-center justify-between">
                              <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--accent)]">
                                {item.platform}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopy(`hook-${idx}`, item.hook)}
                                className="text-[var(--text-muted)] hover:text-[var(--accent)]"
                                aria-label="Copy hook"
                              >
                                {copiedKey === `hook-${idx}` ? (
                                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5" />
                                )}
                              </button>
                            </div>
                            <p className="text-xs leading-relaxed text-[var(--text-primary)]">
                              “{item.hook}”
                            </p>
                          </div>
                          <p className="mt-3 font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                            ANGLE: {item.angle}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* 25s Video Script & Email Sequence */}
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4">
                        <p className="mb-2 font-mono-tech text-[11px] uppercase text-[var(--accent)]">
                          AD SCRIPT // {output.adScript.format}
                        </p>
                        <div className="space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          <p>
                            <strong className="text-[var(--text-primary)]">0–3s Hook:</strong>{' '}
                            {output.adScript.hook0to3s}
                          </p>
                          <p>
                            <strong className="text-[var(--text-primary)]">3–18s Body:</strong>{' '}
                            {output.adScript.body3to18s}
                          </p>
                          <p>
                            <strong className="text-[var(--text-primary)]">18–25s CTA:</strong>{' '}
                            {output.adScript.cta18to25s}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4">
                        <p className="mb-2 font-mono-tech text-[11px] uppercase text-[var(--accent)]">
                          3-EMAIL ACTIVATION SEQUENCE
                        </p>
                        <div className="space-y-2.5">
                          {output.emailSequence.map((em) => (
                            <div
                              key={em.step}
                              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-2.5"
                            >
                              <p className="font-mono-tech text-[10px] text-[var(--accent)]">
                                {em.step}
                              </p>
                              <p className="text-xs font-semibold text-[var(--text-primary)]">
                                {em.subject}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                                {em.preview}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'sprint' && (
                  <div className="animate-fade-up grid gap-4 sm:grid-cols-2">
                    {output.sprintPlan.map((wk) => (
                      <div
                        key={wk.week}
                        className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                              {wk.week}
                            </span>
                            <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--accent)]">
                              SPRINT GATE
                            </span>
                          </div>
                          <h4 className="mt-2 font-display text-lg font-bold text-[var(--text-primary)]">
                            {wk.focus}
                          </h4>
                          <ul className="mt-3 space-y-2 text-xs text-[var(--text-secondary)]">
                            {wk.tasks.map((t) => (
                              <li key={t} className="flex items-start gap-2">
                                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                                <span>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="mt-4 border-t border-[var(--border-hairline)] pt-3 font-mono-tech text-[11px] text-[var(--text-primary)]">
                          GATE: <span className="text-[var(--accent)]">{wk.kpiGate}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'copilot' && (
                  <div className="animate-fade-up flex h-full flex-col justify-between space-y-4">
                    {/* Quick Prompts */}
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Make hooks sharper for CTOs',
                        'Cut budget by 30%',
                        'Design a 4-section landing wireframe',
                      ].map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => handleSendChat(q)}
                          className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          + {q}
                        </button>
                      ))}
                    </div>

                    {/* Chat Log */}
                    <div className="max-h-72 space-y-3 overflow-y-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4">
                      {chatMessages.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`flex flex-col ${
                            msg.role === 'user' ? 'items-end' : 'items-start'
                          }`}
                        >
                          <div
                            className={`max-w-[88%] rounded-xl px-4 py-2.5 text-xs leading-relaxed ${
                              msg.role === 'user'
                                ? 'bg-[var(--accent)] font-medium text-[var(--accent-ink)]'
                                : 'border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                            }`}
                          >
                            {msg.tag && (
                              <p className="mb-1 font-mono-tech text-[10px] uppercase text-[var(--accent)]">
                                // {msg.tag}
                              </p>
                            )}
                            <p className="whitespace-pre-line">{msg.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Input Box */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSendChat();
                      }}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder={`Ask kevin.ai to refine ${input.brandName}'s campaign...`}
                        className="flex-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
                      >
                        <Send className="h-4 w-4" />
                        <span>Send</span>
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
