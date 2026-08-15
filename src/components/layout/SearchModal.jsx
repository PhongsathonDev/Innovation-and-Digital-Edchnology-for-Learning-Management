import React, { useState, useEffect, useRef } from 'react';
import { Search, X, BookOpen, Layers, Laptop, Presentation, Sparkles, Command, ArrowRight } from 'lucide-react';
import { chapters } from '../../data/chaptersData';
import { presentationShortcuts } from '../../data/shortcutsData';

export default function SearchModal({ isOpen, onClose, onSelectChapter, onSelectSection }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onSelectChapter(null, true); // trigger open
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onSelectChapter]);

  if (!isOpen) return null;

  // Search logic
  const normalizedQuery = query.toLowerCase().trim();

  const matchingSections = [];
  if (normalizedQuery) {
    chapters.forEach(ch => {
      ch.sections.forEach(sec => {
        if (sec.title.toLowerCase().includes(normalizedQuery) || ch.title.toLowerCase().includes(normalizedQuery)) {
          matchingSections.push({
            type: 'section',
            chapterId: ch.id,
            chapterTitle: ch.title,
            sectionId: sec.id,
            title: sec.title
          });
        }
      });
    });
  }

  const matchingShortcuts = normalizedQuery
    ? presentationShortcuts.filter(s => 
        s.name.toLowerCase().includes(normalizedQuery) || 
        s.key.toLowerCase().includes(normalizedQuery) || 
        s.desc.toLowerCase().includes(normalizedQuery)
      )
    : [];

  const handleSelect = (chapterId, sectionId) => {
    onSelectChapter(chapterId);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          const yOffset = -80;
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      {/* Click outside to close */}
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10 flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 gap-3">
          <Search className="w-5 h-5 text-brand-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาบทเรียน, ทฤษฎี, สเปกฮาร์ดแวร์, คีย์ลัด หรือเครื่องมือดิจิทัล..."
            className="flex-1 bg-transparent text-sm sm:text-base text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              <X className="w-4 h-4" />
            </button>
          )}
          <button 
            onClick={onClose}
            className="px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
          >
            Esc
          </button>
        </div>

        {/* Search Results / Quick Suggestions */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          {!normalizedQuery && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                คำค้นหายอดนิยม (Popular Searches)
              </p>
              <div className="flex flex-wrap gap-2">
                {['Edgar Dale', 'Bloom Taxonomy', 'Google Classroom', 'ALR Screen', 'WCAG 2.1', 'คีย์ลัด B/W', 'Think-Pair-Share', 'LMS Matrix'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-brand-950/40 dark:hover:text-brand-400 transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                  บทเรียนทั้งหมด (All Modules)
                </p>
                <div className="space-y-1.5">
                  {chapters.map(ch => (
                    <button
                      key={ch.id}
                      onClick={() => handleSelect(ch.id)}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-brand-100 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center text-xs font-bold">
                          {ch.number}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400">
                            {ch.title}
                          </p>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 truncate max-w-md">
                            {ch.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-500 group-hover:translate-x-0.5 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Render Found Sections */}
          {matchingSections.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-2">
                หัวข้อที่ตรงกัน ({matchingSections.length})
              </p>
              <div className="space-y-1.5">
                {matchingSections.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelect(item.chapterId, item.sectionId)}
                    className="w-full text-left p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 hover:bg-brand-50 dark:hover:bg-brand-950/40 transition-colors flex items-center justify-between group border border-slate-200/50 dark:border-slate-700/50"
                  >
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-600 dark:text-slate-300">
                        {item.chapterTitle}
                      </span>
                      <p className="text-xs font-medium text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400">
                        {item.title}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-500 group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Render Found Shortcuts */}
          {matchingShortcuts.length > 0 && (
            <div className="pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-2">
                คีย์ลัดที่พบ ({matchingShortcuts.length})
              </p>
              <div className="space-y-1.5">
                {matchingShortcuts.map((sc, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleSelect('handbook', 'sec-h-2')}
                    className="p-2.5 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 flex items-center justify-between cursor-pointer hover:bg-amber-100/50 dark:hover:bg-amber-950/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <kbd className="px-2 py-1 text-xs font-mono font-bold bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 rounded shadow-sm">
                        {sc.key}
                      </kbd>
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">{sc.name}</p>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400">{sc.desc}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-amber-700 dark:text-amber-400">ดูในคู่มือ →</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {normalizedQuery && matchingSections.length === 0 && matchingShortcuts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-400 text-sm">ไม่พบผลลัพธ์สำหรับ "{query}"</p>
              <p className="text-xs text-slate-500 mt-1">ลองค้นหาด้วยคำสำคัญ เช่น "Active", "LMS", "Bloom", "Canva", "จอภาพ"</p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300">
          <span>กด Esc เพื่อปิด</span>
          <span>รองรับการค้นหาหัวข้อ ทฤษฎี และคีย์ลัด</span>
        </div>
      </div>
    </div>
  );
}
