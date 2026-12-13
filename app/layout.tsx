import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'The Little Fold | A little closer to nature', description: 'Discover The Little Fold. A new chapter in holiday accommodation.' };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) { return <html lang="en-GB"><body>{children}</body></html>; }