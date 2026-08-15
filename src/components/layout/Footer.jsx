import React from 'react';
import { ArrowUp, BookOpen, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { chapters } from '../../data/chaptersData';

export default function Footer({ currentChapterId, setCurrentChapterId, onOpenQuiz }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentIndex = chapters.findIndex(c => c.id === currentChapterId);
  const prevChapter = currentIndex > 0 ? chapters[currentIndex - 1] : null;
  const nextChapter = currentIndex < chapters.length - 1 ? chapters[currentIndex + 1] : null;

  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Next / Previous Chapter Navigation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {prevChapter ? (
            <button
              onClick={() => {
                setCurrentChapterId(prevChapter.id);
                scrollToTop();
              }}
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-brand-300 dark:hover:border-brand-700 bg-slate-50 dark:bg-slate-800/40 text-left transition-all group"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                ← บทเรียนก่อนหน้า
              </span>
              <p className="text-sm font-bold text-slate-900 dark:text-white mt-1 group-hover:text-brand-600 dark:group-hover:text-brand-400">
                {prevChapter.title}
              </p>
            </button>
          ) : <div />}

          {nextChapter ? (
            <button
              onClick={() => {
                setCurrentChapterId(nextChapter.id);
                scrollToTop();
              }}
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-brand-300 dark:hover:border-brand-700 bg-slate-50 dark:bg-slate-800/40 text-right transition-all group"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                บทเรียนถัดไป →
              </span>
              <p className="text-sm font-bold text-slate-900 dark:text-white mt-1 group-hover:text-brand-600 dark:group-hover:text-brand-400">
                {nextChapter.title}
              </p>
            </button>
          ) : (
            <button
              onClick={onOpenQuiz}
              className="p-4 rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/30 text-right transition-all group"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center justify-end gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> จบบทเรียนทั้งหมดแล้ว
              </span>
              <p className="text-sm font-bold text-emerald-900 dark:text-emerald-100 mt-1">
                ทำแบบทดสอบประเมินความรู้รวมทุกบท →
              </p>
            </button>
          )}
        </div>

        {/* Footer Brand & Summary */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-sm text-slate-900 dark:text-white">EduTech MasterHub</span>
              <p className="text-xs text-slate-600 dark:text-slate-300">พอร์ทัลสรุปบทเรียนและนวัตกรรมเทคโนโลยีสารสนเทศทางการศึกษา</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-brand-950/40 dark:hover:text-brand-400 transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              กลับขึ้นด้านบน
            </button>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-slate-600 dark:text-slate-300">
          <p>© 2026 EduTech MasterHub • Crafted with Impeccable Design Standards for Responsive Learning</p>
        </div>
      </div>
    </footer>
  );
}
