import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';
import SearchModal from './components/layout/SearchModal';
import QuizModal from './components/widgets/QuizModal';
import Chapter1View from './components/chapters/Chapter1View';
import Chapter2View from './components/chapters/Chapter2View';
import Chapter3View from './components/chapters/Chapter3View';
import Chapter4View from './components/chapters/Chapter4View';
import HandbookView from './components/chapters/HandbookView';
import { chapters } from './data/chaptersData';

export default function App() {
  const [currentChapterId, setCurrentChapterId] = useState('chapter-1');
  const [darkMode, setDarkMode] = useState(() => {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [fontSize, setFontSize] = useState(() => {
    try {
      return localStorage.getItem('edutech_fontsize') || 'md'; // default to medium (comfortable)
    } catch {
      return 'md';
    }
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem('edutech_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [completedChapters, setCompletedChapters] = useState(() => {
    try {
      const saved = localStorage.getItem('edutech_completed');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [activeSectionId, setActiveSectionId] = useState('');

  // Handle Dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle Font Size class
  useEffect(() => {
    document.documentElement.classList.remove('font-size-normal', 'font-size-md', 'font-size-lg', 'font-size-xl');
    if (fontSize !== 'normal') {
      document.documentElement.classList.add(`font-size-${fontSize}`);
    }
    localStorage.setItem('edutech_fontsize', fontSize);
  }, [fontSize]);

  // Persist bookmarks
  const toggleBookmark = (chId) => {
    setBookmarks(prev => {
      const updated = prev.includes(chId) ? prev.filter(id => id !== chId) : [...prev, chId];
      localStorage.setItem('edutech_bookmarks', JSON.stringify(updated));
      return updated;
    });
  };

  const handleCompleteChapter = (chId) => {
    if (!completedChapters.includes(chId)) {
      const updated = [...completedChapters, chId];
      setCompletedChapters(updated);
      localStorage.setItem('edutech_completed', JSON.stringify(updated));
    }
  };

  // ScrollSpy listener
  useEffect(() => {
    const handleScrollSpy = () => {
      const currentChapter = chapters.find(c => c.id === currentChapterId);
      if (!currentChapter) return;

      const sections = currentChapter.sections.map(s => document.getElementById(s.id)).filter(Boolean);
      const scrollPos = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec.offsetTop <= scrollPos) {
          setActiveSectionId(sec.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [currentChapterId]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-200">
      {/* Top Navbar */}
      <Navbar
        currentChapterId={currentChapterId}
        setCurrentChapterId={setCurrentChapterId}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenQuiz={() => setQuizOpen(true)}
        bookmarks={bookmarks}
        toggleBookmark={toggleBookmark}
        fontSize={fontSize}
        setFontSize={setFontSize}
      />

      {/* Main Layout Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex">
        {/* Sidebar Component */}
        <Sidebar
          currentChapterId={currentChapterId}
          setCurrentChapterId={setCurrentChapterId}
          activeSectionId={activeSectionId}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          completedChapters={completedChapters}
        />

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 lg:pl-80 py-8">
          {currentChapterId === 'chapter-1' && <Chapter1View onOpenQuiz={() => setQuizOpen(true)} />}
          {currentChapterId === 'chapter-2' && <Chapter2View onOpenQuiz={() => setQuizOpen(true)} />}
          {currentChapterId === 'chapter-3' && <Chapter3View onOpenQuiz={() => setQuizOpen(true)} />}
          {currentChapterId === 'chapter-4' && <Chapter4View onOpenQuiz={() => setQuizOpen(true)} />}
          {currentChapterId === 'handbook' && <HandbookView onOpenQuiz={() => setQuizOpen(true)} />}
        </main>
      </div>

      {/* Footer */}
      <Footer
        currentChapterId={currentChapterId}
        setCurrentChapterId={setCurrentChapterId}
        onOpenQuiz={() => setQuizOpen(true)}
      />

      {/* Search Command Palette Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectChapter={(chId, triggerOpen) => {
          if (triggerOpen) {
            setSearchOpen(true);
          } else if (chId) {
            setCurrentChapterId(chId);
          }
        }}
      />

      {/* Knowledge Quiz Modal */}
      <QuizModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        initialChapterId={currentChapterId}
        onCompleteChapter={handleCompleteChapter}
      />
    </div>
  );
}
