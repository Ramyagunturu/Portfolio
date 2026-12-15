import React from 'react';

export default function IconBox({
  children,
  className = "",
  size = "md",
  bg = "bg-gray-950",
  border = "border-white/[0.08]"
}) {
  const sizes = {
    sm: "w-10 h-10 rounded-lg",
    md: "w-12 h-12 rounded-xl",
    lg: "w-14 h-14 rounded-2xl",
  };

  const selectedSize = sizes[size] || sizes.md;

  return (
    <div
      className={`${selectedSize} ${bg} border ${border} flex items-center justify-center shrink-0 transition-transform duration-300 ${className}`}
    >
      {children}
    </div>
  );
}
