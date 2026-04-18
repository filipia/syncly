import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Syncly — Onboard in 5 days, not 5 weeks',
  description: 'AI-powered onboarding that syncs new hires with your company knowledge base.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
