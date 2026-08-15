import React, { useState } from 'react';
import { Lightbulb, CheckCircle2, TrendingUp } from 'lucide-react';

const bloomLevels = [
  {
    level: 6,
    name: 'Creating (การสร้างสรรค์สิ่งใหม่)',
    desc: 'สังเคราะห์ข้อมูล ออกแบบ วางแผน พัฒนาผลงาน นวัตกรรม หรือโซลูชันใหม่ด้วยตนเอง',
    keywords: 'ออกแบบ, สร้างสรรค์, ประดิษฐ์, วางแผน, สังเคราะห์',
    color: 'from-purple-600 to-indigo-600',
    order: 'Higher-Order Thinking (HOTS)'
  },
  {
    level: 5,
    name: 'Evaluating (การประเมินค่า)',
    desc: 'ตัดสินคุณค่า ตรวจสอบ วิพากษ์ เปรียบเทียบความน่าเชื่อถือบนพื้นฐานของเกณฑ์มาตรฐาน',
    keywords: 'ประเมิน, ตัดสิน, วิจารณ์, ให้เหตุผล, ตรวจสอบ',
    color: 'from-indigo-600 to-blue-600',
    order: 'Higher-Order Thinking (HOTS)'
  },
  {
    level: 4,
    name: 'Analyzing (การวิเคราะห์)',
    desc: 'แยกแยะองค์ประกอบ จำแนกความสัมพันธ์ เชื่อมโยงสาเหตุและผลลัพธ์ของข้อมูล',
    keywords: 'วิเคราะห์, แยกแยะ, เปรียบเทียบ, จัดกลุ่ม, ตรวจสอบความต่าง',
    color: 'from-blue-600 to-teal-600',
    order: 'Higher-Order Thinking (HOTS)'
  },
  {
    level: 3,
    name: 'Applying (การประยุกต์ใช้)',
    desc: 'นำความรู้ กฎ สูตร หรือทฤษฎีไปแก้ปัญหาในสถานการณ์ใหม่หรือโจทย์จริง',
    keywords: 'ประยุกต์, คำนวณ, สาธิต, แก้ไขปัญหา, ดำเนินการ',
    color: 'from-teal-600 to-emerald-600',
    order: 'Lower-Order Thinking (LOTS)'
  },
  {
    level: 2,
    name: 'Understanding (ความเข้าใจ)',
    desc: 'อธิบายความหมาย แปลความ สรุปความ และยกตัวอย่างด้วยสำนวนของตนเอง',
    keywords: 'อธิบาย, แปลความ, สรุป, ขยายความ, ยกตัวอย่าง',
    color: 'from-emerald-600 to-amber-600',
    order: 'Lower-Order Thinking (LOTS)'
  },
  {
    level: 1,
    name: 'Remembering (การจำ)',
    desc: 'จดจำ ระลึก บอกชื่อ นิยาม ท่องจำสูตร หรือข้อเท็จจริงที่เคยได้ยินมา',
    keywords: 'จำ, บอกชื่อ, ท่องจำ, ระบุ, นิยาม',
    color: 'from-amber-600 to-orange-600',
    order: 'Lower-Order Thinking (LOTS)'
  }
];

export default function BloomPyramid() {
  const [activeLevel, setActiveLevel] = useState(bloomLevels[0]);

  return (
    <div className="my-8 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
            Pedagogy Framework
          </span>
          <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1.5">
            Bloom’s Taxonomy ฉบับปรับปรุงใหม่ (Revised Bloom 2001)
          </h4>
        </div>
        <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">Anderson & Krathwohl (2001)</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Pyramid levels */}
        <div className="lg:col-span-7 space-y-2.5">
          {bloomLevels.map((lvl, index) => {
            const isActive = activeLevel.level === lvl.level;
            const width = 55 + (index * 8);

            return (
              <button
                key={lvl.level}
                onClick={() => setActiveLevel(lvl)}
                style={{ width: `${width}%` }}
                className={`mx-auto block p-3.5 sm:p-4 rounded-2xl text-left transition-all text-white shadow-sm font-medium ${
                  isActive 
                    ? 'ring-4 ring-purple-400/60 scale-102 bg-gradient-to-r ' + lvl.color
                    : 'opacity-85 hover:opacity-100 bg-gradient-to-r ' + lvl.color
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm sm:text-base font-bold truncate">
                    ระดับ {lvl.level}: {lvl.name}
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-md bg-black/30 uppercase font-bold shrink-0">
                    {lvl.level >= 4 ? 'HOTS' : 'LOTS'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Level detail info */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
              {activeLevel.order}
            </span>
            <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-bold bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
              ระดับ {activeLevel.level} / 6
            </span>
          </div>

          <h5 className="font-bold text-lg sm:text-xl text-slate-900 dark:text-white leading-snug">
            {activeLevel.name}
          </h5>

          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {activeLevel.desc}
          </p>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-700">
            <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
              คำกริยาสำคัญ (Key Action Verbs):
            </p>
            <div className="flex flex-wrap gap-2">
              {activeLevel.keywords.split(', ').map((kw, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
