import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ResumeForge — Live ATS CV Builder',
  description:
    'Split-screen live CV builder for interns and early-career job seekers with pixel-calibrated A4 preview and clean browser PDF export.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans text-slate-900 antialiased">{children}</body>
    </html>
  );
}
