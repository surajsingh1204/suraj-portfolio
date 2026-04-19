import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Suraj Singh | ePortfolio - B.Sc CS (AI/ML)',
  description: 'Suraj Singh - Dedicated Computer Science student specializing in AI/ML at Manav University. Explore my academic journey, skills, and projects.',
  keywords: ['Suraj Singh', 'Portfolio', 'AI/ML', 'Computer Science', 'Manav University'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
