import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'StudyFlow', description: 'Learn deliberately. Remember longer.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
