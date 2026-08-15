import React from 'react';
import { 
  Presentation, 
  Clock, 
  Eye, 
  Palette, 
  Layout, 
  Monitor, 
  Tv, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  Layers,
  Sliders,
  Volume2,
  Sun
} from 'lucide-react';
import ContrastChecker from '../widgets/ContrastChecker';

export default function Chapter3View({ onOpenQuiz }) {
  const mediaTypes = [
    {
      title: '1. สไลด์พรีเซนเทชัน (Slide Presentation)',
      en: 'Page-based & Linear Sequence',
      tools: 'PowerPoint, Google Slides, Keynote, Canva, Prezi',
      desc: 'จัดวางเนื้อหาลงบนหน้าสไลด์เรียงตามลำดับ สามารถแทรกสื่อออนไลน์ YouTube, แผนที่ Google Maps และทำงานร่วมกันแบบเรียลไทม์',
      innov: 'นวัตกรรมแบบ Map-based (Prezi): วางเนื้อหาบน Canvas ใหญ่ภาพเดียว ซูมเข้า (Zoom-in) ซูมออก (Zoom-out) เพื่อแสดงภาพรวมและเจาะลึกโดยไม่ต้องเรียงลำดับหน้า'
    },
    {
      title: '2. วิดีโอมัลติมีเดีย (Multimedia Video)',
      en: 'Dynamic & Speed Manipulation',
      tools: 'Premiere Pro, Capcut, Camtasia, Edpuzzle, H5P',
      desc: 'ผสมผสานภาพเคลื่อนไหว เสียงบรรยาย เพลง และข้อความวิ่ง ปรับความเร็วแบบ Slow Motion หรือ Time-lapse เพื่อจำลองเหตุการณ์จริง',
      innov: 'แทรกคำถามโต้ตอบคั่นระหว่างดูวิดีโอผ่าน Edpuzzle / H5P เพื่อกระตุ้นให้ผู้เรียนคิดวิเคราะห์ก่อนจะดูเนื้อหาต่อไป'
    },
    {
      title: '3. กระดานอิเล็กทรอนิกส์ (Interactive Whiteboard / SMART Board)',
      en: 'Touch-Sensitive & OPS Module',
      tools: 'SMART Board, Interactive TV, Miro, Figma, Whiteboard',
      desc: 'หน้าจอสัมผัสขนาดใหญ่ที่มีโมดูลคอมพิวเตอร์ฝังตัว (OPS - Open Pluggable Specification) รองรับการเขียนและซอฟต์แวร์กระดาน',
      innov: 'มีระบบแปลงลายมือเป็นตัวพิมพ์ (Handwriting Recognition), แชร์หน้าจอผู้เรียนขึ้นพร้อมกันหลายคน และบันทึกขึ้น Cloud ทันที'
    },
    {
      title: '4. แอปพลิเคชันสร้างอินโฟกราฟิก (Infographic Tools)',
      en: 'Visualized Data & Rapid Comprehension',
      tools: 'Canva, Piktochart, Adobe Illustrator',
      desc: 'ย่อยข้อมูลทางสถิติ แผนภูมิ ตัวเลข และข้อมูลเปรียบเทียบที่ซับซ้อนให้จบใน 1 หน้ามอง ช่วยเพิ่มการจดจำระยะยาว (Long-term Retention)',
      innov: 'ใช้คู่สีและไอคอนนำสายตา ช่วยให้สรุปประเด็นท้ายบทเรียนได้อย่างมีประสิทธิภาพ'
    }
  ];

  const groupSizes = [
    {
      size: 'กลุ่มขนาดเล็ก (Small)',
      people: 'ไม่เกิน 10–15 คน',
      screen: '32 นิ้ว',
      font: '1 นิ้ว',
      tech: 'โน้ตบุ๊ก, แท็บเล็ต, สมาร์ทบอร์ดขนาดเล็ก',
      interaction: 'เขียนจอสัมผัส ทำกิจกรรมร่วมกันเป็นวงกลมอย่างใกล้ชิด'
    },
    {
      size: 'กลุ่มขนาดกลาง (Medium)',
      people: '20–50 คน',
      screen: '75 นิ้ว',
      font: '2 นิ้ว',
      tech: 'โปรเจกเตอร์ HD, ทีวีขนาดใหญ่สตรีมไร้สาย',
      interaction: 'แชทกลุ่มย่อย สื่อแบบวิดีโอและอินโฟกราฟิก'
    },
    {
      size: 'กลุ่มขนาดใหญ่ (Large)',
      people: 'มากกว่า 50 คนขึ้นไป',
      screen: '150 นิ้วขึ้นไป',
      font: '4 นิ้ว',
      tech: 'LED Wall ขนาดใหญ่, โปรเจกเตอร์ 4K + จอ ALR',
      interaction: 'สื่อสารทางเดียวเป็นหลัก หากต้องการมีส่วนร่วมต้องใช้โพลล์สด/ควิซออนไลน์'
    }
  ];

  return (
    <div className="space-y-12 animate-fadeIn">
      {/* Chapter Hero Banner */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-amber-900 via-orange-950 to-slate-900 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/15 backdrop-blur-md text-amber-200 border border-white/20">
              บทที่ 3
            </span>
            <span className="flex items-center gap-1.5 text-sm text-amber-200 font-medium">
              <Clock className="w-4 h-4" /> อ่านประมาณ 15 นาที
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
            เครื่องมือนำเสนอที่มีประสิทธิภาพและการออกแบบตามมาตรฐานสากล
          </h1>
          <p className="text-base sm:text-lg text-amber-100/90 leading-relaxed pt-1 font-normal">
            ก้าวข้ามข้อจำกัดการสอนเดิม สเปกฮาร์ดแวร์แสดงผล โปรเจกเตอร์ vs Smart TV นวัตกรรมจอ ALR Screen ทฤษฎีสี กฎสามส่วน และมาตรฐาน WCAG 2.1
          </p>
        </div>
      </div>

      {/* SECTION 1: Overcoming Traditional Lecturing */}
      <section id="sec-3-1" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            บทบาทและผลกระทบ
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            1. การก้าวผ่านข้อจำกัดของการสอนแบบดั้งเดิม (Visual Learning Boost)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              ข้อจำกัดของการสอนแบบดั้งเดิม (Verbal & Blackboard)
            </h3>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              การบรรยายด้วยคำพูดเพียงอย่างเดียวทำให้ยากต่อการอธิบายแนวคิดที่เป็น <strong>นามธรรม (Abstract Concepts)</strong> เช่น โครงสร้างโมเลกุล การแบ่งเซลล์ หรือ Data Structures/Algorithms ครูเสียเวลาเขียนกระดานและหันหลังให้นักเรียน ทำให้ผู้เรียนเบื่อหน่ายและลืมเนื้อหาได้ง่ายเนื่องจากไม่มีภาพจำ
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-500" />
              บทบาทและผลบวกของเครื่องมือนำเสนอสมัยใหม่
            </h3>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              กระตุ้น <strong>Visual Learning</strong> ช่วยย่อยข้อมูลยากให้เข้าใจง่าย ส่งเสริมการจดจำระยะยาว (Long-term Retention) ช่วยครูบริหารเวลาได้กระชับ และเปิดโอกาสให้ผู้เรียนกลับมาศึกษาซ้ำได้ทุกที่ตามจังหวะตนเอง (Self-paced Learning)
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: 4 Media Types */}
      <section id="sec-3-2" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            จำแนกตามโครงสร้าง
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            2. ชนิดของสื่อนำเสนอด้วยเทคโนโลยีสารสนเทศ (4 ชนิดหลัก)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {mediaTypes.map((media, idx) => (
            <div key={idx} className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3.5">
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                {media.en}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {media.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {media.desc}
              </p>
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
                ✨ <strong>นวัตกรรมเด่น:</strong> {media.innov}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Classroom Group Sizes & 1.5x Rule */}
      <section id="sec-3-3" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            เกณฑ์สเปกกายภาพ
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            3. สื่อนำเสนอกับขนาดของกลุ่มผู้เรียน และกฎ 1.5 เท่า (1.5x Rule)
          </h2>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            การเลือกขนาดหน้าจออ้างอิงตาม <strong>กฎ 1.5 เท่า (1.5x Rule)</strong> กล่าวคือ ความกว้างแนวทแยงของจอต้องเหมาะสมกับระยะทางจากหน้าจอถึงแถวนั่งเรียนแถวสุดท้าย เพื่อให้แถวหลังสุดมองเห็นตัวหนังสือและแผนผังได้อย่างคมชัด
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {groupSizes.map((grp, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
                <span className="font-bold text-base text-brand-600 dark:text-brand-400 block">{grp.size}</span>
                <p className="text-sm text-slate-700 dark:text-slate-300">👥 <strong>จำนวน:</strong> {grp.people}</p>
                <p className="text-sm text-slate-700 dark:text-slate-300">🖥️ <strong>จอขั้นต่ำ:</strong> <strong className="text-amber-600 dark:text-amber-400">{grp.screen}</strong> (อักษรสูง ≥ {grp.font})</p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">🛠️ <strong>อุปกรณ์:</strong> {grp.tech}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">💬 {grp.interaction}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Projector VS TV & Matte Display Specs */}
      <section id="sec-3-4" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            ศึกชิงแชมป์ฮาร์ดแวร์
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            4. ฮาร์ดแวร์แสดงผล: Projector VS Large-Screen TV และวิทยาศาสตร์สีซีด
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-lg sm:text-xl text-slate-900 dark:text-white flex items-center gap-2">
              <Monitor className="w-5 h-5 text-amber-500" /> เครื่องฉายโปรเจกเตอร์ (Projector)
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <li>• <strong>ข้อดี:</strong> ฉายจอใหญ่ได้ 80–300 นิ้ว คุ้มค่าด้านต้นทุนต่อตารางนิ้วสำหรับจอขนาดใหญ่ 100+ นิ้วขึ้นไป</li>
              <li>• <strong>วิทยาศาสตร์ของสีซีด (Science of Wash-out):</strong> เมื่อแสงไฟเพดาน 30% สาดลงบนฉากรับภาพพร้อมแสงน้ำเงิน 100% แสงจะผสมกันกลายเป็นสีน้ำเงินอมเทาซีดๆ</li>
              <li>• <strong>การเสื่อมของหลอดภาพ:</strong> หลอด HID เดิม สว่าง 3000 ANSI Lumens เมื่อใช้ครบ 1,000 ชม. ความสว่างจะตกลงเหลือ ~1,500 Lumens และต้องคอยถอดล้าง <strong>แผ่นกรองฝุ่น (Filter)</strong> ป้องกันความร้อนสะสม</li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-lg sm:text-xl text-slate-900 dark:text-white flex items-center gap-2">
              <Tv className="w-5 h-5 text-amber-500" /> ทีวีแสดงผลขนาดใหญ่ (Smart TV)
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <li>• <strong>ข้อดี:</strong> กำเนิดแสงในตัวเอง คมชัด 4K สู้แสงแดดและไฟห้องสว่างได้ดีเยี่ยม อายุการใช้งานยาวนานเป็นหมื่นชั่วโมง</li>
              <li>• <strong>ข้อจำกัด:</strong> จอผิวมัน (Glossy) เกิดแสงสะท้อนส่องตานักเรียน, ไม่มีฟังก์ชันค้างภาพนิ่ง (Freeze screen) เหมือนโปรเจกเตอร์การศึกษา</li>
              <li>• <strong>สเปกจอผิวด้านที่ถูกต้อง:</strong> ค่าความขุ่นมัว (Haze Value) <strong>≥ 15%</strong> ป้องกันแสงสะท้อน และค่าการส่งผ่านแสง (Light Transmittance) <strong>92%–98%</strong> ให้ภาพสว่างสดใส</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 5: ALR Screen Sawtooth Structure */}
      <section id="sec-3-5" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            นวัตกรรมจอฉาย
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            5. ฉากรับภาพชนิดพิเศษ Ambient Light Rejecting (ALR Screen)
          </h2>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl border border-indigo-800/60 space-y-4">
          <h3 className="font-bold text-xl text-amber-300">
            หลักการทำงานเชิงฟิสิกส์: โครงสร้างฟันเลื่อยแนวขวาง (Sawtooth Structure)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
            <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
              <span className="font-bold text-red-300 block">1. ผิวชั้นบนดูดซับและสะท้อนแสงรอบข้างออก (Rejection Layer)</span>
              <p className="text-slate-300 leading-relaxed">ผิวหยักด้านบนเคลือบสารดูดซับแสง สกัดและสะท้อนแสงไฟเพดานหรือแสงอาทิตย์จากมุมสูงออกไปในทิศทางอื่น ไม่ให้สะท้อนเข้าตานักเรียน</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
              <span className="font-bold text-emerald-300 block">2. ผิวชั้นล่างสะท้อนแสงจากโปรเจกเตอร์ (Projection Layer)</span>
              <p className="text-slate-300 leading-relaxed">ผิวหยักด้านล่างสะท้อนแสงจากเครื่องฉายระยะใกล้ (UST Projector) มุมล่างตรงเข้าสู่สายตานักเรียนโดยตรง เพิ่มคอนทราสต์ <strong>สูงขึ้นถึง 85 เท่า (85x Improvement)</strong></p>
            </div>
          </div>
          <p className="text-xs text-slate-400">
            *ข้อจำกัดของจอ ALR: มุมมองรับชมแคบลง (~170 องศา หรือ 85 องศาซ้าย-ขวา) และราคาสูงกว่าจอขาวปกติ
          </p>
        </div>
      </section>

      {/* SECTION 6: Slide Design Principles & WCAG 2.1 */}
      <section id="sec-3-6" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            ศาสตร์แห่งดีไซน์และการเข้าถึง
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            6. โครงสี, กฎสามส่วน, Typography และมาตรฐานสากล (WCAG 2.1)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
            <span className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Palette className="w-5 h-5 text-amber-500" /> วงล้อสี & ทฤษฎี 60-30-10
            </span>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong>สีตรงข้าม (Complementary):</strong> น้ำเงิน-ส้ม สร้างจุดเน้นเด่นชัด<br/>
              <strong>สีใกล้เคียง (Analogous):</strong> เขียว-ฟ้า-น้ำเงิน ให้ความกลมกลืน<br/>
              <strong>สูตร 60-30-10:</strong> 60% พื้นหลัง, 30% โครงสร้าง, 10% สีสดเน้นปุ่ม/จุดสำคัญ
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
            <span className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Layout className="w-5 h-5 text-amber-500" /> กฎสามส่วน (Rule of Thirds)
            </span>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              แบ่งหน้าจอออกเป็นตาราง 9 ช่อง โดยวางจุดสำคัญของรูปภาพหรือข้อความหลักไว้ที่ <strong>"จุดตัด 4 จุด"</strong> เพื่อสร้างสมดุลที่มีชีวิตชีวาแทนการวางไว้ตรงกลางเสมอไป
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
            <span className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Eye className="w-5 h-5 text-amber-500" /> Typography & Font Size
            </span>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong>หัวข้อ (Heading):</strong> 36–44 pt ตัวหนา<br/>
              <strong>เนื้อหา (Body):</strong> 24–32 pt อ่านง่าย<br/>
              ใช้ฟอนต์ไม่มีหัว (Sans-serif) เช่น Prompt / Sarabun ช่วยให้อ่านสบายตาในระยะไกล
            </p>
          </div>
        </div>

        {/* Interactive Contrast Checker Widget */}
        <ContrastChecker />
      </section>
    </div>
  );
}
