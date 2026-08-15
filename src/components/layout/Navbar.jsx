import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Search, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Sparkles, 
  Bookmark, 
  Share2,
  CheckCircle2,
  Type
} from 'lucide-react';
import { chapters } from '../../data/chaptersData';

export default function Navbar({ 
  currentChapterId, 
  setCurrentChapterId, 
  darkMode, 
  setDarkMode, 
  sidebarOpen, 
  setSidebarOpen,
  onOpenSearch,
  onOpenQuiz,
  bookmarks,
  toggleBookmark,
  fontSize,
  setFontSize
}) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        const scroll = (totalScroll / windowHeight) * 100;
        setScrollProgress(scroll);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isCurrentBookmarked = bookmarks.includes(currentChapterId);

  const cycleFontSize = () => {
    if (fontSize === 'normal') setFontSize('md');
    else if (fontSize === 'md') setFontSize('lg');
    else if (fontSize === 'lg') setFontSize('xl');
    else setFontSize('normal');
  };

  const getFontSizeLabel = () => {
    if (fontSize === 'normal') return 'ขนาดปกติ';
    if (fontSize === 'md') return 'ขนาดกลาง';
    if (fontSize === 'lg') return 'ขนาดใหญ่';
    if (fontSize === 'xl') return 'ขนาดใหญ่พิเศษ';
    return 'ปกติ';
  };

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
      {/* Top Scroll Indicator */}
      <div 
        className="h-1 bg-gradient-to-r from-brand-500 via-purple-500 to-emerald-400 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="เปิดเมนูสารบัญ"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div 
              onClick={() => setCurrentChapterId('chapter-1')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-base sm:text-lg tracking-tight bg-gradient-to-r from-brand-600 to-purple-600 dark:from-brand-400 dark:to-purple-400 bg-clip-text text-transparent">
                  EduTech MasterHub
                </span>
                <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-xs font-semibold rounded-full bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300">
                  คู่มือสอบ
                </span>
              </div>
            </div>
          </div>

          {/* Quick Chapter Selector (Desktop) */}
          <nav className="hidden xl:flex items-center gap-1.5">
            {chapters.map((ch) => {
              const active = currentChapterId === ch.id;
              return (
                <button
                  key={ch.id}
                  onClick={() => setCurrentChapterId(ch.id)}
                  className={`px-3 py-1.5 rounded-xl text-sm font-semibold transition-all ${
                    active
                      ? 'bg-brand-600 text-white shadow-sm shadow-brand-600/30'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {typeof ch.number === 'number' ? `บทที่ ${ch.number}` : ch.number}
                </button>
              );
            })}
          </nav>

          {/* Right Action Tools */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Search Button */}
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700/80 transition-colors border border-slate-200 dark:border-slate-700/60"
            >
              <Search className="w-4 h-4 text-slate-400" />
              <span className="hidden md:inline">ค้นหา...</span>
              <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[11px] font-mono bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded text-slate-500">
                Ctrl+K
              </kbd>
            </button>

            {/* Font Size Adjuster Button */}
            <button
              onClick={cycleFontSize}
              title={`ปรับขนาดตัวอักษร: ปัจจุบัน (${getFontSizeLabel()})`}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700/60"
            >
              <Type className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
              <span className="hidden sm:inline">{getFontSizeLabel()}</span>
              <span className="sm:hidden">{fontSize === 'normal' ? 'A' : fontSize === 'md' ? 'A+' : fontSize === 'lg' ? 'A++' : 'A+++'}</span>
            </button>

            {/* Quiz Button */}
            <button
              onClick={onOpenQuiz}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm shadow-emerald-600/20 transition-all active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">ทำข้อสอบ</span>
              <span className="sm:hidden">ควิซ</span>
            </button>

            {/* Bookmark Toggle */}
            <button
              onClick={() => toggleBookmark(currentChapterId)}
              title={isCurrentBookmarked ? 'ลบบุ๊กมาร์ก' : 'บุ๊กมาร์กบทนี้'}
              className={`p-2 rounded-xl transition-colors ${
                isCurrentBookmarked
                  ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40 border border-amber-300/40'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isCurrentBookmarked ? 'fill-current' : ''}`} />
            </button>

            {/* Share Link */}
            <button
              onClick={handleShare}
              title="คัดลอกลิงก์"
              className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
            >
              {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="สลับโหมดมืด/สว่าง"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
