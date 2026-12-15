import React from 'react';

export function PythonLogo({ className = "w-7 h-7" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M11.9 1.5c-4.2 0-3.9 1.8-3.9 1.8l.01 1.9h4V6H6.1s-2.6.3-2.6 3.9 2.3 3.7 2.3 3.7h1.4v-1.9s-.1-2.3 2.3-2.3h3.9s2.2.1 2.2-2.1V3.5s.4-2-3.7-2zm-1.8 1.4a.7.7 0 110 1.4.7.7 0 010-1.4z"
        fill="#38BDF8"
      />
      <path
        d="M12.1 22.5c4.2 0 3.9-1.8 3.9-1.8l-.01-1.9h-4V18h5.9s2.6-.3 2.6-3.9-2.3-3.7-2.3-3.7h-1.4v1.9s.1 2.3-2.3 2.3h-3.9s-2.2-.1-2.2 2.1v3.8s-.4 2 3.7 2zm1.8-1.4a.7.7 0 110-1.4.7.7 0 010 1.4z"
        fill="#FBBF24"
      />
    </svg>
  );
}

export function JSLogo({ className = "w-7 h-7" }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none">
      <path
        d="M9 22.5c.8.5 1.8.8 2.8.8 2 0 3.2-1.1 3.2-2.8V8.5h-3v11c0 .7-.4 1.1-1.1 1.1-.5 0-.9-.2-1.2-.5l-.7 2.4zm9.5.3c1.4.7 3.1 1.1 4.7 1.1 2.8 0 4.4-1.5 4.4-3.7 0-2.1-1.3-3.2-3.5-4.1-1.4-.6-2-1.1-2-2 0-.8.6-1.4 1.8-1.4 1.2 0 2.3.4 3.1 1l1.1-1.8c-1-.7-2.3-1.2-3.9-1.2-2.6 0-4.3 1.6-4.3 3.6 0 2 1.3 3.2 3.3 4 1.6.6 2.2 1.2 2.2 2.1 0 .9-.8 1.5-2.1 1.5-1.4 0-2.9-.6-3.9-1.3l-.9 2.2z"
        fill="#FBBF24"
      />
    </svg>
  );
}

export function ReactLogo({ className = "w-7 h-7" }) {
  return (
    <svg viewBox="-11.5 -10.23174 23 20.46348" className={`${className} text-cyan-400`} fill="none">
      <circle cx="0" cy="0" r="2.05" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.2" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

export function NextLogo({ className = "w-7 h-7" }) {
  return (
    <svg viewBox="0 0 32 32" className={`${className} text-white`} fill="none">
      <path
        d="M6 6v20h4V15.5l11.5 14c1-.7 1.8-1.5 2.5-2.4L11.5 11H26V6H6z"
        fill="currentColor"
      />
    </svg>
  );
}

export function HTMLLogo({ className = "w-7 h-7" }) {
  return (
    <svg viewBox="0 0 32 32" className={`${className} text-orange-500`} fill="none">
      <path
        d="M10 9L3 16l7 7M22 9l7 7-7 7M19 6l-6 20"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CSSLogo({ className = "w-7 h-7" }) {
  return (
    <svg viewBox="0 0 32 32" className={`${className} text-indigo-400`} fill="none">
      <path
        d="M11 7c-2.5 0-4 1.5-4 4v3c0 1.5-1 2-2 2 1 0 2 .5 2 2v3c0 2.5 1.5 4 4 4M21 7c2.5 0 4 1.5 4 4v3c0 1.5 1 2 2 2-1 0-2 .5-2 2v3c0 2.5-1.5 4-4 4"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TailwindLogo({ className = "w-7 h-7" }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 7.5c-4.267 0-6.933 2.133-8 6.4 1.6-2.133 3.467-2.933 5.6-2.4 1.217.304 2.087 1.187 3.05 2.164C18.219 15.256 20.036 17.1 24 17.1c4.267 0 6.933-2.133 8-6.4-1.6 2.133-3.467 2.933-5.6 2.4-1.217-.304-2.087-1.187-3.05-2.164C21.781 9.344 19.964 7.5 16 7.5zM8 17.1c-4.267 0-6.933 2.133-8 6.4 1.6-2.133 3.467-2.933 5.6-2.4 1.217.304 2.087 1.187 3.05 2.164C10.219 24.856 12.036 26.7 16 26.7c4.267 0 6.933-2.133 8-6.4-1.6 2.133-3.467 2.933-5.6 2.4-1.217-.304-2.087-1.187-3.05-2.164C13.781 18.944 11.964 17.1 8 17.1z"
        fill="#38BDF8"
      />
    </svg>
  );
}

export const logoComponents = {
  react: ReactLogo,
  next: NextLogo,
  javascript: JSLogo,
  python: PythonLogo,
  html5: HTMLLogo,
  css3: CSSLogo,
  tailwind: TailwindLogo,
};
