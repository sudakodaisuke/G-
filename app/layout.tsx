import type { Metadata } from 'next';
import './globals.css';
import { ProgressProvider } from '@/contexts/ProgressContext';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'G検定 合格アプリ',
  description: 'G検定（JDLA Deep Learning for GENERAL）の全範囲を網羅した自習アプリ',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-gray-50 dark:bg-gray-900">
        <ProgressProvider>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
        </ProgressProvider>
      </body>
    </html>
  );
}
