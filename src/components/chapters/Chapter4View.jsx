import React, { useState } from 'react';
import { 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  Layers, 
  Users, 
  Brain, 
  Lightbulb, 
  Target,
  ArrowRight,
  Bot,
  FileCheck,
  Table
} from 'lucide-react';
import DaleConeVisualizer from '../widgets/DaleConeVisualizer';
import BloomPyramid from '../widgets/BloomPyramid';

export default function Chapter4View({ onOpenQuiz }) {
  const pedagogies = [
    {
      id: 1,
      name: 'Think-Pair-Share',
      desc: 'ให้ผู้เรียนคิดเดี่ยว (Think) -> จับคู่แลกเปลี่ยนความคิด (Pair) -> นำเสนอแลกเปลี่ยนทั้งห้อง (Share)',
      benefit: 'เปิดโอกาสให้ผู้เรียนที่ขี้อายได้กล้าพูดคุยกับเพื่อน 1 คนก่อนพูดต่อหน้าห้องใหญ่'
    },
    {
      id: 2,
      name: 'Jigsaw Technique (ต่อภาพจิ๊กซอว์)',
      desc: 'แบ่งกลุ่มแม่ (Home Group) แยกย้ายไปศึกษาประเด็นเฉพาะในกลุ่มผู้เชี่ยวชาญ (Expert Group) แล้วกลับมาสอนเพื่อนในกลุ่มเดิม',
      benefit: 'ทุกคนมีหน้าที่รับผิดชอบและฝึกทักษะการเป็นทั้งผู้เรียนและผู้ถ่ายทอดความรู้'
    },
    {
      id: 3,
      name: 'Flipped Classroom (ห้องเรียนกลับด้าน)',
      desc: 'ผู้เรียนศึกษาเนื้อหาทฤษฎี/วิดีโอล่วงหน้าจากที่บ้าน แล้วใช้เวลาในห้องเรียนเพื่อทำกิจกรรม อภิปราย และแก้โจทย์ปัญหาซับซ้อน',
      benefit: 'เปลี่ยนเวลาในห้องเรียนจากการฟังบรรยายมาเป็นการลงมือปฏิบัติร่วมกับครู'
    },
    {
      id: 4,
      name: 'Peer Instruction (การสอนโดยเพื่อนร่วมชั้น)',
      desc: 'ครูตั้งโจทย์คิดวิเคราะห์ (Concept Test) ให้นักเรียนโหวตคำตอบเดี่ยว จากนั้นให้อภิปรายเกลี้ยกล่อมเพื่อนข้างๆ แล้วโหวตคำตอบรอบสอง',
      benefit: 'ภาษาที่เพื่อนอธิบายให้เพื่อนฟังมักเข้าใจง่ายและตรงจุดความสับสนของผู้เรียน'
    },
    {
      id: 5,
      name: 'Problem-Based Learning (PBL - เรียนรู้โดยใช้ปัญหาเป็นฐาน)',
      desc: 'เริ่มต้นด้วยปัญหาในชีวิตจริงที่ยังไม่มีคำตอบตายตัว ให้ผู้เรียนร่วมกันสืบค้นและสังเคราะห์แนวทางแก้ไข',
      benefit: 'ส่งเสริมการคิดระดับสูงและการเชื่อมโยงความรู้ข้ามศาสตร์'
    },
    {
      id: 6,
      name: 'Case-Based Learning (กรณีศึกษา)',
      desc: 'วิเคราะห์สถานการณ์หรือเหตุการณ์จริงในประวัติศาสตร์หรือธุรกิจ เพื่อถอดบทเรียนและการตัดสินใจ',
      benefit: 'ฝึกทักษะการให้เหตุผลเชิงวิพากษ์ในสถานการณ์ที่มีความคลุมเครือ'
    },
    {
      id: 7,
      name: 'Role Play & Simulation (จำลองสถานการณ์และบทบาทสมมติ)',
      desc: 'สวมบทบาทในสถานการณ์จำลอง เช่น การประชุมสภา, การผ่าตัดเสมือนจริง, หรือการเจรจาธุรกิจ',
      benefit: 'สร้างความเข้าอกเข้าใจ (Empathy) และความทรงจำผ่านประสบการณ์ตรง'
    },
    {
      id: 8,
      name: 'Gallery Walk',
      desc: 'แต่ละกลุ่มติดผลงานไว้รอบห้อง แล้วเดินชมผลงานกลุ่มอื่นเหมือนชมนิทรรศการศิลปะ พร้อมเขียน Post-it ข้อเสนอแนะ',
      benefit: 'ฝึกการให้ Feedback เชิงสร้างสรรค์และการเรียนรู้จากผลงานของเพื่อน'
    },
    {
      id: 9,
      name: 'Fishbowl Discussion (การอภิปรายแบบอ่างปลา)',
      desc: 'กลุ่มเล็กนั่งตรงกลางวงเพื่อถกประเด็นสำคัญ ในขณะที่กลุ่มใหญ่นั่งล้อมรอบเพื่อสังเกตการณ์และสามารถสลับที่เข้ามาพูดคุยได้',
      benefit: 'ควบคุมการอภิปรายในชั้นเรียนขนาดใหญ่ให้ลึกซึ้งและเป็นระเบียบ'
    },
    {
      id: 10,
      name: 'Gamification (การจัดการเรียนรู้แบบเกม)',
      desc: 'นำกลไกเกม เช่น แต้มสะสม เหรียญรางวัล ตารางผู้นำ (Leaderboard) และภารกิจท้าทายมาใช้ในบทเรียน',
      benefit: 'กระตุ้นความกระตือรือร้นและความสนุกสนานในการมีส่วนร่วม'
    }
  ];

  const comparisonRows = [
    {
      topic: 'บทบาทผู้สอน',
      active: 'ผู้อำนวยความสะดวก (Facilitator) / โค้ช (Coach) ออกแบบกิจกรรม ตั้งคำถามกระตุ้นคิด',
      teacher: 'ผู้บรรยาย (Lecturer) / ผู้ถ่ายทอดความรู้ ป้อนเนื้อหา ควบคุมกระบวนการทั้งหมด'
    },
    {
      topic: 'บทบาทผู้เรียน',
      active: 'ผู้สร้างความรู้เชิงรุก (Active Learner) ค้นคว้า ทดลอง วางแผน และแลกเปลี่ยนความคิด',
      teacher: 'ผู้รับข้อมูลเชิงรับ (Passive Learner) นั่งฟัง จดบันทึก และท่องจำตามครู'
    },
    {
      topic: 'กระบวนการเรียนรู้',
      active: 'สื่อสารหลายทิศทาง (Multi-way & Interactive) อภิปรายกลุ่ม ทำงานเป็นทีม',
      teacher: 'สื่อสารทิศทางเดียว (One-way Communication) บรรยายตามลำดับสไลด์'
    },
    {
      topic: 'จุดเน้น (Focus)',
      active: 'พัฒนาทักษะ (Skill-focused) และกระบวนการคิดวิเคราะห์แก้ปัญหา (Learning by Doing)',
      teacher: 'สะสมเนื้อหา (Content-focused) เน้นท่องจำสูตรและทฤษฎีเพื่อเตรียมสอบ'
    },
    {
      topic: 'ผลลัพธ์ที่คาดหวัง',
      active: 'ความเข้าใจระดับลึก และสามารถประยุกต์ใช้ความรู้แก้ปัญหาในชีวิตจริงได้',
      teacher: 'การทำคะแนนสอบวิชาการผ่านตามเกณฑ์ของแบบเรียน'
    },
    {
      topic: 'ขนาดห้องที่เหมาะสม',
      active: 'กลุ่มขนาดเล็กถึงปานกลาง เพื่อการดูแลชี้แนะและการสะท้อนคิดที่ทั่วถึง',
      teacher: 'ใช้ได้ดีในห้องบรรยายขนาดใหญ่ที่มีจำนวนผู้ฟังมากและเน้นความเร็ว'
    }
  ];

  return (
    <div className="space-y-12 animate-fadeIn">
      {/* Chapter Hero Banner */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-purple-900 via-indigo-950 to-slate-900 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/15 backdrop-blur-md text-purple-200 border border-white/20">
              บทที่ 4
            </span>
            <span className="flex items-center gap-1.5 text-sm text-purple-200 font-medium">
              <Clock className="w-4 h-4" /> อ่านประมาณ 14 นาที
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
            การจัดการเรียนรู้เชิงรุก (Active Learning) และโมเดลการสอน
          </h1>
          <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed pt-1 font-normal">
            ทฤษฎีกรวยประสบการณ์ Edgar Dale, Bloom’s Taxonomy ฉบับปรับปรุงใหม่, 10 โมเดลการจัดกิจกรรม และการใช้ Generative AI สนับสนุนการสอน
          </p>
        </div>
      </div>

      {/* SECTION 1: Definition & Background */}
      <section id="sec-4-1" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            นิยามและเหตุผล
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            1. นิยามและเหตุผลความจำเป็นของ Active Learning ในห้องเรียนยุคใหม่
          </h2>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
          <p className="text-base sm:text-lg text-slate-800 dark:text-slate-200 leading-relaxed">
            <strong>Active Learning</strong> คือ แนวทางการจัดการเรียนรู้ที่มุ่งเน้นให้ <strong>ผู้เรียนเป็นศูนย์กลาง (Learner-Centered)</strong> เกิดสภาวะความตื่นตัวทั้งร่างกายและสติปัญญา <strong>"Active Head, Heart, and Hands"</strong> พัฒนาขึ้นอย่างเป็นทางการโดย <em>Charles C. Bonwell และ James A. Eison (1980s)</em> เพื่อเปลี่ยนผ่านจากการท่องจำสูตรสู่ทักษะแห่งศตวรรษที่ 21 (21st Century Skills)
          </p>

          {/* Senses Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60 space-y-1 text-center">
              <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">80%</span>
              <p className="font-bold text-sm text-slate-900 dark:text-white">การมองเห็น (Visual)</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">ภาพนิ่ง วิดีโอ กราฟิก และแผนผัง</p>
            </div>

            <div className="p-5 rounded-2xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900/60 space-y-1 text-center">
              <span className="text-2xl font-black text-purple-600 dark:text-purple-400">10–15%</span>
              <p className="font-bold text-sm text-slate-900 dark:text-white">การฟัง (Auditory)</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">การบรรยายและฟังเสียงอธิบาย</p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 space-y-1 text-center">
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">5%</span>
              <p className="font-bold text-sm text-slate-900 dark:text-white">การสัมผัส (Tactile / Hands-on)</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">การทดลองจับต้องอุปกรณ์จริง</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 5 Core Characteristics & Comparison Table */}
      <section id="sec-4-2" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            เปรียบเทียบเชิงลึก
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            2. ตารางเปรียบเทียบเชิงลึก: Active Learning vs Teacher-Centered
          </h2>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md">
          <table className="w-full text-left border-collapse bg-white dark:bg-slate-900 text-sm sm:text-base">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-xs sm:text-sm uppercase font-bold text-slate-700 dark:text-slate-300">
                <th className="p-4 sm:p-5">มิติการเปรียบเทียบ</th>
                <th className="p-4 sm:p-5 text-emerald-600 dark:text-emerald-400">Active Learning (เชิงรุก)</th>
                <th className="p-4 sm:p-5 text-slate-500">Teacher-Centered (ผู้สอนเป็นศูนย์กลาง)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {comparisonRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900 dark:text-white whitespace-nowrap">{row.topic}</td>
                  <td className="p-4 sm:p-5 text-slate-700 dark:text-slate-300 leading-relaxed font-medium">{row.active}</td>
                  <td className="p-4 sm:p-5 text-slate-500 dark:text-slate-400 leading-relaxed">{row.teacher}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 3: Edgar Dale Cone Visualizer */}
      <section id="sec-4-3" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            ทฤษฎีการจดจำ
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            3. กรวยประสบการณ์ของ Edgar Dale (Cone of Experience)
          </h2>
        </div>

        {/* Interactive Dale Cone */}
        <DaleConeVisualizer />
      </section>

      {/* SECTION 4: Bloom's Taxonomy Visualizer */}
      <section id="sec-4-4" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            ระดับการคิด
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            4. Bloom’s Taxonomy ฉบับปรับปรุงใหม่ 6 ระดับ (Revised Bloom 2001)
          </h2>
        </div>

        {/* Interactive Bloom Pyramid */}
        <BloomPyramid />
      </section>

      {/* SECTION 5: 10 Active Learning Pedagogies */}
      <section id="sec-4-5" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            โมเดลการสอนในชั้นเรียน
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            5. 10 รูปแบบการจัดกิจกรรม Active Learning ยอดนิยม
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {pedagogies.map((ped) => (
            <div key={ped.id} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-purple-600 text-white text-sm font-bold flex items-center justify-center shrink-0">
                  {ped.id}
                </span>
                <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                  {ped.name}
                </h3>
              </div>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed pl-11">
                {ped.desc}
              </p>
              <div className="ml-11 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 text-xs sm:text-sm text-purple-800 dark:text-purple-200 font-medium">
                🎯 <strong>ประโยชน์เชิงประจักษ์:</strong> {ped.benefit}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: Role of Teacher & Generative AI in Teaching */}
      <section id="sec-4-6" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            ครูยุคใหม่ & ปัญญาประดิษฐ์
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            6. บทบาทของครูยุคใหม่และการใช้ Generative AI สนับสนุนการสอน
          </h2>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white border border-indigo-800/60 shadow-xl space-y-5">
          <div className="flex items-center gap-3">
            <Bot className="w-7 h-7 text-indigo-400" />
            <h3 className="font-bold text-xl text-white">
              เทคนิคการใช้ Generative AI ช่วยเตรียมการสอนเชิงรุก (AI Prompt Engineering for Teachers)
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
              <span className="font-bold text-amber-300 block">1. สร้างสถานการณ์จำลอง (Scenarios)</span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                สั่ง AI ออกแบบโจทย์ปัญหาเปิดกว้างสำหรับกิจกรรม Problem-Based Learning พร้อมเกณฑ์เฉลยหลายแง่มุม
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
              <span className="font-bold text-emerald-300 block">2. สร้างเกณฑ์รูบริค (Rubrics)</span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                ให้ AI ช่วยยกร่างตารางเกณฑ์ประเมินทักษะการนำเสนอ การทำงานทีม และความคิดสร้างสรรค์อย่างเป็นรูปธรรม
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
              <span className="font-bold text-sky-300 block">3. สร้างคำถาม Concept Test</span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                สร้างชุดคำถามดักข้อผิดพลาดที่พบบ่อย (Common Misconceptions) เพื่อใช้ใน Peer Instruction ทันที
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
