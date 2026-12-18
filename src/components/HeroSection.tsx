import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Layers, Sparkles, Terminal } from 'lucide-react';

interface HeroSectionProps {
  theme: 'obsidian' | 'paper';
  onOpenAiPreset: (presetIndex: number) => void;
}

const HERO_METRICS = [
  { label: 'BLENDED ROAS', value: '4.8x', delta: '+62% vs baseline' },
  { label: 'PIPELINE VELOCITY', value: '+312%', delta: 'Avg 90d lift' },
  { label: 'CREATIVE CADENCE', value: '14 DAYS', delta: '24+ variants / sprint' },
  { label: 'SIGNAL ACCURACY', value: '96.4%', delta: 'Server-side CAPI' },
];

const MARQUEE_ITEMS = [
  'POSITIONING SCHEMA',
  'HULU-GRADE VISUAL SYSTEMS',
  'AI CAMPAIGN ARCHITECT',
  'SERVER-SIDE ATTRIBUTION',
  'CREATIVE MATRIX 3×3',
  'PIPELINE VELOCITY',
  'AGENT-READY BRAND KIT',
  'PROGRAMMATIC GEO & SEO',
];

export const HeroSection: React.FC<HeroSectionProps> = ({ theme, onOpenAiPreset }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const [activeTaglineIndex, setActiveTaglineIndex] = useState(0);

  const rotatingFocus = [
    'Positioning Systems',
    'AI Demand Engines',
    'Conversion Flagships',
    'Creative Matrices',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTaglineIndex((prev) => (prev + 1) % rotatingFocus.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // Interactive cursor-reactive architectural dot & vector canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let tick = 0;
    const draw = () => {
      tick += 0.018;
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const spacing = 44;
      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(h / spacing) + 1;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      const baseDot =
        theme === 'obsidian' ? 'rgba(152, 171, 160, 0.22)' : 'rgba(20, 31, 25, 0.16)';
      const accentRgb = theme === 'obsidian' ? '28, 231, 131' : '19, 184, 102';

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * spacing;
          const y = r * spacing;
          const dx = x - mx;
          const dy = y - my;
          const dist = Math.hypot(dx, dy);
          const wave = Math.sin(c * 0.35 + tick) * Math.cos(r * 0.35 + tick) * 0.5 + 0.5;

          if (dist < 170) {
            const strength = 1 - dist / 170;
            ctx.fillStyle = `rgba(${accentRgb}, ${0.25 + strength * 0.72})`;
            ctx.beginPath();
            ctx.arc(x, y, 1.5 + strength * 2.4, 0, Math.PI * 2);
            ctx.fill();

            if (dist < 95) {
              ctx.strokeStyle = `rgba(${accentRgb}, ${strength * 0.28})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(mx, my);
              ctx.stroke();
            }
          } else {
            ctx.fillStyle = wave > 0.86 ? `rgba(${accentRgb}, 0.22)` : baseDot;
            ctx.beginPath();
            ctx.arc(x, y, wave > 0.86 ? 1.8 : 1.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseRef.current = { x: -1000, y: -1000 };
      }}
      className="relative overflow-hidden border-b border-[var(--border-hairline)]"
    >
      {/* Interactive Canvas Field */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      />
      <div className="hulu-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20 lg:px-8 lg:pb-24">
        {/* Top Metadata Telemetry Row (Content Architecture nod) */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1 font-mono-tech text-[11px] font-medium text-[var(--accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              AGENT-READY MARKETING TEMPLATE // KEVINMARKETING
            </span>
            <span className="hidden font-mono-tech text-xs text-[var(--text-muted)] md:inline">
              [ SYS: OBSIDIAN + HULU MINT ]
            </span>
          </div>
          <div className="font-mono-tech text-xs text-[var(--text-secondary)]">
            ACTIVE FOCUS:{' '}
            <span className="text-[var(--accent)]">{rotatingFocus[activeTaglineIndex]}</span>
          </div>
        </div>

        {/* Main Oversized Architectural Display Headline */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-5xl font-bold leading-[0.94] tracking-[-0.04em] text-[var(--text-primary)] sm:text-7xl lg:text-[5.5rem]">
              THE GROWTH{' '}
              <span className="font-editorial font-normal italic text-[var(--accent)]">
                architecture
              </span>{' '}
              FOR MODERN BRANDS.
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Built with the editorial precision of award-winning web architecture and the warm,
              high-contrast comfort of Hulu-inspired mint on obsidian. Design your positioning,
              synthesize full-funnel campaigns with <strong className="text-[var(--text-primary)]">kevin.ai</strong>,
              and ship measurable pipeline in 14-day sprints.
            </p>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#ai-studio"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-ink)] shadow-lg transition-all hover:translate-y-[-1px] hover:bg-[var(--accent-hover)]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Launch AI Campaign Architect</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#architecture"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/90 px-5 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--accent-soft)]"
              >
                <Layers className="h-4 w-4 text-[var(--accent)]" />
                <span>Inspect 4-Layer Blueprint</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onOpenAiPreset(1);
                  document.querySelector('#ai-studio')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)]"
              >
                <Terminal className="h-3.5 w-3.5" />
                Load Demo Prompt →
              </button>
            </div>
          </div>

          {/* Right Architectural ASCII / System Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/90 p-5 backdrop-blur-md">
              <div className="mb-3 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  // SYSTEM TELEMETRY
                </span>
                <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[var(--accent)]">
                  LIVE TEMPLATE
                </span>
              </div>
              <pre className="overflow-x-auto font-mono-tech text-[11px] leading-5 text-[var(--text-secondary)]">
{`┌─ kevinmarketing.config.ts ─────┐
│ stack   : React + Tailwind v4  │
│ palette : Hulu Mint #1CE783    │
│ ai_core : kevin.ai Strategist  │
│ cadence : 14-Day Growth Sprint │
└────────────────────────────────┘`}
              </pre>
              <div className="mt-4 flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span>Move cursor across grid to trace nodes</span>
                <ArrowDownRight className="h-4 w-4 text-[var(--accent)]" />
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Architectural KPI Strip */}
        <div className="mt-14 grid grid-cols-2 divide-y divide-[var(--border-hairline)] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/85 backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {HERO_METRICS.map((m) => (
            <div key={m.label} className="p-5 sm:p-6">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                {m.label}
              </p>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {m.value}
              </p>
              <p className="mt-1 font-mono-tech text-xs text-[var(--accent)]">{m.delta}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Architectural Ticker */}
      <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-secondary)] py-3">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-mono-tech text-xs tracking-widest text-[var(--text-secondary)]">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
