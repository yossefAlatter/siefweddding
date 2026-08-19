import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Seif & Menna | Wedding Invitation',
  description: 'You are cordially invited to celebrate the wedding of Seif & Menna on November 20, 2026',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
