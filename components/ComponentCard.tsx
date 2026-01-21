
import React from 'react';
import { PCComponent } from '../types';

interface ComponentCardProps {
  component: PCComponent;
  isSelected: boolean;
  onSelect: (component: PCComponent) => void;
  isCompatible?: boolean;
  compatibilityReason?: string;
}

const ComponentCard: React.FC<ComponentCardProps> = ({ 
  component, 
  isSelected, 
  onSelect,
  isCompatible = true,
  compatibilityReason
}) => {
  return (
    <div 
      onClick={() => isCompatible && onSelect(component)}
      className={`relative group cursor-pointer border-2 rounded-xl overflow-hidden transition-all duration-300 transform hover:scale-[1.02] ${
        isSelected 
          ? 'border-blue-500 bg-blue-500/10' 
          : isCompatible 
            ? 'border-slate-800 bg-slate-900/50 hover:border-slate-700' 
            : 'border-red-900/30 bg-red-950/10 grayscale cursor-not-allowed opacity-60'
      }`}
    >
      <div className="aspect-video w-full relative">
        <img 
          src={component.image} 
          alt={component.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-slate-950/80 backdrop-blur px-2 py-1 rounded text-sm font-bold text-blue-400">
          ${component.price}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-slate-100 mb-1 group-hover:text-blue-400 transition-colors">
          {component.brand} {component.name}
        </h3>
        <div className="space-y-1">
          {Object.entries(component.specs).map(([key, value]) => (
            <div key={key} className="flex justify-between text-xs text-slate-400">
              <span>{key}</span>
              <span className="text-slate-200 font-medium">{value}</span>
            </div>
          ))}
        </div>

        {!isCompatible && compatibilityReason && (
          <div className="mt-3 p-2 bg-red-950/40 border border-red-900/50 rounded text-[10px] text-red-200 uppercase tracking-wider font-bold">
            Incompatible: {compatibilityReason}
          </div>
        )}
      </div>

      {isSelected && (
        <div className="absolute top-2 left-2 bg-blue-500 text-white p-1 rounded-full">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </div>
  );
};

export default ComponentCard;
