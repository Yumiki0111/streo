'use client';

import Image from 'next/image';

const features = [
  {
    title: 'スマホ最適化デザイン',
    description: 'モバイルファーストで設計し、どんなデバイスでも見やすく使いやすいデザインをご提供します。',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
  },
  {
    title: 'マーケティング導線設計',
    description: 'SNS、広告、メールなど、あらゆるチャネルから顧客をスムーズにコンバージョンへ誘導します。',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
  },
  {
    title: 'SEO／MEO対応',
    description: '検索エンジンで見つかりやすい設計を行い、見込み顧客に確実にリーチします。',
    image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=800&q=80',
  },
  {
    title: '最短3日スピード納品',
    description: 'シンプルなページなら最短3日で納品可能。お急ぎの方にも柔軟に対応いたします。',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80',
  },
  {
    title: '初期費用を抑えた導入',
    description: '3万円から始められる料金プラン。小規模事業者様でも導入しやすい価格設定です。',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=80',
  },
  {
    title: '月額サポート・更新代行',
    description: 'ホームページ公開後も安心。月額プランで継続的なサポートと更新代行をご提供します。',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            私たちの<span className="text-indigo-600">強み</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            あらゆる業種のビジネス成長を支援する、プロフェッショナルなWeb制作サービスをご提供します。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-200"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
