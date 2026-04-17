import type { Metadata } from 'next';
import { Arimo } from "next/font/google";
import '@/app/globals.css';

const arimo = Arimo({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  variable: "--font-arimo",
  display: "swap",
});

export const metadata: Metadata = {
  title: 'GiftyGets',
  description: 'Track and plan gift ideas with ease.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${arimo.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
