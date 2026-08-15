import React, { useState } from 'react';
import { 
  Laptop, 
  Clock, 
  CheckCircle2, 
  Layers, 
  Sparkles, 
  ShieldCheck, 
  Share2, 
  Users, 
  FileText,
  Filter,
  Brain,
  Video,
  Eye,
  Palette,
  Box
} from 'lucide-react';

export default function Chapter2View({ onOpenQuiz }) {
  const [selectedLms, setSelectedLms] = useState('google');

  const lmsList = [
    {
      id: 'google',
      name: 'Google Classroom',
      tagline: 'เรียบง่าย ยอดนิยม เหมาะกับโรงเรียนทั่วไป',
      account: 'บัญชี Google / Workspace for Education',
      interface: 'เรียบง่าย สะอาดตา ใช้งานง่ายมากทั้งครูและนักเรียน',
      content: 'อัปโหลดไฟล์ แชร์ลิงก์ เชื่อมโยงกับ Google Drive อัตโนมัติ',
      assignment: 'สร้างการบ้าน กำหนดวันส่ง และสั่ง "Make a copy for each student" แยกรายคน',
      comm: 'ระบบประกาศ (Stream), แชทความคิดเห็น และคำถาม Formative',
      tracking: 'ติดตามสถานะการส่งงาน มอบหมายงาน และให้คะแนนพร้อม Feedback',
      devices: 'รองรับทุกอุปกรณ์ (Web, Android, iOS)',
      pricing: 'ฟรี (มีฟังก์ชันเสริมสำหรับ Education Plus)',
      pros: 'ใช้งานง่าย ไม่ต้องติดตั้งโปรแกรม เชื่อม Google Docs/Sheets/Slides สมบูรณ์แบบ'
    },
    {
      id: 'canvas',
      name: 'Canvas LMS',
      tagline: 'ระบบจัดการโมดูลขั้นสูง เหมาะกับมหาวิทยาลัย',
      account: 'รองรับ SSO, LDAP, Email หลากหลาย',
      interface: 'มีเมนูและฟังก์ชันซับซ้อนสำหรับการบริหารหลักสูตรระดับสูง',
      content: 'ระบบจัดการโมดูลที่ครอบคลุม ลำดับการปลดล็อกบทเรียน (Prerequisites)',
      assignment: 'รูบริกการให้คะแนนแบบละเอียด, การประเมินแบบ Peer Review',
      comm: 'กระดานสนทนา (Discussion Boards), Inbox ภายใน และระบบแจ้งเตือน',
      tracking: 'ระบบ Analytics วิเคราะห์ข้อมูลพฤติกรรมและความก้าวหน้าเชิงลึก',
      devices: 'รองรับทุกอุปกรณ์ (Web, iOS, Android)',
      pricing: 'มีเวอร์ชันฟรีและแพ็กเกจระดับองค์กร',
      pros: 'ยืดหยุ่นสูงมาก รองรับการเชื่อมต่อ LTI ภายนอกอย่าง Turnitin'
    },
    {
      id: 'teams',
      name: 'Microsoft Teams Classroom',
      tagline: 'ศูนย์รวมการสื่อสารและการทำงานร่วมกันด้วย M365',
      account: 'บัญชี Microsoft / Office 365 Education',
      interface: 'สไตล์ระบบสื่อสารทีม แบ่ง Channel ตามรายวิชาหรือกลุ่มงาน',
      content: 'จัดเก็บและแชร์ไฟล์ผ่าน OneDrive และ SharePoint',
      assignment: 'ระบบมอบหมายงานพร้อมรูบริกและ OneNote Class Notebook',
      comm: 'วิดีโอคอลสด ประชุมกลุ่มย่อย (Breakout Rooms) และแชทครบวงจร',
      tracking: 'Insights วิเคราะห์การมีส่วนร่วมและระบบเช็คชื่ออัตโนมัติ',
      devices: 'รองรับทุกอุปกรณ์ (Web, Windows, Mac, iOS, Android)',
      pricing: 'รวมอยู่ในสิทธิ์การใช้งาน Microsoft 365',
      pros: 'ทำงานร่วมกับ Word, Excel, PowerPoint และ OneNote ได้ไร้รอยต่อ'
    },
    {
      id: 'edmodo',
      name: 'Edmodo',
      tagline: 'เครือข่ายสังคมการเรียนรู้ เป็นมิตรกับเด็กเล็ก',
      account: 'สร้างบัญชีผู้ใช้ หรือเชื่อมต่อด้วย Google / Office 365',
      interface: 'หน้าตาคล้าย Social Media ใช้งานง่ายและดึงดูดเด็ก',
      content: 'อัปโหลดไฟล์ สื่อการสอน และลิงก์เบื้องต้น',
      assignment: 'มอบหมายงานและแบบทดสอบสั้นๆ พื้นฐาน',
      comm: 'ฟีดข่าวสาร แชท และการส่งข้อความถึงผู้ปกครอง',
      tracking: 'สมุดบันทึกคะแนน (Gradebook) พื้นฐาน',
      devices: 'รองรับทุกอุปกรณ์',
      pricing: 'ฟรี (มีระบบโฆษณา)',
      pros: 'บรรยากาศเป็นกันเอง เหมาะกับการสื่อสารกับผู้ปกครองและเด็กเล็ก'
    },
    {
      id: 'apple',
      name: 'Apple Classroom',
      tagline: 'ผู้ช่วยควบคุมและจัดการห้องเรียน iPad/Mac กายภาพ',
      account: 'ใช้ Apple ID สำหรับการศึกษา',
      interface: 'แอปพลิเคชันสำหรับครูเพื่อมองเห็นและควบคุมอุปกรณ์ในห้อง',
      content: 'แชร์เอกสารและเปิดหน้าเว็บ/แอปพลิเคชันพร้อมกันผ่าน AirDrop',
      assignment: 'ต้องใช้ร่วมกับ Schoolwork หรือแอปเสริมอื่น',
      comm: 'สื่อสารในห้องเรียนจริง',
      tracking: 'แสดงหน้าจอนักเรียนแบบเรียลไทม์ (Screen View) และล็อกหน้าจอ',
      devices: 'เฉพาะระบบปฏิบัติการ iPadOS / macOS (ระบบปิด)',
      pricing: 'ฟรี (แต่ต้องใช้อุปกรณ์ของ Apple ทั้งหมด)',
      pros: 'ฟีเจอร์เด่นเฉพาะตัว: รีโมตดูหน้าจอเด็กและล็อกแอปพลิเคชันขณะสอนได้ทันที'
    }
  ];

  const creationToolCategories = [
    {
      id: 1,
      title: '1. เครื่องมือสร้างสื่อข้อความ (Text Creation Tools)',
      icon: FileText,
      tools: 'Microsoft Word, Google Docs, LaTeX, Canva Doc, Padlet, Mind Map, WordPress, Joomla',
      desc: 'ใช้สร้างเอกสาร แผนการสอน ใบงาน และพื้นที่ระดมสมองแบบข้อความ รองรับการเขียนและแก้ไขร่วมกันแบบเรียลไทม์เพื่อส่งเสริมการทำงานกลุ่ม'
    },
    {
      id: 2,
      title: '2. เครื่องมือสร้างสื่อนำเสนอ (Presentation Tools)',
      icon: Palette,
      tools: 'PowerPoint, Google Slides, Keynote, Canva, Prezi, Classpoint, Nearpod',
      desc: 'นำเสนอข้อมูลสไตล์สไลด์และภาพ โดยมีนวัตกรรมเด่นอย่าง Prezi (Map-based Canvas ซูมเจาะเนื้อหายืดหยุ่นสูง) และเครื่องมือสร้างโพลล์สดระหว่างสตรีมมิ่ง'
    },
    {
      id: 3,
      title: '3. เครื่องมือสร้างสื่อมัลติมีเดีย (Multimedia Creation Tools)',
      icon: Video,
      tools: 'Canva, Camtasia, oCam, Snagit, Powtoon, Premiere Pro, Capcut, Audacity, Adobe Audition',
      desc: 'ผสมผสานภาพ เสียง วิดีโอสอน และแอนิเมชัน เพื่อกระตุ้นประสาทสัมผัสทั้งสายตาและการได้ยิน (Visual & Auditory Learner) และแปลงแนวคิดนามธรรมให้เห็นภาพ'
    },
    {
      id: 4,
      title: '4. เครื่องมือสร้างสื่ออินเทอร์แอคทีฟ (Interactive Media Tools)',
      icon: Sparkles,
      tools: 'H5P, Kahoot!, Quizizz, Nearpod, Classpoint, Articulate Storyline',
      desc: 'เปิดโอกาสให้ผู้เรียนโต้ตอบ คลิก ลาก และตรวจสอบความถูกต้องทันที พร้อมระบบ Gamification และรายงานคะแนนเพื่อการวิเคราะห์ผลทันที'
    },
    {
      id: 5,
      title: '5. เครื่องมือพัฒนาเทคโนโลยีเสมือนจริง AR/VR (Augmented & Virtual Reality)',
      icon: Box,
      tools: 'CoSpaces Edu (ลากบล็อกคำสั่งง่าย), ZapWorks (สร้าง AR), Unity, Unreal Engine',
      desc: 'สร้างประสบการณ์เสมือนจริง AR (ผสานภาพ 3D เข้าโลกจริง) และ VR (จำลองโลกเสมือนแบบเต็มพิกัด) ลดอันตรายในการทดลองและช่วยเสริมมิติสัมพันธ์ (3D Spatial Awareness)'
    }
  ];

  return (
    <div className="space-y-12 animate-fadeIn">
      {/* Chapter Hero Banner */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/15 backdrop-blur-md text-emerald-200 border border-white/20">
              บทที่ 2
            </span>
            <span className="flex items-center gap-1.5 text-sm text-emerald-200 font-medium">
              <Clock className="w-4 h-4" /> อ่านประมาณ 10 นาที
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
            การประยุกต์ใช้เทคโนโลยีและเครื่องมือดิจิทัลสำหรับครูและนักเรียน
          </h1>
          <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed pt-1">
            วิเคราะห์เปรียบเทียบระบบ Classroom LMS ยอดนิยม 5 แพลตฟอร์ม เจาะลึกความสามารถ Google Classroom และคลังเครื่องมือสร้างสื่อ 5 ประเภท
          </p>
        </div>
      </div>

      {/* SECTION 1: Goals & 2 Categories */}
      <section id="sec-2-1" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            วัตถุประสงค์และการประยุกต์
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            1. ความสำคัญและเป้าหมายการประยุกต์ใช้เทคโนโลยี
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <span className="font-bold text-base text-slate-900 dark:text-white block">1. การเรียนรู้แบบกระจาย</span>
            <span className="text-xs text-slate-500 font-mono block">Distributed Learning</span>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">เข้าถึงแหล่งความรู้ สื่อ และกิจกรรมได้ทุกที่ทุกเวลา ไร้ขีดจำกัดเรื่องระยะทาง</p>
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <span className="font-bold text-base text-slate-900 dark:text-white block">2. ปฏิสัมพันธ์เชิงรุก</span>
            <span className="text-xs text-slate-500 font-mono block">Interactive Learning</span>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">เปลี่ยนห้องบรรยายให้มีชีวิตชีวา กระตุ้นให้ผู้เรียนมีบทบาทเชิงรุกในการร่วมกิจกรรม</p>
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <span className="font-bold text-base text-slate-900 dark:text-white block">3. พัฒนาทักษะดิจิทัล</span>
            <span className="text-xs text-slate-500 font-mono block">Digital Literacy</span>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">พัฒนาความฉลาดทางดิจิทัลควบคู่ไปกับการเรียนรู้เนื้อหาทางวิชาการ</p>
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <span className="font-bold text-base text-slate-900 dark:text-white block">4. การวัดประเมินผลแม่นยำ</span>
            <span className="text-xs text-slate-500 font-mono block">Efficient Evaluation</span>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">ช่วยให้ผู้สอนประเมินผลได้บ่อย แม่นยำ และรวดเร็วแบบเรียลไทม์</p>
          </div>
        </div>
      </section>

      {/* SECTION 2: 2 Core Tool Categories */}
      <section id="sec-2-2" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            การจัดกลุ่มเครื่องมือ
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            2. การจัดกลุ่มเครื่องมือทางการศึกษา (2 กลุ่มหลัก)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-black text-lg">
              1
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              เครื่องมือในการจัดการเรียนรู้ (Learning Management Tools)
            </h3>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              เน้นการสร้างระบบนิเวศ จัดระเบียบชั้นเรียน มอบหมายงาน ตรวจสอบการส่งงาน ให้คะแนน และสื่อสารแบบรวมศูนย์ เช่น Google Classroom, Canvas, MS Teams, Moodle
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center font-black text-lg">
              2
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              เครื่องมือสร้างสื่อและเสริมปฏิสัมพันธ์ (Content & Interactive Tools)
            </h3>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              สนับสนุนผู้สอนในการสร้างเนื้อหามัลติมีเดีย ดึงดูดสายตา และวัดผลแบบมีส่วนร่วม เช่น Canva, Edpuzzle, H5P, Kahoot!, Quizizz, Padlet, Mentimeter
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: 5 LMS Comparison Matrix */}
      <section id="sec-2-3" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              เปรียบเทียบเชิงลึก
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              3. การวิเคราะห์เปรียบเทียบ 5 ระบบ Classroom LMS
            </h2>
          </div>
          <span className="text-sm text-slate-500 dark:text-slate-400">คลิกเพื่อดูรายละเอียดแต่ละระบบ</span>
        </div>

        {/* LMS Tabs */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2">
          {lmsList.map(lms => (
            <button
              key={lms.id}
              onClick={() => setSelectedLms(lms.id)}
              className={`px-4 py-2.5 rounded-2xl text-sm font-bold whitespace-nowrap transition-all border ${
                selectedLms === lms.id
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/25 ring-2 ring-emerald-500/20'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {lms.name}
            </button>
          ))}
        </div>

        {/* Active LMS Detail Card */}
        {(() => {
          const current = lmsList.find(l => l.id === selectedLms) || lmsList[0];
          return (
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {current.name}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1">{current.tagline}</p>
                </div>
                <span className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 self-start">
                  {current.pricing}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-sm">
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
                  <span className="font-bold text-slate-900 dark:text-white block text-sm">🔑 การตั้งค่าบัญชี</span>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{current.account}</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
                  <span className="font-bold text-slate-900 dark:text-white block text-sm">🖥️ หน้าตาการใช้งาน (UI)</span>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{current.interface}</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
                  <span className="font-bold text-slate-900 dark:text-white block text-sm">📂 การจัดการเนื้อหา</span>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{current.content}</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
                  <span className="font-bold text-slate-900 dark:text-white block text-sm">📝 การมอบหมายงาน</span>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{current.assignment}</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
                  <span className="font-bold text-slate-900 dark:text-white block text-sm">💬 การสื่อสารในระบบ</span>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{current.comm}</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
                  <span className="font-bold text-slate-900 dark:text-white block text-sm">📱 การรองรับอุปกรณ์</span>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{current.devices}</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900/70 text-sm sm:text-base text-emerald-950 dark:text-emerald-200 leading-relaxed">
                ⭐ <strong>จุดเด่นสำคัญ:</strong> {current.pros}
              </div>
            </div>
          );
        })()}
      </section>

      {/* SECTION 4: Google Classroom Deep Dive */}
      <section id="sec-2-4" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            ฟังก์ชันการทำงาน
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            4. เจาะลึกความสามารถของ Google Classroom
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-sm">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5 shadow-sm">
            <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              การจัดการสมาชิก & Co-Teacher
            </h4>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              เชิญด้วย Class Code หรือ Google Group, สามารถเพิ่มครูร่วมสอนมากกว่า 1 คนเพื่อช่วยตรวจงาน ให้คะแนน และปรับเปลี่ยนรหัสเพื่อจำกัดสิทธิ์
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5 shadow-sm">
            <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              คำถามตรวจปรับ (Formative)
            </h4>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              สร้างคำถามสั้นหรือปรนัยในห้องเรียน เพื่อเช็กความเข้าใจทันที ผู้เรียนสามารถเห็นคำตอบเพื่อนและแลกเปลี่ยนความเห็นเชิงบวกได้
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5 shadow-sm">
            <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              เกณฑ์ประเมินรูบริค (Rubric)
            </h4>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              สร้างเกณฑ์การประเมินเชิงคุณภาพแบบรูบริค ตัดเกรดถ่วงน้ำหนักตามหมวดหมู่งาน และส่งออกคะแนนไปยัง Google Sheets เพื่อคำนวณเกรดได้ทันที
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5 shadow-sm">
            <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              สำเนาเอกสารอัตโนมัติ (Make a Copy)
            </h4>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              สั่งสร้างไฟล์สำเนาแยกรายบุคคลให้อัตโนมัติ ผู้เรียนแก้ไขไฟล์ของตนเองและกดส่ง (Turn in) ได้อย่างสะดวกโดยไม่ทับซ้อนกับเพื่อน
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5 shadow-sm">
            <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              ตรวจเขียนบน PDF/ภาพ ด้วยแท็บเล็ต
            </h4>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              ผู้สอนสามารถใช้ปากกาบนแท็บเล็ตตรวจ วงกลม หรือเขียนโน้ตแก้ไขลงบนไฟล์ PDF หรือภาพถ่ายที่ผู้เรียนส่งมาได้โดยตรง
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5 shadow-sm">
            <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              นำเข้าโพสต์เก่าย้อนหลัง (Reuse Post)
            </h4>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              ดึงโพสต์ การบ้าน หรือแบบฝึกหัดที่เคยใช้ในห้องเรียนปีก่อนหน้าหรือห้องอื่นมาปรับปรุงและใช้งานใหม่ได้ทันทีในคลิกเดียว
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 6: 5 Tool Creation Categories */}
      <section id="sec-2-6" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            คลังเครื่องมือสร้างสื่อ
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            6. หมวดหมู่เครื่องมือสร้างสรรค์และพัฒนาสื่อการเรียนรู้ (5 ประเภทหลัก)
          </h2>
        </div>

        <div className="space-y-5">
          {creationToolCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.id} className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {cat.desc}
                </p>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-xs sm:text-sm font-medium text-emerald-900 dark:text-emerald-300">
                  🛠️ <strong>ตัวอย่างเครื่องมือสำคัญ:</strong> {cat.tools}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
