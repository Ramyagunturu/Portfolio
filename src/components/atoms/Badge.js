import React from 'react';

export default function Badge({ 
  children, 
  variant = 'default', 
  className = '', 
  icon: Icon = null 
}) {
  const variantStyles = {
    default: 'bg-white/[0.04] border-white/[0.08] text-gray-300',
    indigo: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300',
    emerald: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300',
    amber: 'bg-amber-500/10 border-amber-500/20 text-amber-300',
    cyan: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-300',
    mono: 'bg-gray-950/80 border-white/[0.08] text-gray-300 font-mono',
    pill: 'rounded-full px-3 py-1 text-xs font-medium border',
  };

  const baseStyle = 'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium border';
  const selectedVariant = variantStyles[variant] || variantStyles.default;

  return (
    <span className={`${baseStyle} ${selectedVariant} ${className}`}>
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      {children}
    </span>
  );
}
