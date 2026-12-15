import React from 'react';

export default function Card({
  children,
  className = "",
  hoverEffect = true,
  ambientGlow = null,
  ...props
}) {
  return (
    <div
      className={`relative rounded-2xl bg-gray-900/40 border border-white/[0.08] backdrop-blur-sm overflow-hidden transition-[border-color,background-color,box-shadow] duration-300 ${
        hoverEffect ? 'hover:border-indigo-500/30 hover:bg-gray-900/60 hover:shadow-xl' : ''
      } ${className}`}
      {...props}
    >
      {ambientGlow && (
        <div className={`absolute -right-8 -bottom-8 w-32 h-32 rounded-full ${ambientGlow} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
      )}
      {children}
    </div>
  );
}
