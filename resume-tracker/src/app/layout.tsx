import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ResumeRank AI | Smart Resume Screening',
  description:
    'Intelligent resume screening and candidate ranking powered by AI. Upload resumes, analyze skills, and find the best candidates instantly.',
  keywords: ['resume', 'screening', 'AI', 'hiring', 'recruitment', 'candidate ranking'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} font-sans min-h-screen bg-surface-950 text-white antialiased bg-noise`}
      >
        <Navbar />
        <main className="pt-16 page-transition">{children}</main>
      </body>
    </html>
  );
}
