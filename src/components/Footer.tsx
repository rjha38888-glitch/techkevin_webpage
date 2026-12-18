import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[var(--bg-secondary)] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-[var(--border-hairline)] pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
              [ WEEKLY ARCHITECTURE DISPATCH ]
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
              Get one growth schema & AI creative teardown every Tuesday.
            </h3>
            {subscribed ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] px-4 py-2.5 text-xs font-medium text-[var(--accent)]">
                <CheckCircle2 className="h-4 w-4" />
                Subscribed to kevinmarketing dispatch.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5 flex max-w-md gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="founder@brand.com"
                  className="flex-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                >
                  Join
                </button>
              </form>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="font-mono-tech text-xs uppercase text-[var(--text-muted)]">SYSTEM</p>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                <li>
                  <a href="#architecture" className="hover:text-[var(--accent)]">
                    4-Layer Architecture
                  </a>
                </li>
                <li>
                  <a href="#ai-studio" className="hover:text-[var(--accent)]">
                    kevin.ai Studio
                  </a>
                </li>
                <li>
                  <a href="#roi-kit" className="hover:text-[var(--accent)]">
                    ROI Simulator
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono-tech text-xs uppercase text-[var(--text-muted)]">WORK</p>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                <li>
                  <a href="#work" className="hover:text-[var(--accent)]">
                    Case Studies
                  </a>
                </li>
                <li>
                  <a href="#roi-kit" className="hover:text-[var(--accent)]">
                    Template Kit
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[var(--accent)]">
                    Licensing Tiers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono-tech text-xs uppercase text-[var(--text-muted)]">CONNECT</p>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                <li>
                  <a
                    href="#brief-builder"
                    className="inline-flex items-center gap-1 hover:text-[var(--accent)]"
                  >
                    Start Brief <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    hello@kevinmarketing.studio
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized Editorial Footer Wordmark */}
        <div className="py-10 text-center">
          <p className="select-none font-display text-[11vw] font-bold leading-none tracking-[-0.05em] text-[var(--text-primary)]/90 transition-colors hover:text-[var(--accent)]">
            KEVINMARKETING
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 font-mono-tech text-xs text-[var(--text-muted)]">
          <span>© 2026 kevinmarketing® — Growth Architecture Template</span>
          <span>COLOR SYSTEM: COMFORTABLE HULU MINT (#1CE783) + OBSIDIAN / PAPER</span>
        </div>
      </div>
    </footer>
  );
};
