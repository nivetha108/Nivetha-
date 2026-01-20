
import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  title, 
  subtitle, 
  className = "",
  centered = false
}) => {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : ''} ${className}`}>
      <span className="text-xs font-bold uppercase tracking-[0.3em] text-indigo-500 mb-3 block">
        {title}
      </span>
      <h2 className="text-4xl md:text-5xl font-light text-slate-900 tracking-tight leading-tight">
        Discover the <span className="italic font-normal">journey</span>.
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-slate-500 max-w-2xl leading-relaxed font-light italic">
          {subtitle}
        </p>
      )}
    </div>
  );
};
