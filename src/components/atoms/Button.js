import React from 'react';

export default function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  icon: Icon = null,
  iconPosition = 'right',
  ...props
}) {
  const baseClasses = "inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer";
  
  const variants = {
    primary: "bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm px-5 py-2.5",
    secondary: "bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/[0.1] px-5 py-2.5 hover:border-white/20",
    ghost: "text-gray-400 hover:text-white px-3 py-1.5",
    icon: "p-2.5 bg-white/[0.04] border border-white/[0.08] text-gray-300 hover:text-white hover:border-indigo-500/40 rounded-xl",
  };

  const combinedClasses = `${baseClasses} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClasses} {...props}>
        {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
        <span>{children}</span>
        {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      {children && <span>{children}</span>}
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </button>
  );
}
