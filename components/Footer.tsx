export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 会社情報 */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-indigo-400">Streo</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              あらゆる業種のビジネス向けに、スマホ対応・低コスト・スピード納品でプロフェッショナルなWeb制作をご提供しています。
            </p>
          </div>

          {/* リンク */}
          <div>
            <h3 className="text-lg font-bold mb-4">サービス</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a href="#features" className="hover:text-indigo-400 transition-colors">
                  サービス紹介
                </a>
              </li>
              <li>
                <a href="#benefits" className="hover:text-indigo-400 transition-colors">
                  導入メリット
                </a>
              </li>
              <li>
                <a href="#plans" className="hover:text-indigo-400 transition-colors">
                  料金プラン
                </a>
              </li>
            </ul>
          </div>

          {/* お問い合わせ */}
          <div>
            <h3 className="text-lg font-bold mb-4">お問い合わせ</h3>
            <p className="text-slate-300 text-sm mb-4">
              お気軽にご相談ください。全国どこからでもご依頼可能です。
            </p>
            <a
              href="#cta"
              className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-full hover:bg-indigo-700 transition-colors text-sm font-bold"
            >
              無料相談はこちら
            </a>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} Streo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
