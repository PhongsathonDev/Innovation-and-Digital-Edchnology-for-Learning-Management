import React, { useState } from 'react';
import { presentationShortcuts } from '../../data/shortcutsData';
import { Sparkles, Monitor, MousePointer, Highlighter, EyeOff, RotateCcw } from 'lucide-react';

export default function ShortcutsTester() {
  const [screenMode, setScreenMode] = useState('normal'); // 'normal', 'black', 'white'
  const [activeTool, setActiveTool] = useState('pointer'); // 'pointer', 'laser', 'pen', 'highlighter', 'hidden'
  const [activeShortcut, setActiveShortcut] = useState(null);

  const simulateKey = (sc) => {
    setActiveShortcut(sc);
    if (sc.key === 'B') {
      setScreenMode(prev => prev === 'black' ? 'normal' : 'black');
    } else if (sc.key === 'W') {
      setScreenMode(prev => prev === 'white' ? 'normal' : 'white');
    } else if (sc.key.includes('Ctrl + L')) {
      setActiveTool('laser');
    } else if (sc.key.includes('Ctrl + I')) {
      setActiveTool('highlighter');
    } else if (sc.key.includes('Ctrl + P')) {
      setActiveTool('pen');
    } else if (sc.key.includes('Ctrl + H')) {
      setActiveTool('hidden');
    } else if (sc.key.includes('Ctrl + U') || sc.key.includes('Ctrl + A')) {
      setActiveTool('pointer');
    } else if (sc.key === 'E') {
      setScreenMode('normal');
      setActiveTool('pointer');
    }
  };

  const resetSimulation = () => {
    setScreenMode('normal');
    setActiveTool('pointer');
    setActiveShortcut(null);
  };

  return (
    <div className="my-8 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            Interactive Simulator
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
            เครื่องจำลองคีย์ลัดการนำเสนอในชั้นเรียน (Shortcuts Simulator)
          </h4>
        </div>
        <button
          onClick={resetSimulation}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors self-start"
        >
          <RotateCcw className="w-3.5 h-3.5" /> รีเซ็ตหน้าจอ
        </button>
      </div>

      {/* Screen Preview Canvas */}
      <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden shadow-inner border border-slate-300 dark:border-slate-700 flex items-center justify-center transition-all duration-300">
        {screenMode === 'black' ? (
          <div className="w-full h-full bg-black flex flex-col items-center justify-center text-slate-400">
            <span className="text-xl font-bold tracking-widest uppercase text-white mb-2">
              [ หน้าจอดำสนิท (Black Screen) ]
            </span>
            <p className="text-xs text-slate-400 max-w-sm text-center px-4">
              ใช้ดึงสมาธินักเรียนกลับมาที่ตัวครูผู้สอน หรือหยุดเพื่อเริ่มกิจกรรมอภิปราย (กดปุ่ม B อีกครั้งเพื่อยกเลิก)
            </p>
          </div>
        ) : screenMode === 'white' ? (
          <div className="w-full h-full bg-white flex flex-col items-center justify-center text-slate-800 border-8 border-slate-200">
            <span className="text-xl font-bold tracking-widest uppercase text-slate-900 mb-2">
              [ หน้าจอขาวสว่าง (White Screen) ]
            </span>
            <p className="text-xs text-slate-600 max-w-sm text-center px-4">
              ใช้เป็นฉากรับแสงสว่างให้ครูเขียนเสริมบนกระดานไวท์บอร์ดจริง (กดปุ่ม W เพื่อยกเลิก)
            </p>
          </div>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-indigo-900 via-brand-950 to-slate-950 p-6 flex flex-col justify-between text-white relative">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-brand-300 uppercase tracking-widest">
                Slide 15: EdTech Innovation
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-white/10 text-white">
                Live Presenter
              </span>
            </div>

            <div className="space-y-2 max-w-md">
              <h5 className="text-xl sm:text-2xl font-extrabold text-white">
                ระบบนิเวศการเรียนรู้ดิจิทัล
              </h5>
              <p className="text-xs text-slate-300">
                การผสานรวม Active Learning, LMS และปัญญาประดิษฐ์เพื่อการศึกษาเฉพาะบุคคล
              </p>
            </div>

            {/* Simulated Pointer/Laser/Pen */}
            <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-white/10 pt-2">
              <span>สถานะเครื่องมือ: <strong className="text-white uppercase">{activeTool}</strong></span>
              {activeShortcut && (
                <span className="text-amber-300 font-medium">กดปุ่ม: {activeShortcut.key} ({activeShortcut.name})</span>
              )}
            </div>

            {/* Floating Visual Tool Indicator */}
            {activeTool === 'laser' && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                <span className="w-4 h-4 rounded-full bg-red-500 shadow-glow animate-pulse ring-4 ring-red-400/50" />
                <span className="text-xs font-bold text-red-400 bg-black/60 px-2 py-0.5 rounded">Laser Pointer Active</span>
              </div>
            )}
            {activeTool === 'pen' && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                <span className="w-3 h-3 bg-blue-400 rounded-sm" />
                <span className="text-xs font-bold text-blue-300 bg-black/60 px-2 py-0.5 rounded">Pen Mode (วาดเขียนโน้ต)</span>
              </div>
            )}
            {activeTool === 'highlighter' && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                <span className="px-3 py-1 bg-yellow-400/80 text-black font-extrabold text-xs rounded shadow">
                  === Highlighted Text ===
                </span>
              </div>
            )}
            {activeTool === 'hidden' && (
              <div className="absolute bottom-4 right-4 text-xs font-bold text-slate-400 bg-black/60 px-2 py-1 rounded">
                [ เมาส์ถูกซ่อนแล้ว ]
              </div>
            )}
          </div>
        )}
      </div>

      {/* Interactive Key Buttons Grid */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-3">
          คลิกปุ่มเพื่อทดสอบคีย์ลัดแต่ละตัว:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {presentationShortcuts.map((sc, idx) => (
            <button
              key={idx}
              onClick={() => simulateKey(sc)}
              className={`p-3 rounded-xl text-left border transition-all flex items-start gap-3 group ${
                activeShortcut?.key === sc.key
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700/60'
              }`}
            >
              <kbd className="px-2.5 py-1 text-xs font-mono font-bold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-brand-600 dark:text-brand-400 shadow-sm shrink-0">
                {sc.key}
              </kbd>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400">
                  {sc.name}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug mt-0.5">
                  {sc.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
