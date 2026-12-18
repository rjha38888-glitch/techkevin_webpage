import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { HeroSection } from './components/HeroSection';
import { ArchitectureBlueprint } from './components/ArchitectureBlueprint';
import { AiMarketingStudio } from './components/AiMarketingStudio';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { RoiSimulatorAndKit } from './components/RoiSimulatorAndKit';
import { PricingAndBriefSection } from './components/PricingAndBriefSection';
import { Footer } from './components/Footer';

export function App() {
  const [theme, setTheme] = useState<'obsidian' | 'paper'>('obsidian');
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [aiPresetIndex, setAiPresetIndex] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'obsidian' ? 'paper' : 'obsidian'));
  };

  return (
    <div
      className={`min-h-screen bg-arch-grid text-[var(--text-primary)] ${
        blueprintMode ? 'blueprint-outline' : ''
      }`}
    >
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        blueprintMode={blueprintMode}
        onToggleBlueprint={() => setBlueprintMode((prev) => !prev)}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main>
        <HeroSection theme={theme} onOpenAiPreset={(idx) => setAiPresetIndex(idx)} />
        <ArchitectureBlueprint />
        <AiMarketingStudio externalPresetIndex={aiPresetIndex} />
        <CaseStudiesSection />
        <RoiSimulatorAndKit />
        <PricingAndBriefSection />
      </main>

      <Footer />

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onToggleBlueprint={() => setBlueprintMode((prev) => !prev)}
        onSelectPreset={(idx) => setAiPresetIndex(idx)}
      />
    </div>
  );
}

export default App;
