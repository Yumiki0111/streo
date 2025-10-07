'use client';

import Image from 'next/image';

const benefits = [
  {
    title: '集客コストを大幅削減',
    description: '自社サイトで直接お問い合わせや予約を受け付けることで、広告費や仲介手数料を削減。長期的な利益率向上を実現します。',
    image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800&h=400&fit=crop&q=80',
  },
  {
    title: 'オンライン導線を完全最適化',
    description: 'Google検索、SNS、広告など、あらゆる流入経路からスムーズにコンバージョンへ誘導。ビジネス機会の最大化を実現します。',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop&q=80',
  },
  {
    title: 'ブランド価値と信頼性の向上',
    description: 'プロフェッショナルなウェブサイトで企業の信頼性が向上。ブランドストーリーを自由に表現し、競合と差別化できます。',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=400&fit=crop&q=80',
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            ウェブサイト導入で得られる<span className="text-slate-700">3つの価値</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            プロフェッショナルなウェブサイトが、あなたのビジネスを確実に次のステージへ導きます。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-200"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={benefit.image}
                  alt={benefit.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <div className="bg-slate-900 text-white rounded-full w-12 h-12 flex items-center justify-center text-lg font-bold">
                    {index + 1}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-3 text-center">
                  {benefit.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed text-center">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}