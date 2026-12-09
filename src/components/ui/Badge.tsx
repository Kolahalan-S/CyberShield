import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'cyan' | 'purple' | 'green' | 'amber' | 'red' | 'slate';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'blue',
  className = '',
}) => {
  const styles: Record<string, string> = {
    blue: 'bg-[#3B82F6]/15 text-[#60A5FA] border-[#3B82F6]/30',
    cyan: 'bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/30',
    purple: 'bg-[#8B5CF6]/15 text-[#A78BFA] border-[#8B5CF6]/30',
    green: 'bg-[#22C55E]/15 text-[#4ADE80] border-[#22C55E]/30',
    amber: 'bg-[#F59E0B]/15 text-[#FBBF24] border-[#F59E0B]/30',
    red: 'bg-[#EF4444]/15 text-[#F87171] border-[#EF4444]/30',
    slate: 'bg-slate-800 text-slate-300 border-slate-700',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
