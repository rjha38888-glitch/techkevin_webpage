import React, { useState } from 'react';
import { Check, CheckCircle2, Copy, Send } from 'lucide-react';
import { PRICING_TIERS } from '../data/marketingData';

const DELIVERABLE_SCOPES = [
  'Template Customization',
  'Positioning Schema',
  'Paid Social & Search',
  'AI Copilot Setup',
  'Brand Visual System',
  'CRO & Attribution',
];

export const PricingAndBriefSection: React.FC = () => {
  const [annualBilling, setAnnualBilling] = useState(true);
  const [selectedTier, setSelectedTier] = useState('Growth Architecture');
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    'Positioning Schema',
    'AI Copilot Setup',
  ]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [timeline, setTimeline] = useState('Within 14 Days');
  const [notes, setNotes] = useState('');
  const [submittedReceipt, setSubmittedReceipt] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  };

  const handleSelectTier = (tierName: string) => {
    setSelectedTier(tierName);
    document.querySelector('#brief-builder')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setFormError('Please enter your name and a valid work email address.');
      return;
    }
    setFormError(null);
    const receipt = `KEVINMARKETING PROJECT BRIEF // REF-${Math.floor(1000 + Math.random() * 9000)}
Contact: ${name.trim()} (${email.trim()})
Brand: ${company.trim() || 'Not specified'}
Selected Tier: ${selectedTier} (${annualBilling ? 'Quarterly / Discounted' : 'Monthly'})
Timeline: ${timeline}
Scopes: ${selectedScopes.join(', ') || 'Full Growth Audit'}
Notes: ${notes.trim() || 'Ready for 14-day kickoff sprint.'}`;
    setSubmittedReceipt(receipt);
  };

  const handleCopyReceipt = async () => {
    if (!submittedReceipt) return;
    try {
      await navigator.clipboard.writeText(submittedReceipt);
      setCopiedReceipt(true);
      setTimeout(() => setCopiedReceipt(false), 1600);
    } catch {
      setCopiedReceipt(false);
    }
  };

  return (
    <section
      id="pricing"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Pricing Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
              [ 06 // LICENSING & ENGAGEMENT ]
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Transparent{' '}
              <span className="font-editorial font-normal italic text-[var(--accent)]">
                architecture tiers.
              </span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1.5">
            <button
              type="button"
              onClick={() => setAnnualBilling(false)}
              className={`rounded-lg px-3.5 py-1.5 font-mono-tech text-xs transition-colors ${
                !annualBilling
                  ? 'bg-[var(--accent)] font-semibold text-[var(--accent-ink)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnualBilling(true)}
              className={`rounded-lg px-3.5 py-1.5 font-mono-tech text-xs transition-colors ${
                annualBilling
                  ? 'bg-[var(--accent)] font-semibold text-[var(--accent-ink)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Quarterly / License (Save 18%)
            </button>
          </div>
        </div>

        {/* 3 Tiers Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-2xl border p-7 transition-all ${
                tier.highlighted
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] shadow-lg'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs text-[var(--accent)]">{tier.index}</span>
                  {tier.badge && (
                    <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 font-mono-tech text-[10px] font-bold text-[var(--accent-ink)]">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)]">
                  {tier.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {tier.tagline}
                </p>

                <div className="my-6 border-y border-[var(--border-hairline)] py-5">
                  <span className="font-display text-4xl font-bold text-[var(--text-primary)]">
                    {annualBilling ? tier.annualPrice : tier.monthlyPrice}
                  </span>
                  <span className="ml-2 font-mono-tech text-xs text-[var(--text-muted)]">
                    {tier.id === 'template' ? 'one-time license' : '/ month'}
                  </span>
                </div>

                <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelectTier(tier.name)}
                className={`mt-8 w-full rounded-xl py-3 text-sm font-semibold transition-all ${
                  tier.highlighted
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Interactive Project Brief Builder */}
        <div
          id="brief-builder"
          className="mt-20 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-10"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
                [ 07 // INTERACTIVE BRIEF BUILDER ]
              </p>
              <h3 className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)]">
                Configure your kickoff sprint.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Select your scopes and timeline. Submitting generates an instant architectural
                brief receipt you can copy straight into Slack, Notion, or Linear.
              </p>

              <div className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4">
                <p className="font-mono-tech text-[11px] uppercase text-[var(--text-muted)]">
                  ACTIVE SELECTION
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[var(--accent)]">
                  {selectedTier}
                </p>
                <p className="mt-1 font-mono-tech text-xs text-[var(--text-secondary)]">
                  {selectedScopes.length} modules selected · {timeline}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submittedReceipt ? (
                <div className="animate-fade-up rounded-2xl border border-[var(--border-strong)] bg-[var(--accent-soft)] p-6">
                  <div className="mb-4 flex items-center gap-2.5 text-[var(--accent)]">
                    <CheckCircle2 className="h-6 w-6" />
                    <h4 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      Brief Synthesized & Logged
                    </h4>
                  </div>
                  <pre className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-terminal)] p-4 font-mono-tech text-xs leading-6 text-[#1CE783]">
                    {submittedReceipt}
                  </pre>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleCopyReceipt}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-ink)]"
                    >
                      {copiedReceipt ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedReceipt ? 'Copied Receipt' : 'Copy Brief Summary'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedReceipt(null)}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)]"
                    >
                      Edit Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="mb-2 block font-mono-tech text-xs text-[var(--text-secondary)]">
                      DELIVERABLE MODULES
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {DELIVERABLE_SCOPES.map((scope) => {
                        const active = selectedScopes.includes(scope);
                        return (
                          <button
                            key={scope}
                            type="button"
                            onClick={() => toggleScope(scope)}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                              active
                                ? 'border-[var(--accent)] bg-[var(--accent-soft-strong)] text-[var(--accent)]'
                                : 'border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {active ? '✓ ' : '+ '}
                            {scope}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-mono-tech text-xs text-[var(--text-secondary)]">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono-tech text-xs text-[var(--text-secondary)]">
                        WORK EMAIL *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-mono-tech text-xs text-[var(--text-secondary)]">
                        BRAND / URL
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="https://yourbrand.com"
                        className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono-tech text-xs text-[var(--text-secondary)]">
                        TARGET LAUNCH
                      </label>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
                      >
                        <option>Immediately (This Week)</option>
                        <option>Within 14 Days</option>
                        <option>Next Quarter</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-mono-tech text-xs text-[var(--text-secondary)]">
                      GROWTH GOALS / CONTEXT
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your current funnel, target CAC, or launch date..."
                      className="w-full resize-none rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
                    />
                  </div>

                  {formError && (
                    <p className="font-mono-tech text-xs text-rose-400">{formError}</p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    Generate Kickoff Brief
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
