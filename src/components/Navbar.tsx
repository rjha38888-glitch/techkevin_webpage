import React from 'react';
import { Command, Moon, Sparkles, Sun, Grid } from 'lucide-react';

interface NavbarProps {
  theme: 'obsidian' | 'paper';
  onToggleTheme: () => void;
  blueprintMode: boolean;
  onToggleBlueprint: () => void;
  onOpenCommand: () => void;
}

const NAV_LINKS = [
  { label: 'Architecture', href: '#architecture' },
  { label: 'AI Studio', href: '#ai-studio' },
  { label: 'Case Studies', href: '#work' },
  { label: 'ROI & Kit', href: '#roi-kit' },
  { label: 'Pricing', href: '#pricing' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  blueprintMode,
  onToggleBlueprint,
  onOpenCommand,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/85 backdrop-blur-xl transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <a href="#top" className="group flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)]">
            <span className="font-mono-tech text-xs font-semibold tracking-tighter text-[var(--accent)]">
              KM
            </span>
            <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-tight text-[var(--text-primary)]">
              kevinmarketing<span className="text-[var(--accent)]">.</span>
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
              GROWTH ARCHITECTURE v4.2
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:flex"
            title="Open Command Palette (Ctrl/Cmd + K)"
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span className="font-mono-tech">Jump</span>
            <kbd className="rounded border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-1.5 py-0.5 font-mono-tech text-[10px]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleBlueprint}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono-tech text-xs transition-colors ${
              blueprintMode
                ? 'border-[var(--accent)] bg-[var(--accent-soft-strong)] text-[var(--accent)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
            title="Toggle Architectural Grid Blueprint"
          >
            <Grid className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">GRID</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
            title={`Switch to ${theme === 'obsidian' ? 'Editorial Paper' : 'Hulu Obsidian'} theme`}
            aria-label="Toggle color theme"
          >
            {theme === 'obsidian' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#ai-studio"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-ink)] shadow-sm transition-all hover:bg-[var(--accent-hover)]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Run AI Studio</span>
          </a>
        </div>
      </div>
    </header>
  );
};
