import React from 'react';

export default function ContactItem({
  href,
  icon: Icon,
  label,
  value,
  accentColor = "text-indigo-400",
  className = ""
}) {
  const content = (
    <div className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-gray-900/60 border border-white/[0.08] text-xs text-gray-300 hover:text-white hover:border-indigo-500/40 transition-colors ${className}`}>
      {Icon && <Icon className={`w-4 h-4 ${accentColor} shrink-0`} />}
      {label && <span className="text-gray-400">{label}:</span>}
      <span className="font-medium text-white">{value}</span>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="inline-block">
        {content}
      </a>
    );
  }

  return content;
}
