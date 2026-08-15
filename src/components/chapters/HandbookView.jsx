import React from 'react';
import { 
  BookOpen, 
  Clock, 
  Sparkles, 
  AlertTriangle, 
  Tv, 
  Award, 
  CheckCircle2, 
  XCircle,
  HelpCircle,
  Share2,
  Monitor
} from 'lucide-react';
import ShortcutsTester from '../widgets/ShortcutsTester';
import { presentationPitfalls, livePlatforms } from '../../data/shortcutsData';

export default function HandbookView({ onOpenQuiz }) {
  return (
    <div className="space-y-12 animate-fadeIn">
      {/* Handbook Hero Banner */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-rose-900 via-purple-950 to-slate-900 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/15 backdrop-blur-md text-rose-200 border border-white/20">
              คู่มือพิเศษ & เตรียมสอบ
            </span>
            <span className="flex items-center gap-1.5 text-sm text-rose-200 font-medium">
              <Clock className="w-4 h-4" /> อ่านประมาณ 8 นาที
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
            คู่มือสรุปพิเศษและคลังเทคนิคเชิงปฏิบัติ (Practical Handbook)
          </h1>
          <p className="text-base sm:text-lg text-rose-100/90 leading-relaxed pt-1 font-normal">
            คลังคีย์ลัดอินเทอร์แอคทีฟ, 7 ข้อผิดพลาดที่ต้องระวัง, แพลตฟอร์มคลาสสด และสูตรสรุปความจำสำหรับเตรียมตัวสอบ
          </p>
        </div>
      </div>

      {/* SECTION 1: 7 Presentation Pitfalls */}
      <section id="sec-h-1" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
            หลุมพรางที่ต้องระวัง
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            1. 7 ข้อผิดพลาดของการนำเสนอในชั้นเรียนที่ต้องหลีกเลี่ยง
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {presentationPitfalls.map((pit) => (
            <div key={pit.id} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-red-500 font-bold text-xs sm:text-sm">
                <AlertTriangle className="w-4 h-4" />
                <span>ข้อผิดพลาด #{pit.id}</span>
              </div>
              <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                {pit.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {pit.description}
              </p>
              <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-xs sm:text-sm text-emerald-950 dark:text-emerald-200">
                💡 <strong>แนวทางแก้ไข:</strong> {pit.solution}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: Shortcuts Simulator */}
      <section id="sec-h-2" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
            คลังคีย์ลัด
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            2. คลังคีย์ลัดควบคุมสไลด์ (Shortcuts Simulator)
          </h2>
        </div>

        <ShortcutsTester />
      </section>

      {/* SECTION 3: Live Interactive Platforms */}
      <section id="sec-h-3" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
            แพลตฟอร์มคลาสสด
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            3. วิเคราะห์ความสามารถพิเศษของแพลตฟอร์มนำเสนอเชิงปฏิสัมพันธ์
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {livePlatforms.map((plat, idx) => (
            <div key={idx} className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  {plat.name}
                </h3>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {plat.badge}
                </span>
              </div>

              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                {plat.features.map((f, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="w-2 h-2 rounded-full bg-rose-500 mt-2 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: Exam Cheat Sheet & Key Memorization */}
      <section id="sec-h-4" className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white border border-indigo-800/60 shadow-2xl space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-indigo-800/60">
          <div>
            <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Exam Cheat Sheet
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white mt-1.5">
              สูตรสรุปความจำ & จุดเน้นออกสอบ (Key Points)
            </h3>
          </div>
          <button
            onClick={onOpenQuiz}
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md self-start"
          >
            <Award className="w-5 h-5" /> เริ่มทำแบบทดสอบวัดผล
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
          <div className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-2.5">
            <span className="font-bold text-amber-300 text-base block">1. วิวัฒนาการ 4 ยุค</span>
            <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
              <strong>ดั้งเดิม:</strong> ครูเป็นศูนย์กลาง (Teacher-Centered)<br/>
              <strong>มวลชน:</strong> แท่นพิมพ์ลดต้นทุนตำรา<br/>
              <strong>ศตวรรษที่ 20:</strong> แอนาล็อก (TV, Overhead Projector, Teaching Machine)<br/>
              <strong>ปัจจุบัน:</strong> ผู้เรียนเป็นศูนย์กลาง (Learner-Centered), LMS, AI
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-2.5">
            <span className="font-bold text-emerald-300 text-base block">2. Edgar Dale & Bloom's</span>
            <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
              <strong>Edgar Dale:</strong> ฐานล่างสุด (Doing/Teaching) จำได้ 90% ส่วนอ่านอย่างเดียวจำได้ 10%<br/>
              <strong>Revised Bloom 2001:</strong> สูงสุดคือ <em>Creating (การสร้างสรรค์สิ่งใหม่)</em> รองลงมาคือ Evaluating
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-2.5">
            <span className="font-bold text-sky-300 text-base block">3. สเปกฮาร์ดแวร์ & ดีไซน์</span>
            <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
              <strong>ความเร็วเน็ต:</strong> แนะนำ 10–20 Mbps ต่อผู้เรียนหนึ่งคน<br/>
              <strong>WCAG 2.1 AA:</strong> คอนทราสต์ขั้นต่ำ 4.5:1 (ข้อความใหญ่ 3:1)<br/>
              <strong>จอ ALR:</strong> สะท้อนแสงรอบข้างออก รับเฉพาะแสงโปรเจกเตอร์ สู้แสงไฟสว่างได้ดี
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-2.5">
            <span className="font-bold text-rose-300 text-base block">4. คีย์ลัดนำเสนอ</span>
            <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
              <strong>ปุ่ม B:</strong> หน้าจอดำสนิท (Black screen)<br/>
              <strong>ปุ่ม W:</strong> หน้าจอขาวสว่าง (White screen)<br/>
              <strong>Ctrl + L:</strong> เลเซอร์พอยเตอร์สีแดง (Laser)<br/>
              <strong>Ctrl + H:</strong> ซ่อนตัวชี้เมาส์ (Hide cursor)
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
