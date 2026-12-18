import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ahmad Fauzi | Teknik Informatika',
  description:
    'Mahasiswa Teknik Informatika Universitas Lampung berdomisili di Bandarlampung yang berfokus pada pengembangan web modern dan AI.',
  keywords: [
    'Ahmad Fauzi',
    'Teknik Informatika Universitas Lampung',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-obsidian-950 text-bone antialiased selection:bg-signal/30 selection:text-signal-bright">
        {children}
      </body>
    </html>
  );
}
