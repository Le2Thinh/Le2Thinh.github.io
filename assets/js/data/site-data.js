/* ==========================================================================
   SITE DATA — NGUỒN DỮ LIỆU DUY NHẤT (Single Source of Truth)
   Để cập nhật thông tin cá nhân, thêm dự án, bài ghi chú, tài nguyên hay
   lộ trình học tập, bạn CHỈ CẦN chỉnh sửa file này — toàn bộ các trang
   sẽ tự động cập nhật theo.
   ========================================================================== */

window.SITE_DATA = {
  profile: {
    brand: 'Hthinh',
    brandSuffix: '.dev',
    fullName: 'Lê Hải Thịnh',
    shortName: 'Hthinh',
    role: 'UET-VNU · Kỹ thuật Máy tính & Vi mạch',
    tagline: 'Analog CMOS · Embedded Linux · Systems Engineering',
    location: 'Hà Nội, Việt Nam',
    university: 'Đại học Công nghệ, ĐHQGHN (UET-VNU)',
    email: 'thinhleehai2007@gmail.com',
    githubUrl: 'https://github.com/Le2Thinh',
    githubHandle: 'Le2Thinh',
    year: 2026,
    heroIntro:
      'Sinh viên tại Đại học Công nghệ, ĐHQGHN. Mình đang khám phá giao điểm giữa <strong>Analog CMOS</strong>, <strong>Embedded Linux</strong> và <strong>Hệ thống phần mềm</strong> — học từ bản chất, trực giác và thực hành mô phỏng.',
    aboutParagraphs: [
      'Thay vì bó hẹp vào một chuyên ngành quá sớm, mình chọn cách đi song song giữa <strong>phần cứng / vi mạch</strong>, <strong>hệ thống nhúng</strong> và <strong>kỹ thuật phần mềm</strong>. Với mình, <strong>C và Linux</strong> là hai công cụ nền tảng kết nối tốt nhất cho mọi hướng đi kỹ thuật lâu dài.',
      'Mục tiêu ngắn hạn hiện tại là nắm vững nền tảng <strong>Analog CMOS</strong> (từ vật lý bán dẫn đến phân tích và mô phỏng trên LTspice) để tham gia các hoạt động, dự án tại câu lạc bộ vi mạch của trường, hướng tới chuyên sâu <strong>Thiết kế vi mạch Tương tự & Hỗn hợp (Analog / Mixed-Signal IC Design)</strong>.'
    ],
    quickSpecs: [
      { icon: 'graduation-cap', tone: 'indigo', label: 'UET-VNU', sub: 'Đại học Công nghệ' },
      { icon: 'laptop', tone: 'cyan', label: 'macOS', sub: 'Môi trường làm việc' },
      { icon: 'activity', tone: 'emerald', label: 'Analog CMOS', sub: 'Ưu tiên hiện tại' },
      { icon: 'terminal', tone: 'amber', label: 'C & Linux', sub: 'Nền tảng cốt lõi' }
    ]
  },

  nav: [
    { id: 'home', label: 'Trang chủ', href: 'index.html' },
    { id: 'about', label: 'Giới thiệu', href: 'about.html' },
    { id: 'projects', label: 'Dự án', href: 'projects.html' },
    { id: 'notes', label: 'Ghi chú', href: 'notes.html' },
    { id: 'tools', label: 'Công cụ', href: 'tools.html' },
    { id: 'contact', label: 'Liên hệ', href: 'contact.html' }
  ],

  pillars: [
    {
      icon: 'microchip',
      tone: 'indigo',
      title: 'Vi mạch & Bán dẫn',
      description:
        'Tiếp cận Analog CMOS qua sách <em>Razavi</em> và mô phỏng mạch bằng <strong>LTspice</strong> trên macOS. Học từ vật lý bán dẫn (Diode, BJT, MOSFET) đến phân tích mạch và trực giác tín hiệu.',
      tags: ['LTspice', 'Analog CMOS', 'Razavi']
    },
    {
      icon: 'cpu',
      tone: 'cyan',
      title: 'Hệ thống nhúng',
      description:
        'Tìm hiểu song song <strong>Embedded Linux</strong> và vi điều khiển. Chú trọng tư duy hệ thống, mô phỏng phần mềm và cách phần mềm giao tiếp gần với phần cứng.',
      tags: ['C', 'Embedded Linux', 'MCU']
    },
    {
      icon: 'network',
      tone: 'emerald',
      title: 'Toán & Khoa học máy tính',
      description:
        'Củng cố các môn nền tảng tại UET: Java OOP nâng cao, Xác suất–Thống kê, Toán rời rạc (đồ thị, mật mã), Tín hiệu & Hệ thống (Fourier).',
      tags: ['Java', 'Signals', 'Math']
    }
  ],

  roadmap: [
    {
      phase: 'Giai đoạn 1 · Hiện tại',
      status: 'Đang thực hiện',
      tone: 'indigo',
      title: 'Nền tảng Vật lý bán dẫn & Analog CMOS cơ bản',
      description:
        'Xây dựng trực giác về Diode, BJT, MOSFET và các tầng khuếch đại đơn (CS, CG, CD) theo giáo trình Razavi, kết hợp kiểm chứng DC/AC/Transient bằng LTspice.',
      milestones: ['LTspice workflow trên macOS', 'Mạch phân cực & tín hiệu nhỏ', 'Phân tích đáp ứng tần số cơ bản']
    },
    {
      phase: 'Giai đoạn 2 · Ngắn hạn',
      status: 'Sắp tới',
      tone: 'cyan',
      title: 'Khối Analog IC & Embedded Linux Lab',
      description:
        'Tham gia dự án tại câu lạc bộ vi mạch UET, thiết kế các khối mạch cốt lõi (Current Mirror, Differential Pair, OTA cơ bản) và song song thực hành lập trình C/Linux.',
      milestones: ['Current Mirror & Differential Amplifier', 'Op-Amp / OTA hai tầng', 'Scripting tự động hóa mô phỏng']
    },
    {
      phase: 'Giai đoạn 3 · Dài hạn',
      status: 'Định hướng',
      tone: 'emerald',
      title: 'Mixed-Signal IC & Công cụ EDA mã nguồn mở',
      description:
        'Mở rộng sang thiết kế mạch hỗn hợp (Comparator, ADC/DAC, PLL), quy trình layout và kiểm tra DRC/LVS với hệ sinh thái mở (Xschem, ngspice, Magic, KLayout, Sky130).',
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
      status: 'Hoàn thành',
      year: '2026',
      stack: 'Java · Maven · Networking',
      team: 'Team Project (4 thành viên)',
      title: 'Hệ thống Đấu giá Trực tuyến (Java-Auction-Project)',
      summary:
        'Đảm nhiệm vai trò phát triển tầng kiểm thử và giả lập giao tiếp mạng (FakeAuctionGateway) chạy trong bộ nhớ theo hợp đồng API đã thống nhất, giúp tách biệt luồng giao diện và server trong quá trình phát triển.',
      highlights: [
        { label: 'Kiến trúc', value: 'Client–Server qua TCP Socket' },
        { label: 'Trọng tâm', value: 'Request/Response & Concurrency' },
        { label: 'Kiểm thử', value: 'In-memory Gateway & Assertions' }
      ],
      tags: ['TCP', 'Socket', 'ObjectStreams', 'ThreadPool', 'ProtocolDesign'],
      details: [
        'Thiết kế `FakeAuctionGateway` mô phỏng đầy đủ hành vi của server thật trong bộ nhớ để UI team có thể phát triển và test độc lập.',
        'Kiểm soát tính nhất quán của dữ liệu theo hợp đồng API giữa Client và Server.',
        'Áp dụng assertions và kịch bản kiểm thử lặp lại được để giảm lỗi tích hợp khi ghép nối mạng TCP.'
      ],
      repoUrl: 'https://github.com/Le2Thinh'
    },
    {
      id: 'analog-ltspice-lab-template',
      featured: true,
      category: 'analog',
      categoryLabel: 'Analog / IC Lab',
      tone: 'cyan',
      status: 'Đang xây dựng',
      year: '2026',
      stack: 'LTspice · Razavi · Analog CMOS',
      team: 'Cá nhân / Lab Notebook',
      title: 'Bộ thí nghiệm mô phỏng Analog CMOS cơ bản',
      summary:
        'Tổng hợp các bài mô phỏng từ vật lý bán dẫn (đặc tuyến Diode, MOSFET) đến các tầng khuếch đại Common-Source, Source Follower và Current Mirror trên LTspice.',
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

  noteCategories: [
    { id: 'all', label: 'Tất cả' },
    { id: 'analog', label: 'Analog CMOS' },
    { id: 'signals', label: 'Tín hiệu & Hệ thống' },
    { id: 'embedded', label: 'C & Embedded Linux' },
    { id: 'method', label: 'Phương pháp học' }
  ],

  notes: [
    {
      id: 'mosfet-intuition',
      category: 'analog',
      categoryLabel: 'Analog CMOS',
      tone: 'indigo',
      date: '2026-12',
      readTime: '4 phút đọc',
      title: 'Trực giác về điểm làm việc & mô hình tín hiệu nhỏ MOSFET',
      summary:
        'Vì sao cần phân tách DC Operating Point và AC Small-Signal trước khi tính độ lợi điện áp? Ghi chép theo hướng trực quan từ Razavi.',
      tags: ['MOSFET', 'gm/ID', 'DC-Bias', 'Small-Signal'],
      content: [
        'Phân tích DC (Biasing) giúp xác định transistor đang nằm ở vùng nào (Cutoff, Triode hay Saturation) và đảm bảo biên độ dao động (voltage headroom) không làm mạch bị cắt ngọn.',
        'Khi tín hiệu xoay chiều đủ nhỏ xung quanh điểm làm việc, ta tuyến tính hóa đặc tuyến I–V để thu được mô hình tín hiệu nhỏ với nguồn dòng phụ thuộc g_m · v_gs và điện trở ra r_o.',
        'Với tư duy thiết kế hiện đại, nên nhớ mối liên hệ giữa hiệu suất dòng điện g_m / I_D, độ lợi nội tại g_m · r_o và tốc độ làm việc trước khi thay số chi tiết.'
      ],
      cueQuestions: [
        'Điều kiện để MOSFET hoạt động ở vùng bão hòa (Saturation) là gì?',
        'Vì sao tăng chiều dài kênh L thường làm tăng r_o và intrinsic gain?',
        'Khi nào giả thiết tín hiệu nhỏ không còn chính xác?'
      ]
    },
    {
      id: 'rc-bode-intuition',
      category: 'signals',
      categoryLabel: 'Tín hiệu & Hệ thống',
      tone: 'cyan',
      date: '2026-12',
      readTime: '3 phút đọc',
      title: 'Hiểu nhanh tần số cắt -3 dB và độ dốc -20 dB/dec ở mạch RC',
      summary:
        'Kết nối trực tiếp giữa biểu đồ Bode trong Tín hiệu & Hệ thống và cực (pole) đầu tiên khi phân tích mạch khuếch đại Analog.',
      tags: ['Bode', 'Pole', 'RC-Filter', 'Fourier'],
      content: [
        'Tại tần số góc ω_c = 1 / (R·C), độ lớn trở kháng tụ |Z_C| đúng bằng điện trở R. Khi đó công suất ra giảm còn một nửa (-3 dB) và pha trễ đúng -45°.',
        'Trên thang logarit, mỗi khi tần số tăng 10 lần (1 decade) vượt xa f_c, đáp ứng biên độ giảm đều 20 dB — tương đương giảm biên độ 10 lần.',
        'Bạn có thể kiểm tra nhanh mối quan hệ R, C, f_c và hằng số thời gian τ ngay ở trang Công cụ (tools.html).'
      ],
      cueQuestions: [
        'Hằng số thời gian τ = RC liên hệ thế nào với tần số cắt f_c?',
        'Ở f = 10 · f_c, biên độ đầu ra còn lại xấp xỉ bao nhiêu phần trăm?'
      ]
    },
    {
      id: 'c-linux-bridge',
      category: 'embedded',
      categoryLabel: 'C & Embedded Linux',
      tone: 'emerald',
      date: '2026-12',
      readTime: '3 phút đọc',
      title: 'Vì sao C & Linux là cầu nối bền vững cho kỹ sư phần cứng',
      summary:
        'Từ việc hiểu bộ nhớ và giao tiếp phần cứng đến tự động hóa script mô phỏng SPICE và làm việc với toolchain EDA.',
      tags: ['C', 'Linux', 'EDA', 'Automation'],
      content: [
        'C giúp nhìn rõ cách dữ liệu nằm trong bộ nhớ, bitmask, thanh ghi và giao tiếp mức thấp với ngoại vi.',
        'Linux và shell scripting là môi trường tiêu chuẩn cho hầu hết công cụ thiết kế vi mạch (ngspice, Xschem, Magic, KLayout, Yosys) cũng như hệ thống nhúng.',
        'Kết hợp tư duy phần cứng + khả năng tự động hóa bằng script giúp lặp lại mô phỏng và kiểm thử nhanh hơn rất nhiều.'
      ],
      cueQuestions: [
        'Những thao tác terminal nào hữu ích nhất khi quản lý project và mô phỏng?',
        'Làm sao dùng script để quét tham số (sweep) và tổng hợp kết quả tự động?'
      ]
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
