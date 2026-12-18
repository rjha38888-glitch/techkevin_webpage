import React, { useState } from 'react';
import { Check, Code2, Copy, Cpu, GitBranch, Sigma } from 'lucide-react';
import { ARCHITECTURE_LAYERS } from '../data/marketingData';

type InspectorTab = 'flow' | 'schema' | 'formula';

export const ArchitectureBlueprint: React.FC = () => {
  const [selectedId, setSelectedId] = useState(ARCHITECTURE_LAYERS[0].id);
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('flow');
  const [copied, setCopied] = useState(false);

  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === selectedId) ?? ARCHITECTURE_LAYERS[0];

  const handleCopySchema = async () => {
    const content =
      inspectorTab === 'formula' ? activeLayer.formulaText : activeLayer.schemaCode;
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="architecture"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
              [ 01 // THE CONTENT & GROWTH ARCHITECTURE ]
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Marketing engineered like{' '}
              <span className="font-editorial font-normal italic text-[var(--accent)]">
                clean infrastructure.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Inspired by modern content architectures: instead of disconnected campaigns, every
            kevinmarketing deployment runs on four modular, agent-ready layers.
          </p>
        </div>

        {/* Interactive 2-Column Architectural Workbench */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Layer Selector */}
          <div className="space-y-3 lg:col-span-5">
            {ARCHITECTURE_LAYERS.map((layer) => {
              const isSelected = layer.id === activeLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedId(layer.id)}
                  className={`group w-full rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] shadow-sm'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono-tech text-xs font-semibold ${
                        isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      LAYER {layer.index}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {layer.subtitle}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                    {layer.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {layer.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Live Blueprint Inspector */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
              {/* Top Inspector Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[var(--accent)]" />
                  <span className="font-mono-tech text-xs font-medium text-[var(--text-primary)]">
                    {activeLayer.id}.architecture.ts
                  </span>
                </div>

                <div className="flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-1">
                  <button
                    type="button"
                    onClick={() => setInspectorTab('flow')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
                      inspectorTab === 'flow'
                        ? 'bg-[var(--accent)] font-semibold text-[var(--accent-ink)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <GitBranch className="h-3 w-3" />
                    FLOW
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectorTab('schema')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
                      inspectorTab === 'schema'
                        ? 'bg-[var(--accent)] font-semibold text-[var(--accent-ink)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Code2 className="h-3 w-3" />
                    SCHEMA
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectorTab('formula')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
                      inspectorTab === 'formula'
                        ? 'bg-[var(--accent)] font-semibold text-[var(--accent-ink)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Sigma className="h-3 w-3" />
                    FORMULA
                  </button>
                </div>
              </div>

              {/* Main Inspector Canvas */}
              <div className="flex-1 p-6">
                {/* KPI Badges */}
                <div className="mb-6 grid grid-cols-3 gap-3">
                  {activeLayer.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-3.5"
                    >
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        {m.label}
                      </p>
                      <p className="mt-1 font-display text-2xl font-bold text-[var(--accent)]">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                {inspectorTab === 'flow' && (
                  <div className="space-y-4">
                    <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      EXECUTION PIPELINE // {activeLayer.title.toUpperCase()}
                    </p>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {activeLayer.flowNodes.map((node, idx) => (
                        <div
                          key={node.step}
                          className="relative rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4"
                        >
                          <div className="mb-2 flex items-center justify-between">
                            <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[var(--accent)]">
                              0{idx + 1} // {node.step}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-[var(--text-primary)]">
                            {node.role}
                          </p>
                          <p className="mt-2 font-mono-tech text-xs text-[var(--text-secondary)]">
                            → {node.output}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {inspectorTab === 'schema' && (
                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-terminal)] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] text-[#8FA89A]">
                        agent-ready-context.json
                      </span>
                      <button
                        type="button"
                        onClick={handleCopySchema}
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono-tech text-[11px] text-[#E6F0EA] transition-colors hover:border-[#1CE783]/50 hover:text-[#1CE783]"
                      >
                        {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        {copied ? 'Copied' : 'Copy JSON'}
                      </button>
                    </div>
                    <pre className="overflow-x-auto font-mono-tech text-xs leading-6 text-[#1CE783]">
                      {activeLayer.schemaCode}
                    </pre>
                  </div>
                )}

                {inspectorTab === 'formula' && (
                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-terminal)] p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] text-[#8FA89A]">
                        decision-telemetry.math
                      </span>
                      <button
                        type="button"
                        onClick={handleCopySchema}
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono-tech text-[11px] text-[#E6F0EA] transition-colors hover:border-[#1CE783]/50 hover:text-[#1CE783]"
                      >
                        {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        {copied ? 'Copied' : 'Copy Formula'}
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap font-mono-tech text-sm leading-7 text-[#E6F0EA]">
                      {activeLayer.formulaText}
                    </pre>
                  </div>
                )}
              </div>

              {/* Deliverables Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-6 py-4">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  INCLUDED ARTIFACTS:
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeLayer.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-1 text-xs text-[var(--text-secondary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
