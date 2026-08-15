import React, { useState } from 'react';
import { 
  Layers, 
  Clock, 
  Tv, 
  Wifi, 
  Camera, 
  Cpu, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  ArrowRight,
  Monitor,
  Tablet,
  Video,
  Code,
  Share2,
  Brain,
  Gamepad2,
  UserCheck
} from 'lucide-react';

export default function Chapter1View({ onOpenQuiz }) {
  const [activeEra, setActiveEra] = useState(0);

  const eras = [
    {
      id: 1,
      title: 'ยุคการศึกษาแบบดั้งเดิม (Pre-modern Era)',
      focus: 'Teacher-Centered (ครูเป็นศูนย์กลาง)',
      role: 'ครูทำหน้าที่เป็นผู้ถือครองและคัดกรองความรู้หลักแต่เพียงผู้เดียว ถ่ายทอดความรู้มาตรฐานสู่ผู้เรียนอย่างใกล้ชิด',
      learner: 'ผู้เรียนมีบทบาทเชิงรับ (Passive Learning) นั่งฟัง จดบันทึก และท่องจำ ถูกจำกัดในห้องเรียนทางกายภาพเท่านั้น',
      media: 'คำพูด การท่องจำ และตำราหนังสือหลังจากเริ่มมีแท่นพิมพ์แพร่หลาย'
    },
    {
      id: 2,
      title: 'ยุคกลาง: การศึกษามวลชน (Mid-modern, ค.ศ. 1500–1800)',
      focus: 'Mass Education & Print Revolution',
      role: 'รัฐจัดตั้งระบบการศึกษารองรับอุตสาหกรรมยุคต้น มีการจัดแบ่งระดับชั้นและมาตรฐานหลักสูตรเดียวกัน',
      learner: 'ประชาชนทั่วไปเข้าถึงหนังสือ ตำรา สารานุกรม และวารสารวิชาการได้กว้างขวางขึ้น กระตุ้นการรู้หนังสือและการแลกเปลี่ยนเรียนรู้นอกห้องเรียน',
      media: 'การขยายตัวของเทคโนโลยีแท่นพิมพ์ (Gutenberg Printing Press) ที่ลดต้นทุนการผลิตตำราลงอย่างมหาศาล'
    },
    {
      id: 3,
      title: 'ยุคก่อนอินเทอร์เน็ต: สื่อแอนาล็อก (ศตวรรษที่ 20)',
      focus: 'Educational TV & Teaching Machines',
      role: 'ประยุกต์สื่อกระจายเสียงและอุปกรณ์ช่วยสอนเพื่อลดความเหลื่อมล้ำและสนับสนุนการเรียนรู้ตามจังหวะตนเอง (Self-Pacing)',
      learner: 'เรียนรู้ผ่านภาพและเสียง และชุดคำถาม-คำตอบแบบเป็นระบบ (ยุค 1950s-1960s)',
      media: 'โทรทัศน์เพื่อการศึกษา (Educational TV), เครื่องฉายข้ามศีรษะ (Overhead Projector) และแผ่นใส, ไมโครฟิล์ม/ไมโครฟิช, เทปเสียง, แผ่นเสียง, สไลด์, บัตรดัชนีห้องสมุด'
    },
    {
      id: 4,
      title: 'ยุคปัจจุบัน: การศึกษาดิจิทัล & Blended Learning',
      focus: 'Learner-Centered & Cloud Ecosystem',
      role: 'ครูเปลี่ยนบทบาทเป็นโค้ชและผู้อำนวยความสะดวก ผสานห้องเรียนจริงเข้ากับระบบคลาวด์และเทคโนโลยีอัจฉริยะ',
      learner: 'ผู้เรียนเป็นศูนย์กลาง (Learner-Centered) เรียนรู้ได้ทุกที่ ทุกเวลา (Anywhere, Anytime) ผ่าน Blended Learning และ AI ปรับเหมาะ',
      media: 'อุปกรณ์ Smart Devices, LMS (Google Classroom, Canvas, Moodle), คลาวด์, โซเชียลเน็ตเวิร์ก, AI Analytics, VR/Metaverse'
    }
  ];

  const sixDimensions = [
    {
      title: '1. ด้านการสื่อสารและการเข้าถึงข้อมูล',
      en: 'Communication & Accessibility',
      desc: 'ช่วยให้ผู้เรียนค้นคว้าแหล่งวิชาการ งานวิจัย และวิดีโอจากทั่วโลกได้ทันที และเพิ่มประสิทธิภาพในการส่งงาน ตรวจผล และให้คำแนะนำแบบเฉพาะบุคคล (Personalized Feedback) ผ่าน Slack, Zoom, Google Classroom'
    },
    {
      title: '2. ด้านการสร้างสื่อการสอนมัลติมีเดีย',
      en: 'Content Creation & Engagement',
      desc: 'ช่วยครูแปลงความรู้นามธรรมให้เห็นเป็นรูปธรรมด้วยวิดีโอ แอนิเมชัน และเครื่องมือปฏิสัมพันธ์เชิงรุกแบบเรียลไทม์ เช่น Edpuzzle (แทรกคำถามในวิดีโอ), H5P (สไลด์อินเทอร์แอคทีฟ), Kahoot!, Quizizz, Mentimeter, Nearpod, Slido'
    },
    {
      title: '3. ด้านการส่งเสริมการเรียนรู้ตลอดชีวิต',
      en: 'Lifelong Learning Support',
      desc: 'ส่งเสริมการศึกษาด้วยตนเองนอกห้องเรียนตามความสนใจผ่านคอร์สออนไลน์ชั้นนำ (Coursera, Khan Academy, Udemy, YouTube, Duolingo, Codecademy) และใช้ซอฟต์แวร์จัดการเวลา เช่น Notion, Trello'
    },
    {
      title: '4. ด้านการประเมินผลและวิเคราะห์ข้อมูล',
      en: 'Assessment & Learning Analytics',
      desc: 'จัดเก็บข้อมูลพฤติกรรมและความก้าวหน้าผ่าน BI/Tableau เพื่อช่วยครูปรับแผนกิจกรรมทันที และนำระบบตรวจข้อสอบอัตโนมัติ (Gradescope ตรวจปรนัย/ข้อเขียนพร้อมส่ง Feedback, Quizlet การ์ดช่วยจำ) มาลดภาระงานครู'
    },
    {
      title: '5. ด้านการสร้างสภาพแวดล้อมการเรียนรู้เสมือนจริง',
      en: 'Virtual Learning Environments',
      desc: 'นำเทคโนโลยี VR/AR (CoSpaces EDU, Tilt Brush) จำลองกิจกรรมซับซ้อนหรืออันตราย (การผ่าตัด, วงจรไฟฟ้าแรงสูง, ดาราศาสตร์) และใช้เครื่องมือทำงานกลุ่มออนไลน์ เช่น Google Docs, Teams, Figma, Miro, GatherTown, GitHub'
    },
    {
      title: '6. ด้านการพัฒนาทักษะดิจิทัลสำหรับครู',
      en: 'Digital Skills for Educators',
      desc: 'ฝึกฝนทักษะการใช้เครื่องมือผลิตสื่อ (Canva), บริหารจัดการเอกสารและการทำงานร่วมกัน (Google Workspace, Padlet) ซึ่งเป็นทักษะที่ขาดไม่ได้ในการบูรณาการเทคโนโลยีให้สอดรับกับการสอนยุคใหม่'
    }
  ];

  const hardwareList = [
    { name: '1. คอมพิวเตอร์ (Computer / Laptop)', desc: 'เครื่องมือพื้นฐานในการสืบค้นข้อมูล วิเคราะห์ข้อมูล และพัฒนาโครงงานระดับสูง' },
    { name: '2. แท็บเล็ต (Tablet)', desc: 'อุปกรณ์พกพาสำหรับเข้าถึงบทเรียนและสร้างผลงาน สำหรับรุ่นมีปากกาสามารถขีดเขียน ออกแบบ และโต้ตอบออนไลน์ได้สะดวก' },
    { name: '3. Chromebook', desc: 'คอมพิวเตอร์พกพาราคาประหยัด รันด้วยระบบ Google ChromeOS ออกแบบเพื่อการเรียนรู้แบบกลุ่มผ่าน Google Workspace ปลอดภัยและเหมาะกับเด็ก' },
    { name: '4. กระดานอัจฉริยะ (Smartboard / Interactive TV)', desc: 'จอสัมผัสขนาดใหญ่เชื่อมต่ออินเทอร์เน็ต เขียน/ลบ ถอดลายมือเป็นตัวพิมพ์ แทรกสื่อ และบันทึกข้อมูลขึ้นคลาวด์ให้นักเรียนเปิดทบทวนย้อนหลังได้' },
    { name: '5. อุปกรณ์แสดงผล (Projector / Smart TV)', desc: 'ทีวีสู้แสงสะท้อนในห้องสว่างได้ดีกว่า แต่โปรเจกเตอร์ให้ภาพจอใหญ่คุ้มค่ากว่าเมื่อจับคู่กับจอ ALR Screen สู้แสงสะท้อน' },
    { name: '6. Wi-Fi 6 (802.11ax)', desc: 'เทคโนโลยีเครือข่ายความเร็วสูง แบนด์วิธลื่นไหล เสถียร โดย Access Point หนึ่งตัวรองรับอุปกรณ์ในห้องเรียน 30+ คนพร้อมกันโดยไม่สะดุด' },
    { name: '7. อินเทอร์เน็ตความเร็วสูง (High-Speed Internet)', desc: 'ความเร็วเฉลี่ยที่แนะนำต่อคนคือ 10–20 Mbps ต่อผู้เรียนหนึ่งคน (ตามมาตรฐาน FCC แนะนำขั้นต่ำครัวเรือนทั่วไปที่ 25 Mbps)' },
    { name: '8. กล้องติดตามอัตโนมัติ (Auto tracking camera)', desc: 'กล้องหมุนติดตามตำแหน่งของครูผู้สอนอัตโนมัติเพื่อบันทึกหรือสตรีมการสอนสด ช่วยให้ผู้เรียนทางไกลไม่รู้สึกห่างไกลและไม่หลุดเฟรม' },
    { name: '9. กล้องถ่ายภาพสามมิติ (Visualizer)', desc: 'กล้องแสดงรายละเอียดของวัตถุจริงหรือเอกสารแบบ 3 มิติ ขึ้นจอโปรเจกเตอร์/ทีวี เหมาะกับคาบเรียนวิทยาศาสตร์ ศิลปะ หรือสาธิตเชิงประจักษ์' },
    { name: '10. ระบบกระจายภาพหน้าจอ (Screen Broadcast)', desc: 'ช่วยให้ครูแชร์หน้าจอคอมพิวเตอร์ไปยังอุปกรณ์ (แท็บเล็ต/คอมพิวเตอร์) ของนักเรียนทุกคนทันที ลดความสับสนในขั้นตอนซับซ้อน' },
    { name: '11. ระบบกล้องวงจรปิด (CCTV System)', desc: 'รักษาความปลอดภัย, ตรวจสอบการเข้าเรียน, ติดตามทรัพย์สิน และเก็บบันทึกข้อมูลตาม พรบ. คอมพิวเตอร์ บางแห่งเปิดให้ผู้ปกครองเข้าชมแบบเรียลไทม์' }
  ];

  const softwareCategories = [
    {
      category: '1. ซอฟต์แวร์สื่อสารและทำงานร่วมกัน (Collaboration & Communication)',
      items: [
        { name: 'Microsoft Teams', desc: 'แพลตฟอร์มการสื่อสาร แชท ประชุมวิดีโอ การทำงานกลุ่มย่อย และจัดการชั้นเรียนไฮบริด' },
        { name: 'Google Classroom', desc: 'เครื่องมือจัดการชั้นเรียนออนไลน์ยอดนิยม มอบหมายงาน ตรวจคะแนน เชื่อม Google Drive' },
        { name: 'Zoom & Google Meet', desc: 'ซอฟต์แวร์ประชุมวิดีโอคอลแบบเรียลไทม์ พร้อมฟังก์ชัน Breakout Rooms แบ่งกลุ่มย่อย' }
      ]
    },
    {
      category: '2. ซอฟต์แวร์สร้างสรรค์เนื้อหา (Content Creation)',
      items: [
        { name: 'Canva', desc: 'ออกแบบกราฟิก สไลด์นำเสนอ สื่อมัลติมีเดีย และใบงานคุณภาพสูงอย่างสวยงามและรวดเร็ว' },
        { name: 'Powtoon & Animoto', desc: 'สร้างสื่อการสอนในรูปแบบแอนิเมชันและวิดีโอ เพื่อแปลงเนื้อหายากให้เข้าใจง่าย' },
        { name: 'Microsoft Sway', desc: 'นำเสนอเนื้อหาแบบอินเทอร์แอคทีฟ ผสานข้อความ ภาพ เสียง และวิดีโอเป็นหนึ่งเดียว' }
      ]
    },
    {
      category: '3. ซอฟต์แวร์เพื่อการเรียนรู้เฉพาะด้าน (Subject-Specific Tools)',
      items: [
        { name: 'GeoGebra', desc: 'โปรแกรมคณิตศาสตร์ เรขาคณิต พีชคณิต แคลคูลัส ช่วยให้เห็นกราฟและการคำนวณที่จับต้องได้' },
        { name: 'Scratch', desc: 'แพลตฟอร์มเขียนโค้ดแบบบล็อก (Visual Programming) สำหรับเยาวชน ฝึกคิดเป็นระบบผ่านเกม/แอนิเมชัน' },
        { name: 'PhET Interactive Simulations', desc: 'เว็บจำลองการทดลองทางวิทยาศาสตร์และฟิสิกส์เสมือนจริงโดยไม่ต้องพึ่งพาแล็บจริง' },
        { name: 'Google Colab', desc: 'แพลตฟอร์มเขียนและรันภาษา Python บนคลาวด์ฟรี สะดวกต่อการเรียนเขียนโปรแกรมและ AI' },
        { name: 'Tinkercad', desc: 'เครื่องมือออนไลน์สำหรับออกแบบโมเดล 3D และทดลองจำลองการต่อวงจรไฟฟ้าเชิงวิศวกรรม' }
      ]
    },
    {
      category: '4. ซอฟต์แวร์จัดการและวางแผนการสอน (Classroom Management & Planning)',
      items: [
        { name: 'Planboard', desc: 'เครื่องมือช่วยครูวางแผนการสอน จัดการตารางเรียน และบันทึกเนื้อหารายวันเป็นระเบียบ' },
        { name: 'ClassDojo', desc: 'แอปพลิเคชันกระตุ้นพฤติกรรมเชิงบวกของนักเรียน สะสมคะแนนความดี และเชื่อมต่อผู้ปกครอง' },
        { name: 'Edmodo (อดีต)', desc: 'เคยเป็นเครือข่ายสังคมการเรียนรู้และมอบหมายงานก่อนปิดตัวลง' }
      ]
    },
    {
      category: '5. ซอฟต์แวร์การเรียนรู้แบบปรับตัว (Adaptive Learning)',
      items: [
        { name: 'Khan Academy', desc: 'คลังเนื้อหาคณิต/วิทย์ที่ปรับความยากง่ายตามพฤติกรรมการตอบและพัฒนาการจริงของผู้เรียน' },
        { name: 'Duolingo', desc: 'แอปพลิเคชันเรียนภาษาที่ใช้กลไก Gamification ปรับแต่งบทเรียนตามระดับความสามารถรายบุคคล' }
      ]
    }
  ];

  const futureTrends = [
    {
      title: '1. การเรียนรู้แบบเฉพาะบุคคลและการเรียนรู้แบบปรับตัว (Personalized & Adaptive Learning)',
      desc: 'หลักสูตรจะเปลี่ยนจากโครงสร้างเดียวกันเพื่อทุกคน ไปสู่การประมวลผลของระบบเพื่อวางเส้นทางการเรียนรู้สอดคล้องกับจุดแข็ง ศักยภาพ และความเร็วของผู้เรียนแต่ละคนโดยเฉพาะ'
    },
    {
      title: '2. Metaverse และสภาพแวดล้อมเสมือนจริงแบบเรียลไทม์ (Virtual Reality Spaces)',
      desc: 'ผู้เรียนและผู้สอนสามารถสร้างอวตาร (Avatars) เพื่อเข้าไปทำกิจกรรมร่วมกันในห้องเรียนจำลองสามมิติที่สมจริง ทลายข้อจำกัดด้านการเดินทางและสัมผัสความรู้สึกเสมือนอยู่ในห้องเรียนจริง'
    },
    {
      title: '3. การขยายบทบาทของ Generative AI',
      desc: 'AI จะทำหน้าที่เป็นผู้ช่วยสอนอัจฉริยะ (AI Assistants) คอยตอบคำถามและช่วยผู้เรียนสืบค้น 24 ชั่วโมง และช่วยครูออกแบบแผนการสอน ข้อสอบสถานการณ์จำลอง และแบบฝึกหัดที่ตรงประเด็น'
    },
    {
      title: '4. การประยุกต์ใช้กลไกเกมในการศึกษา (Gamification)',
      desc: 'การผสมผสานระบบสะสมแต้ม (Points), ปลดล็อกเหรียญตรา (Badges), ตารางผู้นำ (Leaderboards) และภารกิจท้าทาย เพื่อกระตุ้นความพยายามและการมีส่วนร่วมอย่างต่อเนื่อง'
    },
    {
      title: '5. การเปลี่ยนผ่านบทบาทของครูสู่ Facilitator',
      desc: 'เทคโนโลยีจะไม่เข้ามาทดแทนครู แต่จะเป็นเครื่องมือยกระดับให้ครูเปลี่ยนจาก "ผู้บอกเล่าเนื้อหา" ไปสู่การเป็น "ผู้อำนวยความสะดวกในการเรียนรู้ (Facilitator)" คอยคัดสรร แนะนำ และช่วยเหลือผู้เรียนอย่างสร้างสรรค์'
    }
  ];

  return (
    <div className="space-y-12 animate-fadeIn">
      {/* Chapter Hero Banner */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-indigo-900 via-brand-900 to-slate-900 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/15 backdrop-blur-md text-brand-200 border border-white/20">
              บทที่ 1
            </span>
            <span className="flex items-center gap-1.5 text-sm text-brand-200 font-medium">
              <Clock className="w-4 h-4" /> อ่านประมาณ 12 นาที
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
            ภาพรวมและระบบนิเวศเทคโนโลยีสารสนเทศทางการศึกษา
          </h1>
          <p className="text-base sm:text-lg text-brand-100/90 leading-relaxed pt-1 font-normal">
            ครอบคลุมประวัติศาสตร์ วิวัฒนาการ 4 ยุค มิติแห่งคุณค่า 6 ด้าน สเปกฮาร์ดแวร์ 11 ชนิด ซอฟต์แวร์เฉพาะด้าน และ 5 แนวโน้มเทคโนโลยีในอนาคต
          </p>
        </div>
      </div>

      {/* SECTION 1: 4 Eras Timeline */}
      <section id="sec-1-1" className="space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
          <div>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              ประวัติศาสตร์ & วิวัฒนาการ
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              1. พัฒนาการของระบบการศึกษา (4 ยุคสำคัญ)
            </h2>
          </div>
        </div>

        {/* Interactive Era Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {eras.map((era, index) => (
            <button
              key={era.id}
              onClick={() => setActiveEra(index)}
              className={`p-4 rounded-2xl text-left border transition-all ${
                activeEra === index
                  ? 'bg-brand-50 dark:bg-brand-950/70 border-brand-500 text-brand-950 dark:text-brand-100 ring-2 ring-brand-500/20 shadow-md'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
              }`}
            >
              <span className={`text-xs font-bold uppercase px-2.5 py-1 rounded-md inline-block ${
                activeEra === index ? 'bg-brand-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}>
                ยุคที่ {era.id}
              </span>
              <p className="text-sm sm:text-base font-bold mt-2.5 leading-snug">{era.title}</p>
            </button>
          ))}
        </div>

        {/* Selected Era Detail */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {eras[activeEra].title}
            </h3>
            <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-brand-100 dark:bg-brand-950 text-brand-800 dark:text-brand-200 self-start">
              จุดเน้น: {eras[activeEra].focus}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
              <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-sm flex items-center gap-1.5">
                👨‍🏫 บทบาทผู้สอน
              </span>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                {eras[activeEra].role}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
              <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-sm flex items-center gap-1.5">
                🎓 พฤติกรรมผู้เรียน
              </span>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                {eras[activeEra].learner}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
              <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-sm flex items-center gap-1.5">
                📺 สื่อและนวัตกรรม
              </span>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                {eras[activeEra].media}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Key Drivers (Sync vs Async & Adaptive AI) */}
      <section id="sec-1-2" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            กระบวนทัศน์ใหม่
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            2. เทคโนโลยีขับเคลื่อนการเปลี่ยนแปลงเชิงกระบวนทัศน์
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-bold bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-200 inline-block">
              2.1 Synchronous Learning (ประสานเวลา)
            </span>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              การเรียนแบบสื่อสารสองทางทันทีแบบเรียลไทม์ (Real-time) ทั้งผู้สอนและผู้เรียนต้องนัดหมายเวลาตรงกัน เช่น การเรียนและอภิปรายผ่าน Zoom, Google Meet หรือ MS Teams
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-bold bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-200 inline-block">
              2.2 Asynchronous Learning (ไม่ประสานเวลา / ตามสะดวก)
            </span>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              การเรียนรู้แบบฝากเนื้อหา วิดีโอ หรือข้อความไว้บนระบบคลาวด์กลาง ให้ผู้เรียนเข้าถึงในเวลาที่สะดวก ยืดหยุ่น และควบคุมความเร็วในการเรียนรู้ได้ด้วยตนเอง
            </p>
          </div>
        </div>

        {/* Adaptive Learning Highlight */}
        <div className="p-6 rounded-3xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60 space-y-2">
          <h4 className="font-bold text-base text-indigo-950 dark:text-indigo-200 flex items-center gap-2">
            <Brain className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            ระบบแนะนำเนื้อหาแบบปรับเหมาะ (Adaptive Learning Systems)
          </h4>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            ใช้ <strong>ปัญญาประดิษฐ์ (AI) และการวิเคราะห์ข้อมูล (Data Analytics)</strong> ตรวจประเมินระดับความรู้ วิเคราะห์พฤติกรรม และปรับเปลี่ยนแผนเนื้อหา ความเร็ว และระดับความยากของแบบทดสอบให้เหมาะสมกับศักยภาพเฉพาะบุคคล (Personalized Learning) และบันทึกประวัติการเรียนรู้ (LMS Data History) ให้ครูช่วยเหลือนักเรียนได้ทันท่วงที
          </p>
        </div>
      </section>

      {/* SECTION 3: 6 Dimensions of Tech Value */}
      <section id="sec-1-3" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            คุณค่าและประโยชน์
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            3. ประโยชน์และความสำคัญของเทคโนโลยีสารสนเทศ (6 มิติแห่งคุณค่า)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sixDimensions.map((dim, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 hover:border-brand-400 dark:hover:border-brand-600 transition-colors">
              <span className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
                มิติที่ {idx + 1}
              </span>
              <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {dim.title}
              </h4>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 block font-medium">
                {dim.en}
              </span>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                {dim.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: 11 Hardware Tools */}
      <section id="sec-1-4" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            โครงสร้างพื้นฐาน
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            4. อุปกรณ์และเครื่องมือสำคัญในห้องเรียนดิจิทัล (11 Hardware Tools)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hardwareList.map((hw, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <h4 className="font-bold text-base text-slate-900 dark:text-white">
                {hw.name}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {hw.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: Software & Apps for Learning */}
      <section id="sec-1-5" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            ซอฟต์แวร์และการประยุกต์
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            5. ซอฟต์แวร์และแอปพลิเคชันเพื่อการจัดการเรียนรู้ (Software Tools)
          </h2>
        </div>

        <div className="space-y-6">
          {softwareCategories.map((cat, cIdx) => (
            <div key={cIdx} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {cat.category}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {cat.items.map((item, iIdx) => (
                  <div key={iIdx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/70 space-y-1">
                    <span className="font-bold text-sm text-brand-600 dark:text-brand-400 block">{item.name}</span>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Thai Social Media Case Study */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-brand-50 to-indigo-50 dark:from-brand-950/40 dark:to-indigo-950/40 border border-brand-200 dark:border-brand-900/60 space-y-3">
            <h4 className="font-bold text-base sm:text-lg text-brand-900 dark:text-brand-200 flex items-center gap-2">
              <Share2 className="w-5 h-5 text-brand-600" />
              กรณีศึกษาการประยุกต์ใช้โซเชียลมีเดียในประเทศไทย (Thai Case Study)
            </h4>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              ในช่วงก่อนที่ระบบ LMS จะแพร่หลาย ครูไทยนิยมเปิด <strong>Facebook Group</strong> ในการจัดการรายวิชา มอบหมายงาน และตรวจงาน โดยประยุกต์ใช้ระบบ <strong>Hashtag (#)</strong> ในการแยกหมวดหมู่และจัดระเบียบงานส่ง และเลือกใช้งาน <strong>Line Group</strong> เป็นช่องทางการสื่อสารที่รวดเร็ว เพื่อตอบคำถามและประกาศข่าวสารของห้องเรียนแบบเรียลไทม์ สะท้อนความยืดหยุ่นในการนำทรัพยากรทั่วไปมาประยุกต์ใช้ในการสอนได้อย่างมีประสิทธิภาพ
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 6: Future Trends */}
      <section id="sec-1-6" className="space-y-6">
        <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            ทิศทางและอนาคต
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            6. แนวโน้มและทิศทางเทคโนโลยีการศึกษาในอนาคต (Future Trends)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {futureTrends.map((trend, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <h4 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                {trend.title}
              </h4>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {trend.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
