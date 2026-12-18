import React, { useMemo, useState } from 'react';
import { Calculator, Check, Code, Copy, Package } from 'lucide-react';
import { TEMPLATE_MODULES, TemplateModule } from '../data/marketingData';

const MODULE_CATEGORIES = [
  'All',
  'Landing Systems',
  'AI Prompts',
  'Ad Matrices',
  'Dashboards',
] as const;

export const RoiSimulatorAndKit: React.FC = () => {
  // ROI Simulator State
  const [monthlySpend, setMonthlySpend] = useState(15000);
  const [currentCvr, setCurrentCvr] = useState(1.8);
  const [acv, setAcv] = useState(2400);
  const [cpc, setCpc] = useState(3.8);

  // Template Explorer State
  const [moduleCategory, setModuleCategory] =
    useState<(typeof MODULE_CATEGORIES)[number]>('All');
  const [selectedModule, setSelectedModule] = useState<TemplateModule>(TEMPLATE_MODULES[0]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const simulation = useMemo(() => {
    const clicks = monthlySpend / cpc;
    const baseConversions = clicks * (currentCvr / 100);
    const baseRevenue = Math.round(baseConversions * acv);

    // kevinmarketing architectural lift assumptions: +38% CVR from positioning + 18% lower effective CPC from creative matrix
    const archCpc = cpc * 0.82;
    const archCvr = currentCvr * 1.42;
    const archClicks = monthlySpend / archCpc;
    const archConversions = archClicks * (archCvr / 100);
    const archRevenue = Math.round(archConversions * acv);

    const monthlyDelta = archRevenue - baseRevenue;
    const annualDelta = monthlyDelta * 12;
    const baseRoas = (baseRevenue / monthlySpend).toFixed(1);
    const archRoas = (archRevenue / monthlySpend).toFixed(1);

    return {
      baseRevenue,
      archRevenue,
      monthlyDelta,
      annualDelta,
      baseRoas,
      archRoas,
      archCvr: archCvr.toFixed(2),
    };
  }, [monthlySpend, currentCvr, acv, cpc]);

  const filteredModules =
    moduleCategory === 'All'
      ? TEMPLATE_MODULES
      : TEMPLATE_MODULES.filter((m) => m.category === moduleCategory);

  const handleCopySnippet = async (mod: TemplateModule) => {
    try {
      await navigator.clipboard.writeText(mod.snippet);
      setCopiedId(mod.id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="roi-kit"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-secondary)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8">
        {/* PART 1: ROI SIMULATOR */}
        <div>
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
                <Calculator className="h-3.5 w-3.5" />
                [ 04 // INTERACTIVE PIPELINE & ROI SIMULATOR ]
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Model your{' '}
                <span className="font-editorial font-normal italic text-[var(--accent)]">
                  compounding lift.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[var(--text-secondary)]">
              Adjust your current funnel numbers to project 12-month revenue expansion when pairing
              creative velocity with high-clarity positioning.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Sliders */}
            <div className="space-y-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 lg:col-span-5">
              <div>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-mono-tech text-[var(--text-secondary)]">
                    MONTHLY AD SPEND
                  </span>
                  <span className="font-mono-tech font-bold text-[var(--accent)]">
                    ${monthlySpend.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={5000}
                  max={100000}
                  step={2500}
                  value={monthlySpend}
                  onChange={(e) => setMonthlySpend(Number(e.target.value))}
                  className="hulu-slider"
                />
              </div>

              <div>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-mono-tech text-[var(--text-secondary)]">
                    LANDING PAGE CVR
                  </span>
                  <span className="font-mono-tech font-bold text-[var(--accent)]">
                    {currentCvr.toFixed(1)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.6}
                  max={6.0}
                  step={0.2}
                  value={currentCvr}
                  onChange={(e) => setCurrentCvr(Number(e.target.value))}
                  className="hulu-slider"
                />
              </div>

              <div>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-mono-tech text-[var(--text-secondary)]">
                    AVERAGE DEAL / ORDER VALUE
                  </span>
                  <span className="font-mono-tech font-bold text-[var(--accent)]">
                    ${acv.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={120}
                  max={10000}
                  step={120}
                  value={acv}
                  onChange={(e) => setAcv(Number(e.target.value))}
                  className="hulu-slider"
                />
              </div>

              <div>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-mono-tech text-[var(--text-secondary)]">
                    BLENDED CPC
                  </span>
                  <span className="font-mono-tech font-bold text-[var(--accent)]">
                    ${cpc.toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={14.0}
                  step={0.2}
                  value={cpc}
                  onChange={(e) => setCpc(Number(e.target.value))}
                  className="hulu-slider"
                />
              </div>
            </div>

            {/* Output Comparison */}
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase text-[var(--text-muted)]">
                      PROJECTED 12-MONTH REVENUE DELTA
                    </p>
                    <p className="mt-1 font-display text-4xl font-bold text-[var(--accent)] sm:text-5xl">
                      +${simulation.annualDelta.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] px-4 py-2.5 text-right">
                    <p className="font-mono-tech text-[10px] uppercase text-[var(--accent)]">
                      MONTHLY NET LIFT
                    </p>
                    <p className="font-display text-xl font-bold text-[var(--text-primary)]">
                      +${simulation.monthlyDelta.toLocaleString()}/mo
                    </p>
                  </div>
                </div>

                {/* Side-by-side Bar Comparison */}
                <div className="mt-8 space-y-6">
                  <div>
                    <div className="mb-2 flex justify-between text-xs">
                      <span className="font-medium text-[var(--text-secondary)]">
                        Current Baseline ({simulation.baseRoas}x ROAS · {currentCvr.toFixed(1)}% CVR)
                      </span>
                      <span className="font-mono-tech font-semibold text-[var(--text-primary)]">
                        ${simulation.baseRevenue.toLocaleString()}/mo
                      </span>
                    </div>
                    <div className="h-4 w-full overflow-hidden rounded-full bg-[var(--bg-primary)]">
                      <div
                        className="h-full rounded-full bg-[var(--text-muted)] transition-all duration-300"
                        style={{
                          width: `${Math.min(
                            100,
                            (simulation.baseRevenue / simulation.archRevenue) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex justify-between text-xs">
                      <span className="font-semibold text-[var(--text-primary)]">
                        With kevinmarketing Architecture ({simulation.archRoas}x ROAS ·{' '}
                        {simulation.archCvr}% CVR)
                      </span>
                      <span className="font-mono-tech font-bold text-[var(--accent)]">
                        ${simulation.archRevenue.toLocaleString()}/mo
                      </span>
                    </div>
                    <div className="h-4 w-full overflow-hidden rounded-full bg-[var(--bg-primary)]">
                      <div
                        className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                        style={{ width: '100%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-8 border-t border-[var(--border-hairline)] pt-4 font-mono-tech text-[11px] text-[var(--text-muted)]">
                MODEL ASSUMPTIONS: +42% RELATIVE LANDING CVR LIFT VIA POSITIONING SCHEMA & −18%
                CPC VIA 14-DAY CREATIVE MATRIX REFRESH.
              </p>
            </div>
          </div>
        </div>

        {/* PART 2: MODULAR TEMPLATE KIT EXPLORER */}
        <div>
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
                <Package className="h-3.5 w-3.5" />
                [ 05 // KEVINMARKETING TEMPLATE KIT ]
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
                Every module ready to clone & deploy.
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {MODULE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setModuleCategory(cat)}
                  className={`rounded-lg border px-3 py-1.5 font-mono-tech text-xs transition-colors ${
                    moduleCategory === cat
                      ? 'border-[var(--accent)] bg-[var(--accent-soft-strong)] text-[var(--accent)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {filteredModules.map((mod) => {
                const isSelected = selectedModule.id === mod.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedModule(mod)}
                    className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                      isSelected
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                          {mod.code}
                        </span>
                        <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                          {mod.readiness}
                        </span>
                      </div>
                      <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {mod.name}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {mod.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Code Preview Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-terminal)] p-6 lg:col-span-5">
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-[#1CE783]" />
                    <span className="font-mono-tech text-xs text-[#E6F0EA]">
                      {selectedModule.code} // {selectedModule.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopySnippet(selectedModule)}
                    className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono-tech text-[11px] text-[#E6F0EA] hover:border-[#1CE783]"
                  >
                    {copiedId === selectedModule.id ? (
                      <Check className="h-3 w-3 text-[#1CE783]" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {copiedId === selectedModule.id ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <pre className="overflow-x-auto font-mono-tech text-xs leading-7 text-[#1CE783]">
                  {selectedModule.snippet}
                </pre>
              </div>
              <p className="mt-6 border-t border-white/10 pt-4 font-mono-tech text-[11px] text-[#8FA89A]">
                CATEGORY: {selectedModule.category.toUpperCase()} · READY FOR REACT 19 + TAILWIND V4
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
