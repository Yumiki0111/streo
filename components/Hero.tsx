'use client';

export default function Hero() {
  const scrollToCTA = () => {
    const element = document.getElementById('cta');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 overflow-hidden">
      {/* 背景アニメーション装飾 */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#635BFF]/10 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-indigo-300/20 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-purple-300/20 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* 左側：テキストコンテンツ */}
          <div className="text-center lg:text-left">
            {/* メインヘッドライン */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              あなたのビジネスを<br />
              <span className="bg-gradient-to-r from-[#635BFF] to-[#7C6EFF] bg-clip-text text-transparent">次のステージへ</span>
            </h1>

            {/* サブヘッドライン */}
            <p className="text-lg sm:text-xl text-slate-600 mb-10 leading-relaxed">
              スマホ完全対応・低コスト・高速納品。<br />
              あらゆる業種に対応するプロフェッショナルWeb制作
            </p>

            {/* CTAボタン */}
            <div>
              <button
                onClick={scrollToCTA}
                className="w-full sm:w-auto bg-[#635BFF] text-white px-12 py-5 rounded-full text-lg font-semibold hover:bg-[#5449D6] transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                無料相談を申し込む
              </button>
            </div>
          </div>

          {/* 右側：ビジュアル */}
          <div className="hidden lg:flex relative items-center justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none lg:w-full h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center">
              {/* 背景の装飾的な要素 */}
              <div className="absolute top-1/4 right-0 w-24 sm:w-32 lg:w-48 h-24 sm:h-32 lg:h-48 opacity-5">
                <div className="w-full h-full bg-slate-300 rounded-full"></div>
              </div>
              <div className="absolute bottom-1/4 right-8 sm:right-12 lg:right-20 w-16 sm:w-24 lg:w-32 h-16 sm:h-24 lg:h-32 opacity-5">
                <div className="w-full h-full bg-slate-300 rounded-full"></div>
              </div>
              <div className="absolute top-1/2 left-0 w-20 sm:w-28 lg:w-40 h-20 sm:h-28 lg:h-40 opacity-5">
                <div className="w-full h-full bg-slate-300 rounded-full"></div>
              </div>
              
              {/* スマホのモックアップ - レスポンシブ対応 */}
              <div className="relative z-10 w-64 sm:w-72 lg:w-80 h-[400px] sm:h-[500px] lg:h-[600px] bg-gradient-to-b from-slate-900 to-slate-800 rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[3rem] shadow-[0_20px_60px_rgba(0,0,0,0.3)] lg:shadow-[0_25px_80px_rgba(0,0,0,0.4)] p-1.5 sm:p-2 transform rotate-2 sm:rotate-3 hover:rotate-0 transition-transform duration-700">
                {/* 画面の枠 */}
                <div className="w-full h-full bg-white rounded-[1.5rem] sm:rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden relative">
                  {/* ノッチ */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 sm:w-32 lg:w-36 h-4 sm:h-6 lg:h-8 bg-slate-900 rounded-b-xl sm:rounded-b-2xl lg:rounded-b-3xl z-20"></div>
                  
                  {/* スクリーンコンテンツ */}
                  <div className="w-full h-full bg-gradient-to-b from-white to-slate-50 p-4 sm:p-6 lg:p-8 pt-8 sm:pt-10 lg:pt-12">
                    {/* ヘッダー部分 */}
                    <div className="mb-4 sm:mb-6">
                      <div className="w-20 sm:w-28 lg:w-32 h-6 sm:h-8 lg:h-10 bg-[#635BFF] rounded-md sm:rounded-lg mb-3 sm:mb-4"></div>
                      <div className="space-y-1.5 sm:space-y-2">
                        <div className="w-full h-2 sm:h-3 bg-slate-200 rounded"></div>
                        <div className="w-4/5 h-2 sm:h-3 bg-slate-200 rounded"></div>
                        <div className="w-3/5 h-2 sm:h-3 bg-slate-200 rounded"></div>
                      </div>
                    </div>
                    
                    {/* カード風コンテンツ */}
                    <div className="bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg p-3 sm:p-4 lg:p-6 mb-3 sm:mb-4 border border-slate-100">
                      <div className="w-full h-20 sm:h-24 lg:h-28 bg-gradient-to-r from-[#635BFF]/20 to-[#7C6EFF]/20 rounded-lg sm:rounded-xl mb-3 sm:mb-4"></div>
                      <div className="space-y-1.5 sm:space-y-2">
                        <div className="w-2/3 h-2 sm:h-3 bg-slate-200 rounded"></div>
                        <div className="w-1/2 h-2 sm:h-3 bg-slate-200 rounded"></div>
                      </div>
                    </div>
                    
                    {/* カード風コンテンツ2 */}
                    <div className="bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg p-3 sm:p-4 lg:p-6 border border-slate-100">
                      <div className="w-full h-20 sm:h-24 lg:h-28 bg-gradient-to-r from-[#635BFF]/30 to-[#7C6EFF]/30 rounded-lg sm:rounded-xl mb-3 sm:mb-4"></div>
                      <div className="space-y-1.5 sm:space-y-2">
                        <div className="w-2/3 h-2 sm:h-3 bg-slate-200 rounded"></div>
                        <div className="w-1/2 h-2 sm:h-3 bg-slate-200 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}