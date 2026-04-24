import type { Metadata } from 'next';
import { Work_Sans } from 'next/font/google';
import { Sidebar } from '@/components/nav/sidebar';
import { BottomBar } from '@/components/nav/bottom-bar';
import { IntakeButton } from '@/components/intake/intake-button';
import './globals.css';

const workSans = Work_Sans({
  subsets: ['latin'],
  variable: '--font-work-sans',
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Rock Bottom Farm',
  description: 'The operating system for running a property well.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${workSans.variable} h-full`}>
      <body className="h-full font-[family-name:var(--font-work-sans)] antialiased" style={{ background: 'var(--rbf-background)', color: 'var(--rbf-on-surface)' }}>
        <Sidebar />
        <main className="lg:pl-64 min-h-full pb-24 lg:pb-8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6">
            {children}
          </div>
        </main>
        <BottomBar />
        <IntakeButton />
      </body>
    </html>
  );
}
