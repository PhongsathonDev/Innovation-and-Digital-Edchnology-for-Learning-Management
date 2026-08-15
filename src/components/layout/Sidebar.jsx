import React from 'react';
import { 
  Layers, 
  Laptop, 
  Presentation, 
  Sparkles, 
  BookOpen, 
  ChevronRight,
  Clock,
  CheckCircle2,
  X
} from 'lucide-react';
import { chapters } from '../../data/chaptersData';

const iconMap = {
  Layers: Layers,
  Laptop: Laptop,
  Presentation: Presentation,
  Sparkles: Sparkles,
  BookOpen: BookOpen
};

export default function Sidebar({ 
  currentChapterId, 
  setCurrentChapterId, 
  activeSectionId,
  sidebarOpen, 
  setSidebarOpen,
  completedChapters = []
}) {
  const currentChapter = chapters.find(c => c.id === currentChapterId) || chapters[0];

  const handleSectionClick = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const yOffset = -80; // offset for sticky navbar
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    // Auto-close on mobile
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`fixed top-16 bottom-0 left-0 z-40 w-72 sm:w-80 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-transform duration-300 ease-in-out lg:translate-x-0 overflow-y-auto ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 space-y-6">
          {/* Mobile Header with Close Button */}
          <div className="flex items-center justify-between lg:hidden pb-3 border-b border-slate-200 dark:border-slate-800">
            <span className="font-bold text-base text-slate-900 dark:text-white">สารบัญบทเรียน</span>
            <button 
              onClick={() => setSidebarOpen(false)}
              className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chapter Navigation List */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 px-2">
              บทเรียนทั้งหมด (Course Modules)
            </h3>
            <div className="space-y-1.5">
              {chapters.map((ch) => {
                const IconComponent = iconMap[ch.icon] || BookOpen;
                const isActive = currentChapterId === ch.id;
                const isCompleted = completedChapters.includes(ch.id);

                return (
                  <button
                    key={ch.id}
                    onClick={() => {
                      setCurrentChapterId(ch.id);
                      if (window.innerWidth < 1024) {
                        setSidebarOpen(false);
                      }
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full text-left p-3 rounded-2xl text-sm font-medium transition-all flex items-start gap-3 group relative ${
                      isActive
                        ? 'bg-brand-50 dark:bg-brand-950/60 text-brand-800 dark:text-brand-200 font-bold border border-brand-300/80 dark:border-brand-700/80 shadow-sm'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <div className={`p-2 rounded-xl shrink-0 mt-0.5 ${
                      isActive 
                        ? 'bg-brand-600 text-white' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:text-slate-900 dark:group-hover:text-slate-100'
                    }`}>
                      <IconComponent className="w-4 h-4" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">
                          {typeof ch.number === 'number' ? `บทที่ ${ch.number}` : 'พิเศษ'}
                        </span>
                        {isCompleted && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        )}
                      </div>
                      <p className="truncate text-sm font-semibold mt-0.5">
                        {ch.title}
                      </p>
                    </div>

                    {isActive && (
                      <ChevronRight className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0 self-center" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Table of Contents for Current Chapter */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-2.5 px-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                หัวข้อในบทนี้ (In this Chapter)
              </h3>
              <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                {currentChapter.readTime}
              </span>
            </div>

            <div className="space-y-1 pl-1">
              {currentChapter.sections.map((sec, idx) => {
                const isSectionActive = activeSectionId === sec.id;
                return (
                  <button
                    key={sec.id}
                    onClick={() => handleSectionClick(sec.id)}
                    className={`w-full text-left py-2 px-3 rounded-xl text-sm transition-all flex items-center justify-between group ${
                      isSectionActive
                        ? 'text-brand-600 dark:text-brand-400 font-bold bg-brand-50/60 dark:bg-brand-950/40'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <span className="truncate pr-2 leading-normal">{sec.title}</span>
                    <span className="text-xs text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                      #{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Learning Tip */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-brand-50 to-indigo-50 dark:from-brand-950/40 dark:to-indigo-950/40 border border-brand-100 dark:border-brand-900/60 text-xs">
            <div className="flex items-center gap-1.5 text-brand-700 dark:text-brand-300 font-bold mb-1.5 text-sm">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Pro Tip: การจำให้แม่น</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
              ตามหลัก Edgar Dale การลงมือทำ (Doing) และจำลองสถานการณ์จริงจะช่วยให้จดจำได้สูงถึง 90%
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
