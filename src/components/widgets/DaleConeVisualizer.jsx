import React, { useState } from 'react';
import { Sparkles, Eye, Ear, Hand, BookOpen, Layers } from 'lucide-react';

const coneTiers = [
  {
    level: 1,
    title: 'Verbal Receiving: การอ่าน (Reading)',
    retention: '10%',
    type: 'Passive',
    color: 'bg-red-500/20 text-red-600 dark:text-red-400 border-red-500/30',
    barColor: 'bg-red-500',
    activity: 'อ่านหนังสือ ตำรา เอกสารสรุปบทเรียน',
    icon: BookOpen
  },
  {
    level: 2,
    title: 'Verbal Receiving: การได้ยินเสียง (Hearing Words)',
    retention: '20%',
    type: 'Passive',
    color: 'bg-orange-500/20 text-orange-600 dark:text-orange-400 border-orange-500/30',
    barColor: 'bg-orange-500',
    activity: 'ฟังบรรยายหน้าห้อง ฟังพอดแคสต์/วิทยุการศึกษา',
    icon: Ear
  },
  {
    level: 3,
    title: 'Visual Receiving: การดูภาพนิ่งและแผนภูมิ (Looking at Pictures)',
    retention: '30%',
    type: 'Passive',
    color: 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-500/30',
    barColor: 'bg-amber-500',
    activity: 'ดูแผนผัง สไลด์ อินโฟกราฟิก ภาพประกอบ',
    icon: Eye
  },
  {
    level: 4,
    title: 'Visual Receiving: ดูวิดีโอ & การสาธิต (Watching Video / Demonstration)',
    retention: '50%',
    type: 'Passive / Visual',
    color: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/30',
    barColor: 'bg-yellow-500',
    activity: 'ดูคลิปทดลองวิทยาศาสตร์ ดูสาธิตขั้นตอนจริง',
    icon: Layers
  },
  {
    level: 5,
    title: 'Active Participation: การมีส่วนร่วมอภิปราย (Participating in Discussion)',
    retention: '70%',
    type: 'Active',
    color: 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    barColor: 'bg-emerald-500',
    activity: 'อภิปรายกลุ่ม ถกเถียงปัญหา พูดแสดงความคิดเห็น',
    icon: Sparkles
  },
  {
    level: 6,
    title: 'Direct Action: ลงมือทำ & ถ่ายทอดให้ผู้อื่น (Doing & Teaching Others)',
    retention: '90%',
    type: 'Active / Direct',
    color: 'bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
    barColor: 'bg-indigo-600',
    activity: 'จำลองสถานการณ์จริง ทดลองปฏิบัติ ออกแบบชิ้นงาน และสอนเพื่อน',
    icon: Hand
  }
];

export default function DaleConeVisualizer() {
  const [selectedTier, setSelectedTier] = useState(coneTiers[5]); // Default to 90%

  return (
    <div className="my-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl border border-indigo-800/50">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
            Interactive Visualizer
          </span>
          <h4 className="text-xl sm:text-2xl font-bold text-white mt-1.5">
            กรวยประสบการณ์ของ Edgar Dale (Cone of Experience)
          </h4>
        </div>
        <p className="text-sm text-indigo-200">คลิกที่แต่ละชั้นเพื่อดูอัตราการจดจำ</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Visual Pyramid / Tier Stack */}
        <div className="lg:col-span-7 space-y-2.5">
          {coneTiers.map((tier, idx) => {
            const isSelected = selectedTier.level === tier.level;
            const widthPercent = 55 + idx * 8; // pyramid effect

            return (
              <button
                key={tier.level}
                onClick={() => setSelectedTier(tier)}
                style={{ width: `${widthPercent}%` }}
                className={`mx-auto block p-3.5 rounded-2xl text-left transition-all relative overflow-hidden border ${
                  isSelected 
                    ? 'ring-2 ring-white scale-102 shadow-lg ' + tier.color
                    : 'bg-slate-800/60 hover:bg-slate-800 border-slate-700/60 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 truncate">
                    <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${tier.barColor} text-white shrink-0`}>
                      {tier.level}
                    </span>
                    <span className="text-sm sm:text-base font-bold truncate">{tier.title}</span>
                  </div>
                  <span className={`px-2.5 py-1 rounded-lg text-xs sm:text-sm font-black shrink-0 ${tier.barColor} text-white`}>
                    {tier.retention}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Tier Detail Card */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-800/90 border border-slate-700/80 space-y-4">
          <div className="flex items-center justify-between">
            <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${
              selectedTier.type.includes('Active') ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
            }`}>
              {selectedTier.type} Learning
            </span>
            <span className="text-3xl font-black text-emerald-400">
              {selectedTier.retention}
            </span>
          </div>

          <h5 className="font-bold text-base sm:text-lg text-white leading-snug">
            {selectedTier.title}
          </h5>

          <p className="text-sm text-slate-300 leading-relaxed">
            <strong className="text-indigo-300">ตัวอย่างกิจกรรม: </strong>
            {selectedTier.activity}
          </p>

          <div className="p-4 rounded-xl bg-indigo-950/70 border border-indigo-900/70 text-xs sm:text-sm text-indigo-200 leading-relaxed">
            💡 <strong>สรุปสาระสำคัญ:</strong> ยิ่งระดับการเรียนรู้ขยับลงสู่ฐานล่างที่เน้น <em>"การลงมือทำจริง (Direct Experience)"</em> อัตราการคงอยู่ของความรู้ในสมอง (Retention Rate) จะเพิ่มสูงขึ้นถึง 90%
          </div>
        </div>
      </div>
    </div>
  );
}
