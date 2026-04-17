/**
 * INPUT: React Children
 * OUTPUT: Styled HTML shell
 * POS: Global theme provider (fonts, bg)
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
import type {Metadata} from 'next';
import { Inter, Noto_Serif_JP } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const notoSerif = Noto_Serif_JP({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: '日语五十音图 - 溯源表',
  description: '日语初学者必备，平假名与片假名溯源图表',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="zh" className={`${inter.variable} ${notoSerif.variable}`}>
      <body suppressHydrationWarning className="bg-[#F9F8F3] min-h-screen text-[#1A1A1A]">
        {children}
      </body>
    </html>
  );
}
