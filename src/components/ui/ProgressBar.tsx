import React from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  colorClass?: string;
  label?: string;
  showPercent?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  colorClass = 'bg-gradient-to-r from-[#3B82F6] to-[#22D3EE]',
  label,
  showPercent = false,
}) => {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-1.5">
          <span>{label}</span>
          {showPercent && <span className="font-semibold text-[#F8FAFC]">{pct}%</span>}
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
