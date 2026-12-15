import './globals.css';

export const metadata = {
  title: 'Gunturu Ramyasri | 	Associate Software Engineer',
  description:
    'Personal portfolio of Gunturu Ramyasri, 	Associate Software Engineer and B.Tech CSE (Data Science) Graduate. Proficient in Python, JavaScript, React.js, and Next.js.',
  keywords: [
    'Gunturu Ramyasri',
    'Software Developer',
    'Front-End Developer',
    'Associate Software Engineer',
    'Data Science',
    'React.js',
    'Next.js',
    'Python',
    'Web Development',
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0B051A] text-[#F8F7FF] antialiased selection:bg-[#673DE6] selection:text-white font-sans">
        {children}
      </body>
    </html>
  );
}
