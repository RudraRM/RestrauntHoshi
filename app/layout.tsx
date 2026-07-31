import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '600', '700', '900'],
});

export const metadata: Metadata = {
  title: 'Hoshi Ranch | Japanese BBQ CoffeeHouse & Roastery',
  description:
    'Experience where Texas smoke meets Japanese tradition. Premium BBQ, specialty coffee, and craft drinks in McKinney, Texas.',
  openGraph: {
    title: 'Hoshi Ranch',
    description:
      'Japanese BBQ CoffeeHouse & Roastery - Where Texas Smoke Meets Japanese Tradition',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-bbq-smoke text-gray-100 antialiased">
        <div className="min-h-screen flex flex-col">{children}</div>
      </body>
    </html>
  );
}
