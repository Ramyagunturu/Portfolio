import React from 'react';

export default function AccentBar({
  gradient = "from-indigo-400 to-violet-500",
  className = ""
}) {
  return (
    <div className={`h-1 w-full rounded-full bg-white/[0.06] overflow-hidden ${className}`}>
      <div className={`h-full w-full bg-gradient-to-r ${gradient} origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out`} />
    </div>
  );
}
