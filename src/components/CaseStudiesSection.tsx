import React, { useState } from 'react';
import { ArrowUpRight, TrendingUp, X } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/marketingData';

const CATEGORIES = ['All', 'Paid Growth', 'Brand System', 'AI Funnels'] as const;

export const CaseStudiesSection: React.FC = () => {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  const visibleStudies =
    filter === 'All' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.category === filter);

  return (
    <section
      id="work"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Pills */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
              [ 03 // VERIFIED GROWTH DEPLOYMENTS ]
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Selected{' '}
              <span className="font-editorial font-normal italic text-[var(--accent)]">
                Case Architecture.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-4 py-1.5 font-mono-tech text-xs transition-colors ${
                  filter === cat
                    ? 'border-[var(--accent)] bg-[var(--accent)] font-semibold text-[var(--accent-ink)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleStudies.map((study) => {
            const maxPoint = Math.max(...study.monthlyGrowth);
            return (
              <article
                key={study.id}
                onClick={() => setActiveStudy(study)}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] sm:p-8"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[var(--accent)]">
                        {study.category}
                      </span>
                      <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                        {study.year}
                      </span>
                    </div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    {study.client}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[var(--text-primary)]">
                    {study.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {study.summary}
                  </p>
                </div>

                {/* Bottom Telemetry Bar */}
                <div className="mt-8 border-t border-[var(--border-hairline)] pt-5">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-4xl font-bold text-[var(--accent)]">
                        {study.heroMetric}
                      </p>
                      <p className="font-mono-tech text-[11px] uppercase text-[var(--text-muted)]">
                        {study.heroMetricLabel}
                      </p>
                    </div>

                    {/* Mini Sparkline */}
                    <div className="flex h-12 items-end gap-1.5" aria-hidden="true">
                      {study.monthlyGrowth.map((val, i) => (
                        <div
                          key={i}
                          className="w-2.5 rounded-t bg-[var(--accent-soft-strong)] transition-all group-hover:bg-[var(--accent)]"
                          style={{ height: `${Math.max(18, (val / maxPoint) * 100)}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {study.secondaryMetrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2"
                      >
                        <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                          {m.label}
                        </p>
                        <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Slide-Over / Modal Reader */}
      {activeStudy && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
          onClick={() => setActiveStudy(null)}
        >
          <div
            className="h-full w-full max-w-2xl overflow-y-auto border-l border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-8 flex items-center justify-between border-b border-[var(--border-hairline)] pb-5">
              <div>
                <span className="font-mono-tech text-xs uppercase text-[var(--accent)]">
                  CASE DOSSIER // {activeStudy.category}
                </span>
                <h3 className="mt-1 font-display text-3xl font-bold text-[var(--text-primary)]">
                  {activeStudy.client}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveStudy(null)}
                className="rounded-xl border border-[var(--border-hairline)] p-2 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                aria-label="Close case study"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6">
              <p className="font-display text-xl font-semibold leading-snug text-[var(--text-primary)]">
                {activeStudy.headline}
              </p>

              {/* Highlight Banner */}
              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--accent-soft)] p-5 sm:grid-cols-4">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                    PRIMARY LIFT
                  </p>
                  <p className="font-display text-2xl font-bold text-[var(--accent)]">
                    {activeStudy.heroMetric}
                  </p>
                </div>
                {activeStudy.secondaryMetrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                      {m.label}
                    </p>
                    <p className="font-display text-xl font-bold text-[var(--text-primary)]">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Challenge / Architecture / Outcome */}
              <div className="space-y-4">
                {[
                  { title: '01 // THE BOTTLENECK', body: activeStudy.challenge },
                  { title: '02 // DEPLOYED ARCHITECTURE', body: activeStudy.architecture },
                  { title: '03 // COMPOUNDING OUTCOME', body: activeStudy.outcome },
                ].map((sec) => (
                  <div
                    key={sec.title}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4"
                  >
                    <p className="font-mono-tech text-[11px] font-semibold text-[var(--accent)]">
                      {sec.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Channel Breakdown */}
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5">
                <div className="mb-4 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[var(--accent)]" />
                  <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-primary)]">
                    ATTRIBUTION & CHANNEL MIX
                  </p>
                </div>
                <div className="space-y-3">
                  {activeStudy.channels.map((ch) => (
                    <div key={ch.name}>
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="font-medium text-[var(--text-primary)]">{ch.name}</span>
                        <span className="font-mono-tech text-[var(--accent)]">
                          {ch.share}% · {ch.roas} ROAS
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                        <div
                          className="h-full rounded-full bg-[var(--accent)]"
                          style={{ width: `${ch.share}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables */}
              <div>
                <p className="mb-2.5 font-mono-tech text-xs uppercase text-[var(--text-muted)]">
                  SHIPPED DELIVERABLES
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeStudy.deliverables.map((d) => (
                    <span
                      key={d}
                      className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-1 text-xs text-[var(--text-secondary)]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <a
                  href="#pricing"
                  onClick={() => setActiveStudy(null)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3.5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                >
                  Architect Similar Results for Your Brand →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
