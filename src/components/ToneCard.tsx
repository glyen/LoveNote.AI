import { ReactNode } from 'react';

interface ToneCardProps {
  emoji: ReactNode;
  label: string;
  description: string;
  selected: boolean;
  onClick: () => void;
}

export default function ToneCard({ 
  emoji, 
  label, 
  description, 
  selected, 
  onClick 
}: ToneCardProps) {
  return (
    <button
      onClick={onClick}
      className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
        selected 
          ? 'border-rose-red bg-rose-red/5 card-shadow' 
          : 'border-gray-200 hover:border-rose-red/50 hover:bg-rose-red/2'
      }`}
    >
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">{emoji}</span>
        <span className={`font-semibold ${selected ? 'text-rose-red' : 'text-gray-700'}`}>
          {label}
        </span>
      </div>
      <p className="text-sm text-gray-600">{description}</p>
    </button>
  );
}