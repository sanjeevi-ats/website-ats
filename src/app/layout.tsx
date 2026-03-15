import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | AnnaiTech Solutions',
    default: 'AnnaiTech Solutions — Engineering-First Software Firm',
  },
  description:
    'AnnaiTech Solutions delivers Quality Intelligence systems, cloud-native engineering, and world-class full-stack products at scale.',
  keywords: ['software engineering', 'quality intelligence', 'cloud devops', 'fintech', 'SaaS engineering'],
  openGraph: {
    siteName: 'AnnaiTech Solutions',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Navbar />
        <main className="pt-[96px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
