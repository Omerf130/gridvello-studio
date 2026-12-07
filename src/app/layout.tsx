import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Header from '@/components/layout/Header';
import '@fontsource-variable/space-grotesk/wght.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@/styles/globals.scss';

export const metadata: Metadata = {
  title: 'Gridvello Studio | Foundation Preview',
  description: 'The Gridvello Studio typography, palette, and responsive grid.',
  // The temporary preview has no favicon asset.
  icons: { icon: 'data:,' },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <body><Header />{children}</body>
    </html>
  );
}
