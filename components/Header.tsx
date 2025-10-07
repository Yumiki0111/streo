'use client';

import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-slate-200 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* ロゴ */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold flex items-center gap-2.5">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none">
                <defs>
                  <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#635BFF" />
                    <stop offset="100%" stopColor="#7C6EFF" />
                  </linearGradient>
                </defs>
                <path d="M3 12 L9 6 L15 12 L21 6" stroke="url(#logoGradient)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                <path d="M3 18 L9 12 L15 18 L21 12" stroke="url(#logoGradient)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.4"/>
              </svg>
              <span className="text-[#635BFF]">Streo</span>
            </h1>
          </div>

          {/* デスクトップメニュー */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('features')}
              className="text-slate-700 hover:text-indigo-600 transition-colors font-medium text-sm"
            >
              サービス
            </button>
            <button
              onClick={() => scrollToSection('benefits')}
              className="text-slate-700 hover:text-indigo-600 transition-colors font-medium text-sm"
            >
              メリット
            </button>
            <button
              onClick={() => scrollToSection('plans')}
              className="text-slate-700 hover:text-indigo-600 transition-colors font-medium text-sm"
            >
              料金プラン
            </button>
            <button
              onClick={() => scrollToSection('cta')}
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-full hover:bg-indigo-700 transition-colors font-semibold text-sm"
            >
              無料相談
            </button>
          </div>

          {/* モバイルメニューボタン */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-700 hover:text-indigo-600 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* モバイルメニュー */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => scrollToSection('features')}
                className="text-slate-700 hover:text-indigo-600 transition-colors text-left py-2"
              >
                サービス
              </button>
              <button
                onClick={() => scrollToSection('benefits')}
                className="text-slate-700 hover:text-indigo-600 transition-colors text-left py-2"
              >
                メリット
              </button>
              <button
                onClick={() => scrollToSection('plans')}
                className="text-slate-700 hover:text-indigo-600 transition-colors text-left py-2"
              >
                料金プラン
              </button>
              <button
                onClick={() => scrollToSection('cta')}
                className="bg-indigo-600 text-white px-6 py-2.5 rounded-full hover:bg-indigo-700 transition-colors font-semibold text-sm text-center"
              >
                無料相談
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
