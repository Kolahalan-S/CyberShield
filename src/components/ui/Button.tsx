import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/60 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants: Record<string, string> = {
    primary: 'bg-[#3B82F6] hover:bg-[#2563EB] text-white shadow-lg shadow-[#3B82F6]/20',
    secondary: 'bg-[#17253F] hover:bg-[#1E3152] text-[#F8FAFC] border border-slate-700/70',
    outline: 'border border-[#3B82F6]/50 text-[#22D3EE] hover:bg-[#3B82F6]/10',
    ghost: 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/60',
    danger: 'bg-[#EF4444] hover:bg-[#DC2626] text-white',
    success: 'bg-[#22C55E] hover:bg-[#16A34A] text-slate-950 font-semibold',
  };

  const sizes: Record<string, string> = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
};
