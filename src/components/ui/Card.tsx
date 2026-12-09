import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl bg-[#111C30] border border-slate-800/90 p-6 ${
        hover
          ? 'transition-all duration-200 hover:border-[#3B82F6]/50 hover:shadow-lg hover:shadow-[#3B82F6]/10 cursor-pointer'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
