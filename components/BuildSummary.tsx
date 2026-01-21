
import React from 'react';
import { BuildState, PCComponent } from '../types';
import { CATEGORIES } from '../constants';

interface BuildSummaryProps {
  build: BuildState;
  onRemove: (category: string) => void;
  onAskAI: () => void;
  isAiLoading: boolean;
}

const BuildSummary: React.FC<BuildSummaryProps> = ({ build, onRemove, onAskAI, isAiLoading }) => {
  // Fix: Explicitly cast Object.values to handle the unknown property access errors on line 13
  const totalPrice = (Object.values(build) as (PCComponent | undefined)[]).reduce((acc, comp) => acc + (comp?.price || 0), 0);
  const selectedCount = Object.values(build).filter(Boolean).length;
  // Fix: Explicitly cast Object.values to handle unknown property access errors on lines 16 and 17
  const totalWattage = (Object.values(build) as (PCComponent | undefined)[]).reduce((acc, comp) => {
      if (comp?.category === 'PSU') return acc; // Don't add PSU capacity to consumption
      return acc + (comp?.compatibility?.wattage || 0);
  }, 0);
  const psuCapacity = build.PSU?.compatibility?.wattage || 0;

  return (
    <div className="bg-slate-900 border-l border-slate-800 w-full lg:w-96 flex flex-col h-full sticky top-0">
      <div className="p-6 border-b border-slate-800 bg-slate-900/80 backdrop-blur z-10">
        <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
          <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Build Summary
        </h2>
        <div className="text-3xl font-bold text-blue-400">
          {/* Fix: totalPrice is now correctly inferred as number, resolving the signature mismatch on line 31 */}
          ${totalPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </div>
        <p className="text-slate-500 text-sm">{selectedCount} of {CATEGORIES.length} parts selected</p>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
        {CATEGORIES.map(category => (
          <div key={category} className="group relative">
            <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">{category}</div>
            {build[category as keyof BuildState] ? (
              <div className="flex items-center justify-between bg-slate-800/50 p-3 rounded-lg border border-slate-700/50 group-hover:border-blue-500/30 transition-all">
                <div className="flex-1 min-w-0 pr-4">
                  <div className="text-sm font-medium text-slate-100 truncate">{build[category as keyof BuildState]?.name}</div>
                  <div className="text-xs text-blue-400 font-bold">${build[category as keyof BuildState]?.price}</div>
                </div>
                <button 
                  onClick={() => onRemove(category)}
                  className="text-slate-500 hover:text-red-400 p-1 rounded-md hover:bg-red-400/10 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ) : (
              <div className="h-12 border border-dashed border-slate-800 rounded-lg flex items-center px-4 text-xs text-slate-600">
                Not selected
              </div>
            )}
          </div>
        ))}

        {psuCapacity > 0 && (
          <div className="mt-8 pt-4 border-t border-slate-800">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-slate-400">Estimated Power Usage</span>
              <span className={`font-bold ${totalWattage > psuCapacity ? 'text-red-400' : 'text-green-400'}`}>
                {totalWattage}W / {psuCapacity}W
              </span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${totalWattage > psuCapacity ? 'bg-red-500' : 'bg-green-500'}`}
                style={{ width: `${Math.min(100, (totalWattage / psuCapacity) * 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-slate-900 border-t border-slate-800 mt-auto">
        <button 
          onClick={onAskAI}
          disabled={isAiLoading || selectedCount === 0}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:grayscale transition-all transform active:scale-95"
        >
          {isAiLoading ? (
             <div className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
             </div>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Get AI Advice
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default BuildSummary;
