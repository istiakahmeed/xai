import './globals.css';
import { Inter } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SmoothScroll } from '@/components/SmoothScroll';

const inter = Inter({ subsets: ['latin'] });

import { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://xai-workspace.vercel.app'),
  title: {
    default: 'xAI Intelligence Workspace',
    template: '%s | xAI'
  },
  description: 'Advanced neural interface for distributed intelligence.',
  keywords: ['AI', 'Neural Interface', 'Intelligence', 'Data Visualization', 'Dashboard', 'Future Tech', 'React', 'Three.js'],
  authors: [{ name: 'System Architect' }],
  creator: 'xAI',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://xai-workspace.vercel.app',
    title: 'xAI Intelligence Workspace',
    description: 'Advanced neural interface for distributed intelligence.',
    siteName: 'xAI Workspace',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'xAI Intelligence Workspace',
    description: 'Advanced neural interface for distributed intelligence.',
    creator: '@xai',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: '#050505',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} overflow-x-hidden`}>
        <SmoothScroll>
            <Navbar />
            {children}
            <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
