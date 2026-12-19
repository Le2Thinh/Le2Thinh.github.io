/* ==========================================================================
   SITE DATA — NGUỒN DỮ LIỆU DUY NHẤT (Single Source of Truth)
   Để cập nhật thông tin cá nhân, thêm dự án, tài nguyên hay
   lộ trình học tập, bạn CHỈ CẦN chỉnh sửa file này — toàn bộ các trang
   sẽ tự động cập nhật theo.
   ========================================================================== */

window.SITE_DATA = {
  profile: {
    brand: '2ThinhLe',
    brandSuffix: '.dev',
    fullName: 'Lê Hải Thịnh',
    shortName: '2ThinhLe',
    role: 'UET-VNU · Kỹ thuật Máy tính',
    tagline: 'Analog IC · Embedded Linux · Edge AI',
    location: 'Hà Nội, Việt Nam',
    university: 'Trường Đại học Công nghệ – ĐHQGHN (UET-VNU)',
    email: 'thinhleehai2007@gmail.com',
    githubUrl: 'https://github.com/Le2Thinh',
    githubHandle: 'Le2Thinh',
    year: 2026,
    heroIntro:
      'Sinh viên ngành Kỹ thuật máy tính tại <strong>UET-VNU</strong> (2025–2026). Ưu tiên hiện tại là <strong>Analog IC / Analog CMOS Design</strong> tại CLB <strong>UETChip+</strong>, song song khám phá <strong>Embedded Linux / Edge AI</strong> và hệ thống phần mềm.',
    aboutParagraphs: [
      'Mình là sinh viên ngành Kỹ thuật máy tính tại <strong>Trường Đại học Công nghệ – ĐHQGHN (UET-VNU)</strong>, niên khóa 2025–2026. Thay vì bó hẹp vào một nhánh quá sớm, mình chọn xây dựng nền tảng liên ngành từ gốc: <strong>C, Linux, Java, Python</strong> kết hợp với vật lý bán dẫn, phân tích mạch và tín hiệu.',
      'Ưu tiên cao nhất hiện tại của mình là <strong>Thiết kế vi mạch tương tự (Analog IC / Analog CMOS Design)</strong>. Mình đang tham gia CLB học thuật <strong>UETChip+</strong> trong giai đoạn training với giáo trình <em>Design of Analog CMOS Integrated Circuits</em> (Behzad Razavi) và mô phỏng trên <strong>LTspice</strong>, song song khám phá <strong>Vi mạch bán dẫn, Hệ thống nhúng, Embedded Linux / Edge AI</strong> và vi điều khiển.'
    ],
    quickSpecs: [
      { icon: 'graduation-cap', tone: 'indigo', label: 'UET-VNU', sub: 'Kỹ thuật máy tính · 2025–2026' },
      { icon: 'activity', tone: 'emerald', label: 'UETChip+', sub: 'Training Analog CMOS' },
      { icon: 'laptop', tone: 'cyan', label: 'LTspice · macOS', sub: 'Môi trường mô phỏng' },
      { icon: 'terminal', tone: 'amber', label: 'C · Linux · Java', sub: 'Nền tảng kỹ thuật cốt lõi' }
    ]
  },

  nav: [
    { id: 'home', label: 'Trang chủ', href: 'index.html' },
    { id: 'about', label: 'Giới thiệu', href: 'about.html' },
    { id: 'projects', label: 'Dự án', href: 'projects.html' },
    { id: 'tools', label: 'Công cụ', href: 'tools.html' },
    { id: 'contact', label: 'Liên hệ', href: 'contact.html' }
  ],

  pillars: [
    {
      icon: 'microchip',
      tone: 'indigo',
      title: 'Analog IC & Bán dẫn',
      description:
        'Ưu tiên hiện tại cùng CLB <strong>UETChip+</strong>: học <em>Design of Analog CMOS Integrated Circuits</em> (Behzad Razavi), <strong>Vật lý bán dẫn &amp; linh kiện (UET.ENP2209)</strong>, phân tích mạch và mô phỏng trên <strong>LTspice</strong>.',
      tags: ['Analog CMOS', 'UETChip+', 'LTspice', 'Razavi']
    },
    {
      icon: 'cpu',
      tone: 'cyan',
      title: 'Hệ thống nhúng & Edge AI',
      description:
        'Hướng liên ngành đang khám phá song song: <strong>Embedded Linux</strong>, <strong>Edge AI</strong>, vi điều khiển và cách phần mềm giao tiếp sát với phần cứng.',
      tags: ['C', 'Embedded Linux', 'Edge AI', 'MCU']
    },
    {
      icon: 'network',
      tone: 'emerald',
      title: 'Phần mềm & Toán nền tảng',
      description:
        'Rèn luyện nền tảng <strong>C, Linux, Java</strong> (OOP, TCP socket, concurrency, Maven), <strong>Python</strong>, cùng Tín hiệu &amp; Hệ thống (Fourier), Toán rời rạc và Xác suất–Thống kê.',
      tags: ['Java', 'Python', 'Signals', 'Math']
    }
  ],

  roadmap: [
    {
      phase: 'Giai đoạn 1 · Hiện tại',
      status: 'Đang thực hiện',
      tone: 'indigo',
      title: 'Training Analog CMOS tại UETChip+ & Nền tảng bán dẫn',
      description:
        'Nắm chắc Vật lý bán dẫn & linh kiện (UET.ENP2209), phân tích mạch và học giáo trình Razavi tại CLB UETChip+, kiểm chứng DC/AC/Transient bằng LTspice trên macOS.',
      milestones: ['LTspice workflow trên macOS', 'Mạch phân cực & tín hiệu nhỏ', 'Các tầng khuếch đại đơn (CS, CG, CD)']
    },
    {
      phase: 'Giai đoạn 2 · Ngắn hạn',
      status: 'Sắp tới',
      tone: 'cyan',
      title: 'Khối Analog IC cốt lõi & Embedded Linux',
      description:
        'Tiếp tục dự án tại CLB UETChip+ với các khối mạch Analog (Current Mirror, Differential Pair, OTA cơ bản), song song thực hành C/Linux và các bài toán nhúng / Edge AI.',
      milestones: ['Current Mirror & Differential Amplifier', 'Op-Amp / OTA hai tầng', 'Thực hành C & Embedded Linux']
    },
    {
      phase: 'Giai đoạn 3 · Dài hạn',
      status: 'Định hướng',
      tone: 'emerald',
      title: 'Mixed-Signal IC & Công cụ EDA mã nguồn mở',
      description:
        'Mở rộng theo giai đoạn học tập và nghiên cứu sang mạch hỗn hợp (Comparator, ADC/DAC, PLL), layout/DRC/LVS với Xschem, ngspice, Magic, KLayout và Sky130.',
      milestones: ['Mixed-Signal blocks (ADC/DAC)', 'Layout & Parasitic awareness', 'Full open-source PDK flow']
    }
  ],

  learningMethods: [
    {
      index: '01',
      title: 'Bản chất trước công thức',
      description: 'Luôn tìm trực giác và ví dụ trực quan trước khi đi vào phương trình hay tối ưu hóa.'
    },
    {
      index: '02',
      title: 'Cornell Notes',
      description: 'Ghi chép có cấu trúc, kết hợp sơ đồ khái niệm, tổng kết và bài tập ngay trong một luồng.'
    },
    {
      index: '03',
      title: 'Ôn tập ngắt quãng',
      description: 'Sử dụng Anki / RemNote với các phiên ôn ngắn 5–10 phút mỗi ngày để giữ nhịp học ổn định.'
    },
    {
      index: '04',
      title: 'Linh hoạt theo mùa thi',
      description: 'Duy trì bước nhẹ 30–60 phút trong kỳ thi và tăng tốc độ tự học theo đầu ra hàng tuần sau kỳ thi.'
    }
  ],

  projectCategories: [
    { id: 'all', label: 'Tất cả' },
    { id: 'software', label: 'Software / Systems' },
    { id: 'analog', label: 'Analog / IC Lab' },
    { id: 'embedded', label: 'Embedded / Linux' }
  ],

  projects: [
    {
      id: 'java-auction-project',
      featured: true,
      category: 'software',
      categoryLabel: 'Software / Systems',
      tone: 'indigo',
      status: 'Đang thực hiện',
      year: '2026',
      stack: 'Java · Maven · TCP Socket',
      team: 'Nhóm 4 người · Member 3',
      title: 'Java-Auction-Project (Ứng dụng đấu giá trực tuyến)',
      summary:
        'Ứng dụng đấu giá trực tuyến nhóm 4 người. Đảm nhiệm vai trò Member 3 — phụ trách FakeAuctionGateway và kiểm thử API trong bộ nhớ (FakeGatewayTest.java), đồng thời đào sâu TCP socket, ServerSocket, ObjectInputStream/ObjectOutputStream, Request/Response, DTO và concurrency.',
      highlights: [
        { label: 'Vai trò', value: 'Member 3 · FakeAuctionGateway' },
        { label: 'Kiểm thử', value: 'In-memory API (FakeGatewayTest.java)' },
        { label: 'Trọng tâm', value: 'TCP Socket, DTO & Concurrency' }
      ],
      tags: ['TCP', 'ServerSocket', 'ObjectStreams', 'DTO', 'Concurrency'],
      details: [
        'Phụ trách `FakeAuctionGateway` để mô phỏng hành vi server trong bộ nhớ theo hợp đồng API đã thống nhất.',
        'Viết và duy trì bộ kiểm thử API trong bộ nhớ `FakeGatewayTest.java`.',
        'Đào sâu cơ chế giao tiếp mạng Java: `ServerSocket`, `ObjectInputStream`/`ObjectOutputStream`, mô hình `Request`/`Response`, DTO và xử lý đa luồng (concurrency).'
      ],
      repoUrl: 'https://github.com/nnh911/Java-Auction-Project'
    },
    {
      id: 'analog-ltspice-lab-template',
      featured: true,
      category: 'analog',
      categoryLabel: 'Analog / IC Lab',
      tone: 'cyan',
      status: 'Đang xây dựng',
      year: '2026',
      stack: 'LTspice · Razavi · UETChip+',
      team: 'Cá nhân / UETChip+ Training',
      title: 'Bộ thí nghiệm mô phỏng Analog CMOS cơ bản',
      summary:
        'Tổng hợp các bài mô phỏng trong giai đoạn training tại CLB UETChip+ theo sách Design of Analog CMOS Integrated Circuits (Behzad Razavi), từ đặc tuyến linh kiện đến các tầng khuếch đại cơ bản trên LTspice.',
      highlights: [
        { label: 'Công cụ', value: 'LTspice trên macOS' },
        { label: 'Phân tích', value: 'DC Sweep · AC · Transient' },
        { label: 'Mục tiêu', value: 'Trực giác gm, ro & headroom' }
      ],
      tags: ['LTspice', 'MOSFET', 'SmallSignal', 'CS-Amp', 'Razavi'],
      details: [
        'Không gian chuẩn để lưu lại schematic, netlist, biểu đồ đáp ứng tần số và nhận xét sau mỗi bài lab.',
        'Dễ dàng mở rộng thêm các khối mới như Differential Pair, Active Load hay Bandgap Reference sau này.',
        'Mỗi entry có thể gắn kèm link repo GitHub chứa file `.asc` và báo cáo Markdown.'
      ],
      repoUrl: 'https://github.com/Le2Thinh'
    }
  ],

  resources: [
    {
      group: 'Giáo trình & Sách nền tảng',
      icon: 'book-open',
      tone: 'indigo',
      items: [
        { name: 'Design of Analog CMOS Integrated Circuits — Behzad Razavi', tag: 'Analog IC' },
        { name: 'Fundamentals of Microelectronics — Behzad Razavi', tag: 'Cơ bản' },
        { name: 'Signals & Systems — Oppenheim & Willsky', tag: 'Signals' },
        { name: 'The C Programming Language (K&R)', tag: 'C' }
      ]
    },
    {
      group: 'Mô phỏng & Hệ sinh thái EDA',
      icon: 'sliders-horizontal',
      tone: 'cyan',
      items: [
        { name: 'LTspice (macOS / Windows) — Mô phỏng mạch analog nhanh', tag: 'SPICE' },
        { name: 'Xschem + ngspice — Schematic capture & open simulation', tag: 'Open EDA' },
        { name: 'KLayout / Magic — Xem & thiết kế layout vi mạch', tag: 'Layout' },
        { name: 'SkyWater SKY130 PDK — Công nghệ CMOS mở 130nm', tag: 'PDK' }
      ]
    },
    {
      group: 'Học tập & Hệ thống',
      icon: 'layers',
      tone: 'emerald',
      items: [
        { name: 'Anki / RemNote — Ôn tập ngắt quãng (Spaced Repetition)', tag: 'Memory' },
        { name: 'Git & GitHub Pages — Quản lý phiên bản & tài liệu kỹ thuật', tag: 'Workflow' },
        { name: 'Linux CLI & Shell Scripting — Tự động hóa quy trình', tag: 'Linux' }
      ]
    }
  ]
};
