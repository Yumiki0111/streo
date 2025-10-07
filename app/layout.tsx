import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Streo | スマホ対応・低コスト・最短3日納品のプロフェッショナルWeb制作',
  description:
    'Streo（ストレオ）- あらゆる業種に対応するプロフェッショナルWeb制作サービス。スマホ最適化、マーケティング導線設計、SEO/MEO対応で、あなたのビジネスをオンラインで成功へ導きます。初期費用3万円から、最短3日で納品可能。',
  keywords: [
    'ホームページ制作',
    'Web制作',
    'LP制作',
    '低コスト',
    'スマホ対応',
    '企業サイト',
    'コーポレートサイト',
    'SEO対策',
    'MEO対策',
    'ブランディング',
    'デジタルマーケティング',
    'レスポンシブデザイン',
  ],
  openGraph: {
    title: 'Streo | スマホ対応・低コスト・最短3日納品のプロフェッショナルWeb制作',
    description:
      'Streo - あらゆる業種に対応するプロフェッショナルWeb制作サービス。初期費用3万円から、最短3日で納品可能。',
    type: 'website',
    locale: 'ja_JP',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Streo | スマホ対応・低コスト・最短3日納品のプロフェッショナルWeb制作',
    description:
      'Streo - あらゆる業種に対応するプロフェッショナルWeb制作サービス。初期費用3万円から、最短3日で納品可能。',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

