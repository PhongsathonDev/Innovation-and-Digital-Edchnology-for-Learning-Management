export const presentationShortcuts = [
  { key: 'B', name: 'Black Screen', desc: 'พักหน้าจอเป็นสีดำสนิท ดึงความสนใจกลับมาที่ผู้สอนหรือเริ่มกิจกรรม', category: 'Screen' },
  { key: 'W', name: 'White Screen', desc: 'พักหน้าจอเป็นสีขาวสว่าง ใช้เป็นฉากรับแสงเพื่อเขียนกระดานเสริม', category: 'Screen' },
  { key: '[เลขหน้า] + Enter', name: 'Jump to Slide', desc: 'กระโดดข้ามไปยังหน้าที่ต้องการทันที เช่น พิมพ์ 15 แล้วกด Enter', category: 'Navigation' },
  { key: 'Ctrl + H', name: 'Hide Cursor', desc: 'ซ่อนลูกศรเมาส์บนหน้าจอ ไม่ให้บดบังเนื้อหาหรือกวนสายตา', category: 'Cursor' },
  { key: 'Ctrl + U', name: 'Show Cursor', desc: 'เรียกคืนลูกศรเมาส์ปกติเพื่อใช้คลิกลิงก์หรือเปลี่ยนหน้า', category: 'Cursor' },
  { key: 'Ctrl + L', name: 'Laser Pointer', desc: 'เปิดใช้งานเลเซอร์พอยเตอร์สีแดงถาวร (กด Esc เพื่อปิด)', category: 'Annotation' },
  { key: 'Ctrl + I', name: 'Highlighter', desc: 'เปลี่ยนเมาส์เป็นปากกาไฮไลต์สีเหลืองสำหรับลากเน้นข้อความ', category: 'Annotation' },
  { key: 'Ctrl + P', name: 'Pen Tool', desc: 'เปลี่ยนเมาส์เป็นปากกาลายเส้นทึบสำหรับวาดเขียนโน้ตบนสไลด์', category: 'Annotation' },
  { key: 'Ctrl + A', name: 'Arrow Pointer', desc: 'รีเซ็ตเครื่องมือวาดทั้งหมดกลับเป็นลูกศรเมาส์ปกติ', category: 'Cursor' },
  { key: 'E', name: 'Erase All', desc: 'ลบลายเส้นปากกาและการไฮไลต์ทั้งหมดออกจากสไลด์ปัจจุบันในปุ่มเดียว', category: 'Annotation' },
  { key: '+ / -', name: 'Zoom In / Out', desc: 'ซูมขยายภาพหรือโค้ดเฉพาะจุด (หรือใช้ Ctrl + Scroll wheel)', category: 'Navigation' },
];

export const presentationPitfalls = [
  {
    id: 1,
    title: 'การยืนอ่านสไลด์ (Reading Slides)',
    description: 'นำข้อความปริมาณมากอัดลงสไลด์แล้วหันหลังอ่าน ทำให้ผู้เรียนเบื่อหน่ายและหลุดโฟกัสอย่างรวดเร็ว',
    solution: 'ใช้คีย์เวิร์ดสั้นๆ + รูปภาพ แล้วใช้ความจำและการอธิบายปากเปล่าขยายความ'
  },
  {
    id: 2,
    title: 'ตัวอักษรแน่นและคอนทราสต์ต่ำ (Bad Contrast)',
    description: 'ใช้ตัวอักษรบาง สีเทาบนพื้นขาว หรือสีเหลืองบนพื้นสว่าง ทำให้นักเรียนแถวหลังมองไม่เห็น',
    solution: 'ยึดมาตรฐาน WCAG 2.1 Contrast Ratio 4.5:1 ขึ้นไป และใช้ขนาดตัวอักษรอย่างน้อย 24-32pt'
  },
  {
    id: 3,
    title: 'มองแต่หน้าจอไม่สบตาผู้ฟัง (Facing Screen Only)',
    description: 'จ้องมองเฉพาะคอมพิวเตอร์หรือจอโปรเจกเตอร์ ไม่สร้างความสัมพันธ์กับผู้เรียน',
    solution: 'ใช้ Presenter View บนจอโน้ตบุ๊ก และกวาดสายตาสบตาผู้เรียนทั้ง 3 โซน (ซ้าย กลาง ขวา)'
  },
  {
    id: 4,
    title: 'การบรรยายทางเดียวต่อเนื่อง (One-way Lecture)',
    description: 'พูดยาวต่อเนื่องเกิน 20 นาทีโดยไม่มีการหยุดเช็กความเข้าใจหรือเปิดโอกาสให้มีส่วนร่วม',
    solution: 'ใช้กฎ 15-20 นาทีสลับกิจกรรม เช่น ยิงคำถามผ่าน Quizizz / Mentimeter หรือทำ Think-Pair-Share'
  },
  {
    id: 5,
    title: 'การวนเมาส์ไร้ทิศทาง (Random Pointer Swirling)',
    description: 'ขยับเมาส์วนเป็นวงกลมบนหน้าจอตลอดเวลาขณะคิดคำพูด ทำให้สายตาผู้เรียนเสียสมาธิ',
    solution: 'ซ่อนเมาส์ด้วย Ctrl + H หรือเปิดเลเซอร์ Ctrl + L เฉพาะตอนต้องการชี้จุดสำคัญจริง'
  },
  {
    id: 6,
    title: 'บุคลิกภาพไม่มั่นใจและน้ำเสียงราบเรียบ (Low Energy)',
    description: 'ยืนอยู่กับที่ ไม่ขยับตัว ใช้น้ำเสียงระดับเดียว (Monotone) ขาดพลังดึงดูด',
    solution: 'เปลี่ยนจังหวะเสียง เน้นเสียงหนักเบาในประเด็นสำคัญ และเดินเข้าหาผู้เรียนเป็นระยะ'
  },
  {
    id: 7,
    title: 'การเตรียมตัวและทดสอบระบบไม่พร้อม (Poor Prep)',
    description: 'ไม่เช็กสายสัญญาณภาพ ฟอนต์เพี้ยน วิดีโอไม่มีเสียง หรือแบตเตอรี่รีโมตหมดหน้างาน',
    solution: 'บันทึกฟอนต์แบบ Embed Fonts ในสไลด์ หรือ Export สำรองเป็น PDF/Cloud Presentation และทดสอบก่อนเริ่ม 15 นาที'
  }
];

export const livePlatforms = [
  {
    name: 'Canva Live',
    icon: 'Palette',
    badge: 'มัลติมีเดีย & รีโมตมือถือ',
    color: 'sky',
    features: [
      'สแกน QR Code เพื่อใช้สมาร์ทโฟนเป็นรีโมตเลื่อนสไลด์และเปิดดู Script บรรยาย',
      'ปุ่มลัดส่งเอฟเฟกต์โต้ตอบสด (เสียงปรบมือ, เสียงกลอง, ฟองอากาศ, ไมค์ดรอป)',
      'รับคำถามสด (Live Q&A) จากผู้ชมส่งเข้ามายังหน้าจอผู้สอนโดยไม่แทรกสไลด์'
    ]
  },
  {
    name: 'Nearpod',
    icon: 'Layers',
    badge: 'ควบคุมชั้นเรียนสมบูรณ์แบบ',
    color: 'emerald',
    features: [
      'ครูสั่งเปลี่ยนสไลด์แล้วหน้าจออุปกรณ์ของนักเรียนทุกคนจะเปลี่ยนตามอัตโนมัติ',
      'แทรก 3D Objects, แบบจำลอง PhET Simulation และทัวร์เสมือนจริง VR 360',
      'ระบบ Time to Climb แข่งตอบคำถามปีนเขาแบบเรียลไทม์'
    ]
  },
  {
    name: 'Wayground (Quizizz / Live)',
    icon: 'Trophy',
    badge: 'Gamification & ควิซสด',
    color: 'purple',
    features: [
      'แทรกคำถามทดสอบความเข้าใจคั่นระหว่างเนื้อหาสไลด์',
      'ระบบจัดอันดับคะแนน (Leaderboard) และสะสมเหรียญรางวัล',
      'Dashboard สรุปข้อผิดพลาดรายบุคคลเพื่อให้ครูช่วยติวซ่อมเสริมทันที'
    ]
  }
];
