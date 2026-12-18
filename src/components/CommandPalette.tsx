import React, { useEffect, useState } from 'react';
import { ArrowRight, Command, Search, Sparkles, Sun, Moon, X } from 'lucide-react';

interface CommandItem {
  id: string;
  label: string;
  category: string;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'obsidian' | 'paper';
  onToggleTheme: () => void;
  onToggleBlueprint: () => void;
  onSelectPreset: (index: number) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onToggleBlueprint,
  onSelectPreset,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const jumpTo = (id: string) => {
    onClose();
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const items: CommandItem[] = [
    {
      id: 'nav-ai',
      label: 'Open AI Marketing Architect (kevin.ai)',
      category: 'Navigation',
      action: () => jumpTo('#ai-studio'),
    },
    {
      id: 'nav-arch',
      label: 'Inspect 4-Layer Growth Architecture',
      category: 'Navigation',
      action: () => jumpTo('#architecture'),
    },
    {
      id: 'nav-work',
      label: 'Browse Selected Case Studies',
      category: 'Navigation',
      action: () => jumpTo('#work'),
    },
    {
      id: 'nav-roi',
      label: 'Launch ROI Simulator & Template Kit',
      category: 'Navigation',
      action: () => jumpTo('#roi-kit'),
    },
    {
      id: 'nav-brief',
      label: 'Start a Project Brief / Pricing',
      category: 'Navigation',
      action: () => jumpTo('#pricing'),
    },
    {
      id: 'preset-0',
      label: 'AI Preset: kevinmarketing (AI & DevTools)',
      category: 'AI Quick Run',
      action: () => {
        onSelectPreset(0);
        jumpTo('#ai-studio');
      },
    },
    {
      id: 'preset-1',
      label: 'AI Preset: LumenPulse (Consumer DTC Launch)',
      category: 'AI Quick Run',
      action: () => {
        onSelectPreset(1);
        jumpTo('#ai-studio');
      },
    },
    {
      id: 'preset-2',
      label: 'AI Preset: LedgerFlow (FinTech Lower CAC)',
      category: 'AI Quick Run',
      action: () => {
        onSelectPreset(2);
        jumpTo('#ai-studio');
      },
    },
    {
      id: 'toggle-theme',
      label: `Switch Theme to ${theme === 'obsidian' ? 'Editorial Paper (Light)' : 'Hulu Obsidian (Dark)'}`,
      category: 'System',
      action: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: 'toggle-grid',
      label: 'Toggle Architectural Blueprint Grid',
      category: 'System',
      action: () => {
        onToggleBlueprint();
        onClose();
      },
    },
  ];

  const filtered = items.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 p-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--accent)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, run AI preset, or toggle theme..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[var(--text-muted)]">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[var(--accent-soft)]"
              >
                <div className="flex items-center gap-3">
                  {item.category === 'AI Quick Run' ? (
                    <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                  ) : item.id === 'toggle-theme' ? (
                    theme === 'obsidian' ? (
                      <Sun className="h-4 w-4 text-[var(--accent)]" />
                    ) : (
                      <Moon className="h-4 w-4 text-[var(--accent)]" />
                    )
                  ) : (
                    <Command className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent)]" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">{item.label}</p>
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {item.category}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[var(--text-muted)] opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
