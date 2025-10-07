'use client';

const plans = [
  {
    name: 'ライトプラン',
    price: '3万円〜',
    monthly: '月額3,000円',
    description: '小規模店舗向けの基本プラン',
    features: [
      '基本ページ（トップ・概要・アクセス）',
      'お問い合わせフォーム',
      'スマホ最適化',
      'SEO基本設定',
      '月1回の軽微な更新対応',
    ],
    recommended: false,
  },
  {
    name: 'スタンダードプラン',
    price: '5万円〜',
    monthly: '月額5,000円',
    description: '予約導線とSEOを強化',
    features: [
      'ライトプランの全機能',
      '予約導線の最適化',
      'SNS連携（Instagram・LINE）',
      'SEO・MEO本格対応',
      'Google Analytics設定',
      '月2回の更新対応',
    ],
    recommended: true,
  },
  {
    name: 'プレミアムプラン',
    price: '10万円〜',
    monthly: '月額10,000円',
    description: '本格的なブランディング',
    features: [
      'スタンダードプランの全機能',
      '店舗撮影（1回）',
      'オリジナルデザイン',
      'ブログ機能',
      'Instagram自動連携',
      '月4回の更新対応',
      '電話サポート',
    ],
    recommended: false,
  },
];

export default function Plans() {
  const scrollToCTA = () => {
    const element = document.getElementById('cta');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="plans" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            選べる<span className="text-indigo-600">料金プラン</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            お客様のビジネス規模とご予算に合わせて、最適なプランをご提案いたします。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.recommended
                  ? 'bg-indigo-600 text-white shadow-xl scale-105 border-2 border-indigo-700'
                  : 'bg-white shadow-lg border border-slate-200'
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-slate-900 px-4 py-1.5 rounded-full text-sm font-bold">
                  おすすめ
                </div>
              )}
              
              <h3 className={`text-2xl font-bold mb-2 ${plan.recommended ? 'text-white' : 'text-slate-900'}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-6 ${plan.recommended ? 'text-white/90' : 'text-slate-600'}`}>
                {plan.description}
              </p>
              
              <div className="mb-6">
                <p className={`text-4xl font-bold mb-1 ${plan.recommended ? 'text-white' : 'text-indigo-600'}`}>
                  {plan.price}
                </p>
                <p className={`text-sm ${plan.recommended ? 'text-white/80' : 'text-slate-600'}`}>
                  初期費用
                </p>
                <p className={`text-xl font-bold mt-2 ${plan.recommended ? 'text-white' : 'text-slate-900'}`}>
                  {plan.monthly}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className={`mr-2 mt-0.5 flex-shrink-0 ${plan.recommended ? 'text-yellow-300' : 'text-indigo-600'}`}>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className={`text-sm ${plan.recommended ? 'text-white/95' : 'text-slate-700'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToCTA}
                className={`w-full py-4 rounded-full font-bold transition-all duration-300 ${
                  plan.recommended
                    ? 'bg-white text-indigo-600 hover:bg-slate-50'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                このプランで相談する
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-600">※料金はページ数や機能により変動します。まずはお気軽にご相談ください。</p>
        </div>
      </div>
    </section>
  );
}
