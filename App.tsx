
import React, { useState, useMemo, useEffect } from 'react';
import { BuildState, PCComponent, ComponentCategory } from './types';
import { COMPONENTS, CATEGORIES } from './constants';
import ComponentCard from './components/ComponentCard';
import BuildSummary from './components/BuildSummary';
import { getAIAdvice } from './geminiService';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ComponentCategory>('CPU');
  const [build, setBuild] = useState<BuildState>({});
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const filteredComponents = useMemo(() => {
    return COMPONENTS.filter(c => c.category === activeCategory);
  }, [activeCategory]);

  const handleSelect = (component: PCComponent) => {
    setBuild(prev => ({
      ...prev,
      [component.category]: component
    }));
    // Reset AI advice when build changes
    setAiAdvice(null);
  };

  const handleRemove = (category: string) => {
    setBuild(prev => {
      const next = { ...prev };
      delete next[category as keyof BuildState];
      return next;
    });
    setAiAdvice(null);
  };

  const checkCompatibility = (component: PCComponent): { isCompatible: boolean; reason?: string } => {
    // Basic CPU/Mobo compatibility
    if (component.category === 'Motherboard' && build.CPU) {
      if (component.compatibility?.socket !== build.CPU.compatibility?.socket) {
        return { isCompatible: false, reason: `Socket mismatch. CPU needs ${build.CPU.compatibility?.socket}` };
      }
    }
    if (component.category === 'CPU' && build.Motherboard) {
      if (component.compatibility?.socket !== build.Motherboard.compatibility?.socket) {
        return { isCompatible: false, reason: `Socket mismatch. Mobo needs ${build.Motherboard.compatibility?.socket}` };
      }
    }

    // PSU Wattage check (simple)
    if (component.category === 'PSU') {
      // Fix: Cast Object.values to handle unknown property access errors on lines 53 and 54
      const currentConsumption = (Object.values(build) as (PCComponent | undefined)[]).reduce((acc, comp) => {
          if (comp?.category === 'PSU') return acc;
          return acc + (comp?.compatibility?.wattage || 0);
      }, 0);
      // Fix: currentConsumption is now number, resolving comparison error on line 56
      if (component.compatibility?.wattage! < currentConsumption) {
        return { isCompatible: false, reason: `Wattage too low. Need at least ${currentConsumption}W` };
      }
    }

    return { isCompatible: true };
  };

  const handleAskAI = async () => {
    setIsAiLoading(true);
    const advice = await getAIAdvice(build);
    setAiAdvice(advice);
    setIsAiLoading(false);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      {/* Sidebar (Build Summary) */}
      <BuildSummary 
        build={build} 
        onRemove={handleRemove} 
        onAskAI={handleAskAI}
        isAiLoading={isAiLoading}
      />

      {/* Main Content Area */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto bg-[#0f172a]">
        <div className="max-w-6xl mx-auto">
          <header className="mb-10">
            <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">
              PC <span className="text-blue-500">Master</span> Builder
            </h1>
            <p className="text-slate-400">Select components to build your dream workstation or gaming rig.</p>
          </header>

          {/* AI Advice Overlay/Box */}
          {aiAdvice && (
            <div className="mb-8 p-6 bg-blue-900/20 border border-blue-500/30 rounded-2xl relative animate-in fade-in slide-in-from-top duration-500">
              <button 
                onClick={() => setAiAdvice(null)}
                className="absolute top-4 right-4 text-blue-400 hover:text-white"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="prose prose-invert prose-blue max-w-none">
                  <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    AI Advisor Feedback
                  </h3>
                  <div className="text-slate-300 whitespace-pre-line leading-relaxed text-sm">
                    {aiAdvice}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Category Tabs */}
          <nav className="flex flex-wrap gap-2 mb-8 bg-slate-900/50 p-2 rounded-2xl border border-slate-800">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {category}
                {build[category] && (
                  <span className="ml-2 inline-block w-2 h-2 bg-green-400 rounded-full"></span>
                )}
              </button>
            ))}
          </nav>

          {/* Component Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredComponents.map(component => {
              const { isCompatible, reason } = checkCompatibility(component);
              return (
                <ComponentCard
                  key={component.id}
                  component={component}
                  isSelected={build[activeCategory]?.id === component.id}
                  onSelect={handleSelect}
                  isCompatible={isCompatible}
                  compatibilityReason={reason}
                />
              );
            })}
          </div>

          {filteredComponents.length === 0 && (
            <div className="text-center py-20 bg-slate-900/30 border-2 border-dashed border-slate-800 rounded-3xl">
              <div className="text-slate-600 text-lg">No components found for this category.</div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
