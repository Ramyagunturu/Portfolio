import './globals.css';

export const metadata = {
  title: 'Gunturu Ramyasri | Associate Software Engineer',
  description:
    'Interactive sea chart portfolio of Gunturu Ramyasri, Associate Software Engineer and B.Tech CSE (Data Science) Graduate. Proficient in React.js, Next.js, JavaScript, Tailwind CSS, and Python.',
  keywords: [
    'Gunturu Ramyasri',
    'Associate Software Engineer',
    'Front-End Developer',
    'Data Science',
    'React.js',
    'Next.js',
    'Python',
    'Tailwind CSS',
    "Malineni Lakshmaiah Women's Engineering College",
  ],
  authors: [{ name: 'Gunturu Ramyasri' }],
  icons: {
    icon: '/images/favicon.png',
    shortcut: '/images/favicon.png',
    apple: '/images/favicon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#D9EAEB] text-[#172024] antialiased selection:bg-[#226B68] selection:text-[#FBF8F1] font-sans">
        {children}
      </body>
    </html>
  );
}
