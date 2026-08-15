import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Sparkles, RefreshCw } from 'lucide-react';

const colorPresets = [
  { name: 'ดำบนขาว (Optimal)', textColor: '#0f172a', bgColor: '#ffffff', ratio: '19.5:1', aaNormal: true, aaLarge: true, aaa: true },
  { name: 'ขาวบนน้ำเงินเข้ม (Optimal)', textColor: '#ffffff', bgColor: '#1e1b4b', ratio: '16.8:1', aaNormal: true, aaLarge: true, aaa: true },
  { name: 'เทากลางบนขาว (Fail WCAG)', textColor: '#94a3b8', bgColor: '#ffffff', ratio: '2.5:1', aaNormal: false, aaLarge: false, aaa: false },
  { name: 'เหลืองบนขาว (Critical Fail)', textColor: '#eab308', bgColor: '#ffffff', ratio: '1.8:1', aaNormal: false, aaLarge: false, aaa: false },
  { name: 'เขียวเข้มบนขาว (Pass AA)', textColor: '#065f46', bgColor: '#ffffff', ratio: '7.8:1', aaNormal: true, aaLarge: true, aaa: true },
];

export default function ContrastChecker() {
  const [selectedPreset, setSelectedPreset] = useState(colorPresets[0]);

  return (
    <div className="my-8 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            Accessibility Simulator
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
            เครื่องมือจำลองมาตรฐานคอนทราสต์สี (WCAG 2.1 Simulator)
          </h4>
        </div>
        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">เกณฑ์ขั้นต่ำ AA: 4.5:1</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Visual Live Sample Box */}
        <div 
          className="lg:col-span-6 p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-center min-h-[160px] shadow-sm"
          style={{ 
            backgroundColor: selectedPreset.bgColor, 
            color: selectedPreset.textColor,
            borderColor: selectedPreset.aaNormal ? '#10b981' : '#ef4444' 
          }}
        >
          <span className="text-xs font-bold uppercase tracking-wider opacity-75">
            ตัวอย่างข้อความพรีเซนเทชัน (Sample Slide)
          </span>
          <h5 className="text-xl sm:text-2xl font-extrabold mt-1">
            เทคโนโลยีสารสนเทศเพื่อการศึกษา
          </h5>
          <p className="text-xs sm:text-sm mt-2 opacity-90 leading-relaxed">
            ข้อความนี้จำลองการมองเห็นของผู้เรียนในแถวหลังของห้องเรียน เพื่อทดสอบความคมชัดของคู่สี
          </p>
        </div>

        {/* Score & Compliance Dashboard */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-600 dark:text-slate-300">อัตราส่วนคอนทราสต์:</span>
              <span className={`text-xl font-black ${selectedPreset.aaNormal ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}>
                {selectedPreset.ratio}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className={`p-2 rounded-lg border ${selectedPreset.aaNormal ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 text-emerald-700 dark:text-emerald-300' : 'bg-red-50 dark:bg-red-950/40 border-red-200 text-red-700 dark:text-red-300'}`}>
                <p className="font-bold">WCAG AA</p>
                <p className="text-[10px] mt-0.5">{selectedPreset.aaNormal ? '✓ ผ่าน (≥4.5:1)' : '✗ ตกเกณฑ์'}</p>
              </div>

              <div className={`p-2 rounded-lg border ${selectedPreset.aaLarge ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 text-emerald-700 dark:text-emerald-300' : 'bg-red-50 dark:bg-red-950/40 border-red-200 text-red-700 dark:text-red-300'}`}>
                <p className="font-bold">AA ข้อความใหญ่</p>
                <p className="text-[10px] mt-0.5">{selectedPreset.aaLarge ? '✓ ผ่าน (≥3:1)' : '✗ ตกเกณฑ์'}</p>
              </div>

              <div className={`p-2 rounded-lg border ${selectedPreset.aaa ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 text-emerald-700 dark:text-emerald-300' : 'bg-slate-100 dark:bg-slate-800 border-slate-200 text-slate-500'}`}>
                <p className="font-bold">WCAG AAA</p>
                <p className="text-[10px] mt-0.5">{selectedPreset.aaa ? '✓ ดีเลิศ (≥7:1)' : '- ไม่ถึง 7:1'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Presets Button Row */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
          เลือกคู่สีตัวอย่างเพื่อทดสอบ:
        </p>
        <div className="flex flex-wrap gap-2">
          {colorPresets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedPreset(preset)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all flex items-center gap-2 ${
                selectedPreset.name === preset.name
                  ? 'bg-brand-50 dark:bg-brand-950/50 border-brand-500 text-brand-700 dark:text-brand-300 ring-2 ring-brand-500/20 font-bold'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span 
                className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0" 
                style={{ backgroundColor: preset.bgColor }}
              />
              <span>{preset.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
