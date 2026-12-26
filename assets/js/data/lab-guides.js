/* ==========================================================================
   LAB GUIDES & PARAMETER GLOSSARY DATA
   Cung cấp lý thuyết, công thức toán học (phân số, căn bậc, chỉ số dưới/trên),
   các bước tính toán và bảng chú giải chi tiết từng đại lượng cho 7 module
   trong Analog IC Design Lab.
   ========================================================================== */

(function () {
  const frac = (num, den) =>
    `<span class="math-frac"><span class="num">${num}</span><span class="den">${den}</span></span>`;
  const sqrt = (expr) =>
    `<span class="math-sqrt"><span class="rad">√</span><span class="radicand">${expr}</span></span>`;

  window.LAB_GUIDES = {
    mosfet: {
      title: 'Lý thuyết, Công thức & Các bước tính toán — MOSFET & g<sub>m</sub>/I<sub>D</sub>',
      badge: 'CORE DEVICE',
      badgeClass: 'tag-accent',
      role:
        'Transistor MOSFET là khối gạch nền tảng của mọi mạch CMOS tương tự (tầng khuếch đại, current mirror, differential pair, OTA). Việc chọn đúng <strong>(W/L)</strong> và <strong>g<sub>m</sub>/I<sub>D</sub></strong> quyết định trực tiếp sự đánh đổi giữa <em>độ lợi (Gain)</em>, <em>tốc độ (GBW / f<sub>T</sub>)</em>, <em>headroom (V<sub>DSAT</sub>)</em> và <em>công suất tiêu thụ (I<sub>D</sub>)</em>. Giữ transistor trong vùng <strong>Saturation</strong> là điều kiện tiên quyết để có dòng ổn định và trở kháng ra r<sub>o</sub> cao.',
      formulas: [
        {
          expr: `I<sub>D</sub> = ${frac('1', '2')} · μC<sub>ox</sub> · ${frac('W', 'L')} · V<sub>ov</sub><sup>2</sup> · (1 + λ·V<sub>DS</sub>)`,
          note: 'Phương trình dòng bão hòa khi V<sub>DS</sub> ≥ V<sub>ov</sub> (với V<sub>ov</sub> = |V<sub>GS</sub>| − |V<sub>TH</sub>|)'
        },
        {
          expr: `g<sub>m</sub> = ${frac('2·I<sub>D</sub>', 'V<sub>ov</sub>')} &nbsp;&nbsp;|&nbsp;&nbsp; ${frac('g<sub>m</sub>', 'I<sub>D</sub>')} = ${frac('2', 'V<sub>ov</sub>')}`,
          note: 'Độ hỗ dẫn và hiệu suất chuyển đổi dòng điện thành độ khuếch đại'
        },
        {
          expr: `r<sub>o</sub> ≈ ${frac('1', 'λ·I<sub>D</sub>')} = ${frac('V<sub>A</sub>', 'I<sub>D</sub>')} &nbsp;&nbsp;|&nbsp;&nbsp; A<sub>v0</sub> = g<sub>m</sub>·r<sub>o</sub>`,
          note: 'Trở kháng ra hữu hạn do hiệu ứng điều chế chiều dài kênh (CLM) và độ lợi nội tại'
        },
        {
          expr: `f<sub>T</sub> ≈ ${frac('3·μ·V<sub>ov</sub>', '4π·L<sup>2</sup>')}`,
          note: 'Tần số chuyển tiếp — thước đo tốc độ nội tại của linh kiện MOSFET'
        }
      ],
      steps: [
        '<strong>Chọn tiến trình &amp; loại kênh:</strong> NMOS (độ linh động điện tử cao, g<sub>m</sub> lớn) hoặc PMOS (ít nhiễu 1/f hơn, phù hợp tải tích cực / ngõ vào sát GND).',
        '<strong>Chọn chiều dài kênh L:</strong> Thường lấy L &gt; L<sub>min</sub> (2–5×) để tăng r<sub>o</sub>, tăng A<sub>v0</sub> = g<sub>m</sub>·r<sub>o</sub> và giảm mismatch.',
        '<strong>Chọn V<sub>ov</sub> theo mục tiêu:</strong> Nhỏ (~100–150 mV) để tiết kiệm dòng &amp; headroom; lớn (~200–300 mV) để tăng tốc độ f<sub>T</sub>.',
        `<strong>Tính kích thước W/L &amp; W:</strong> Từ dòng bias I<sub>D</sub>, suy ra ${frac('W', 'L')} = ${frac('2·I<sub>D</sub>', 'μC<sub>ox</sub>·V<sub>ov</sub><sup>2</sup>')} rồi nhân với L.`,
        '<strong>Kiểm tra điểm OP trên đồ thị:</strong> Đảm bảo |V<sub>DS</sub>| ≥ V<sub>ov</sub> (nằm bên phải đường biên Triode đứt nét) với biên độ dự phòng.'
      ],
      glossary: [
        {
          sym: 'μ·C<sub>ox</sub>',
          name: 'Tham số độ dẫn tiến trình',
          unit: 'µA / V²',
          desc: 'Đại diện cho khả năng dẫn dòng trên mỗi đơn vị hình học của kênh dẫn (μ là độ linh động hạt dẫn, C<sub>ox</sub> là điện dung oxit cổng trên một đơn vị diện tích). Trong phương trình I<sub>D</sub>, μC<sub>ox</sub> càng lớn thì với cùng V<sub>ov</sub> chỉ cần tỉ lệ W/L nhỏ hơn.'
        },
        {
          sym: 'V<sub>TH</sub>',
          name: 'Điện áp ngưỡng (Threshold Voltage)',
          unit: 'V',
          desc: 'Mức điện áp |V<sub>GS</sub>| tối thiểu để hình thành kênh dẫn ngược. Quyết định điện áp phân cực |V<sub>GS</sub>| = |V<sub>TH</sub>| + V<sub>ov</sub> và ảnh hưởng trực tiếp tới dải biên độ tín hiệu (headroom) của mạch.'
        },
        {
          sym: 'I<sub>D</sub>',
          name: 'Dòng điện máng (Drain Current)',
          unit: 'µA / mA',
          desc: 'Dòng DC chạy qua transistor từ Drain sang Source. Quyết định trực tiếp công suất tiêu thụ (P = V<sub>DD</sub>·I<sub>D</sub>), đồng thời tỉ lệ thuận với g<sub>m</sub> và tỉ lệ nghịch với r<sub>o</sub>.'
        },
        {
          sym: 'V<sub>ov</sub> / V<sub>DSAT</sub>',
          name: 'Điện áp vượt ngưỡng (Overdrive Voltage)',
          unit: 'mV / V',
          desc: 'Hiệu số |V<sub>GS</sub>| − |V<sub>TH</sub>|. Là nút vặn thiết kế quan trọng nhất trong Analog CMOS: V<sub>ov</sub> nhỏ cho g<sub>m</sub>/I<sub>D</sub> cao và headroom rộng, nhưng đòi hỏi W/L lớn và f<sub>T</sub> giảm.'
        },
        {
          sym: 'W / L',
          name: 'Tỷ số hình học kênh dẫn',
          unit: 'không thứ nguyên',
          desc: 'Tỷ số giữa bề rộng (W) và chiều dài (L) của gate. Tăng W/L (ở cùng I<sub>D</sub>) giúp giảm V<sub>ov</sub> và tăng g<sub>m</sub>; tăng L giúp tăng r<sub>o</sub> và giảm sai lệch mismatch nhưng làm tăng tụ ký sinh C<sub>gs</sub>.'
        },
        {
          sym: 'λ &amp; V<sub>A</sub>',
          name: 'Hệ số điều chế chiều dài kênh &amp; Điện áp Early',
          unit: 'V<sup>−1</sup> &amp; V',
          desc: 'Biểu diễn mức độ dòng I<sub>D</sub> bị tăng nhẹ khi |V<sub>DS</sub>| tăng trong vùng bão hòa (V<sub>A</sub> = 1/λ). λ càng nhỏ (kênh càng dài) thì r<sub>o</sub> càng cao và độ lợi mạch càng lớn.'
        },
        {
          sym: 'g<sub>m</sub>',
          name: 'Độ hỗ dẫn (Transconductance)',
          unit: 'µS / mS (A/V)',
          desc: 'Thước đo độ nhạy của dòng ngõ ra I<sub>D</sub> theo điện áp điều khiển ngõ vào V<sub>GS</sub> (∂I<sub>D</sub>/∂V<sub>GS</sub>). Là thông số quyết định độ lợi khuếch đại (A<sub>v</sub> ≈ −g<sub>m</sub>·R<sub>out</sub>), băng thông GBW và nhiễu ngõ vào.'
        },
        {
          sym: 'r<sub>o</sub> &amp; A<sub>v0</sub>',
          name: 'Trở kháng ra &amp; Độ lợi nội tại',
          unit: 'kΩ / MΩ &amp; V/V',
          desc: 'r<sub>o</sub> là điện trở tín hiệu nhỏ nhìn vào cực Drain; A<sub>v0</sub> = g<sub>m</sub>·r<sub>o</sub> là độ lợi điện áp cực đại mà một transistor đơn lẻ có thể đạt được với tải lý tưởng.'
        },
        {
          sym: 'f<sub>T</sub>',
          name: 'Tần số chuyển tiếp (Transit Frequency)',
          unit: 'MHz / GHz',
          desc: 'Tần số tại đó độ lợi dòng điện của transistor giảm về 1 (0 dB). Giới hạn trên của băng thông làm việc tốc độ cao của tầng khuếch đại.'
        },
        {
          sym: 'V<sub>DS</sub>',
          name: 'Điện áp máng – nguồn',
          unit: 'V',
          desc: 'Chênh lệch điện áp giữa Drain và Source. Dùng để kiểm tra vùng hoạt động: cần |V<sub>DS</sub>| ≥ V<sub>ov</sub> để transistor hoạt động trong vùng bão hòa (Saturation).'
        }
      ]
    },

    bode: {
      title: 'Lý thuyết, Công thức & Các bước tính toán — Bode &amp; Stability',
      badge: 'FEEDBACK & COMPENSATION',
      badgeClass: 'tag-cyan',
      role:
        'Hầu hết Op-Amp/OTA và LDO đều hoạt động trong <strong>vòng hồi tiếp âm (closed-loop)</strong>. Nếu pha vòng hở ∠T(jω) giảm tới −180° trước khi biên độ giảm về 0 dB, hồi tiếp âm biến thành hồi tiếp dương và mạch sẽ <strong>tự dao động (oscillation)</strong>. Biểu đồ Bode giúp dự đoán biên độ ổn định (PM, GM), đánh giá overshoot/ringing và chọn phương án bù tần số (Miller compensation, nulling resistor).',
      formulas: [
        {
          expr: `T(s) = A<sub>0</sub> · ${frac('1 ± s / ω<sub>z1</sub>', '(1 + s / ω<sub>p1</sub>)(1 + s / ω<sub>p2</sub>)(1 + s / ω<sub>p3</sub>)')}`,
          note: 'Dấu (−) ứng với RHP Zero (Miller feedforward), dấu (+) ứng với LHP Zero (bù pha dương)'
        },
        {
          expr: `GBW ≈ A<sub>0</sub> · f<sub>p1</sub> &nbsp;&nbsp;(khi f<sub>p2</sub> ≫ f<sub>u</sub>)`,
          note: 'Tích độ lợi – băng thông của hệ 1 cực chiếm ưu thế (Dominant-Pole)'
        },
        {
          expr: `PM = 180° + ∠T(j·2πf<sub>u</sub>) &nbsp;&nbsp;|&nbsp;&nbsp; GM = −|T(j·2πf<sub>−180°</sub>)|<sub>dB</sub>`,
          note: 'Tiêu chuẩn thiết kế thông dụng: PM ≥ 60°, GM ≥ 10 dB'
        },
        {
          expr: `f<sub>p2</sub> ≥ 2.2 · GBW ⇒ PM ≈ 60° (với hệ 2 cực không có zero)`,
          note: 'Mỗi pole đóng góp −45° tại f<sub>p</sub> và −90° tại 10·f<sub>p</sub>; RHP zero cũng kéo pha âm!'
        }
      ],
      steps: [
        '<strong>Nhập độ lợi DC A<sub>0</sub> &amp; cực chính f<sub>p1</sub>:</strong> Tích A<sub>0</sub>·f<sub>p1</sub> cho ước lượng nhanh tần số cắt 0 dB (GBW).',
        '<strong>Thêm cực phụ f<sub>p2</sub>, f<sub>p3</sub>:</strong> Thường sinh ra bởi tụ tải C<sub>L</sub> và các node ký sinh nội bộ.',
        '<strong>Chọn loại Zero z<sub>1</sub>:</strong> Chọn RHP Zero để mô phỏng Miller OTA chưa có R<sub>z</sub>; đổi sang LHP Zero để xem tác dụng nâng PM.',
        '<strong>Đọc PM tại f<sub>u</sub> và GM tại f<sub>−180°</sub>:</strong> Đảm bảo biên độ cắt 0 dB khi pha còn cao hơn −120° (PM ≥ 60°).',
        '<strong>Hiệu chỉnh bù tần số:</strong> Nếu PM thấp, giảm f<sub>p1</sub> (tăng C<sub>c</sub>), đẩy f<sub>p2</sub> ra xa hoặc thêm điện trở R<sub>z</sub>.'
      ],
      glossary: [
        {
          sym: 'A<sub>0</sub>',
          name: 'Độ lợi vòng hở DC (DC Loop Gain)',
          unit: 'dB (hoặc V/V)',
          desc: 'Độ khuếch đại ở tần số thấp nhất. A<sub>0</sub> càng cao thì sai số tĩnh khi đóng vòng hồi tiếp càng nhỏ.'
        },
        {
          sym: 'f<sub>p1</sub>, f<sub>p2</sub>, f<sub>p3</sub>',
          name: 'Các tần số cực (Pole Frequencies)',
          unit: 'kHz / MHz',
          desc: 'Mỗi pole làm độ dốc biên độ giảm thêm −20 dB/decade và kéo pha về −90°. Cực chính f<sub>p1</sub> tạo roll-off chính; f<sub>p2</sub>, f<sub>p3</sub> là các cực phụ quyết định độ ổn định.'
        },
        {
          sym: 'f<sub>z1</sub>',
          name: 'Tần số không (Zero Frequency)',
          unit: 'MHz',
          desc: 'Làm độ dốc biên độ tăng +20 dB/decade. <strong>RHP Zero</strong> kéo pha âm (−90°, rất nguy hiểm cho PM), còn <strong>LHP Zero</strong> kéo pha dương (+90°, giúp cải thiện ổn định).'
        },
        {
          sym: 'f<sub>u</sub> / GBW',
          name: 'Tần số cắt 0 dB (Unity-Gain Bandwidth)',
          unit: 'MHz',
          desc: 'Tần số tại đó |T(jω)| = 1 (0 dB). Thể hiện tốc độ đáp ứng tối đa của mạch khuếch đại trong vòng hồi tiếp.'
        },
        {
          sym: 'PM',
          name: 'Biên độ pha (Phase Margin)',
          unit: 'độ (°)',
          desc: 'Khoảng cách góc pha còn lại tới −180° ngay tại f<sub>u</sub>. PM ≥ 60° cho đáp ứng xung mượt, ít overshoot; PM &lt; 45° gây dao động/ringing mạnh.'
        },
        {
          sym: 'GM',
          name: 'Biên độ độ lợi (Gain Margin)',
          unit: 'dB',
          desc: 'Khoảng cách biên độ nằm dưới 0 dB ngay tại tần số f<sub>−180°</sub> (khi pha đúng bằng −180°). Thường yêu cầu GM ≥ 10 dB để an toàn qua các góc PVT.'
        }
      ]
    },

    blocks: {
      title: 'Lý thuyết, Công thức &amp; Các bước tính toán — Mirror &amp; Two-Stage Miller OTA',
      badge: 'BUILDING BLOCKS',
      badgeClass: 'tag-emerald',
      role:
        '<strong>Current Mirror</strong> phân phối dòng bias chính xác đến mọi khối mạch mà không cần nhiều nguồn dòng độc lập; cấu trúc <em>Cascode / Wide-Swing</em> tăng mạnh R<sub>out</sub> để cải thiện độ lợi và PSRR. <strong>Two-Stage Miller OTA</strong> là kiến trúc Op-Amp kinh điển nhất: tầng 1 cung cấp độ lợi &amp; CM ngõ vào, tầng 2 cung cấp biên độ ra rộng, tụ Miller C<sub>c</sub> tách cực (pole splitting) để đảm bảo ổn định.',
      formulas: [
        {
          expr: `C<sub>c</sub> ≥ 0.22 · C<sub>L</sub> &nbsp;&nbsp;|&nbsp;&nbsp; g<sub>m1</sub> = 2π · GBW · C<sub>c</sub>`,
          note: 'Định cỡ tụ bù Miller để giữ PM ≈ 60° và độ hỗ dẫn cặp vi sai tầng 1'
        },
        {
          expr: `I<sub>tail</sub> ≥ max( SR · C<sub>c</sub> , g<sub>m1</sub> · V<sub>ov1</sub> )`,
          note: 'Dòng đuôi phải đáp ứng đồng thời yêu cầu Slew Rate (tín hiệu lớn) và GBW (tín hiệu nhỏ)'
        },
        {
          expr: `g<sub>m6</sub> ≈ 10 · g<sub>m1</sub> &nbsp;&nbsp;|&nbsp;&nbsp; R<sub>z</sub> = ${frac('C<sub>L</sub> + C<sub>c</sub>', 'g<sub>m6</sub> · C<sub>c</sub>')}`,
          note: 'Đẩy cực phụ f<sub>p2</sub> ra xa và khử RHP Zero về vô cực'
        },
        {
          expr: `R<sub>out,cascode</sub> ≈ (g<sub>m</sub> · r<sub>o</sub>) · r<sub>o</sub> &nbsp;&nbsp;|&nbsp;&nbsp; V<sub>out,min,WS</sub> = 2·V<sub>ov</sub>`,
          note: 'Simple Mirror có V<sub>min</sub> = V<sub>ov</sub>; Cascode thường tốn V<sub>TH</sub> + 2V<sub>ov</sub>; Wide-Swing chỉ tốn 2V<sub>ov</sub>'
        }
      ],
      steps: [
        '<strong>OTA — Bước 1:</strong> Chọn tụ Miller C<sub>c</sub> từ tụ tải C<sub>L</sub> (thường trong khoảng 0.25–0.35 × C<sub>L</sub>).',
        '<strong>OTA — Bước 2:</strong> Tính dòng đuôi I<sub>tail</sub> từ cả SR và GBW, sau đó chọn giá trị lớn hơn để không bị nghẽn.',
        '<strong>OTA — Bước 3:</strong> Suy ra g<sub>m1</sub>, đặt g<sub>m6</sub> ≈ 10·g<sub>m1</sub> rồi tính điện trở R<sub>z</sub> khử RHP zero.',
        `<strong>Mirror — Bước 1:</strong> Chọn tỷ số sao chép M = ${frac('(W/L)<sub>out</sub>', '(W/L)<sub>ref</sub>')} bằng cách ghép song song nhiều unit transistor giống nhau.`,
        '<strong>Mirror — Bước 2:</strong> So sánh V<sub>out,min</sub> với ngân sách áp V<sub>DD</sub>; chọn <em>Wide-Swing Cascode</em> nếu cần cả R<sub>out</sub> cao và headroom rộng.'
      ],
      glossary: [
        {
          sym: 'C<sub>c</sub>',
          name: 'Tụ bù Miller (Compensation Cap)',
          unit: 'pF',
          desc: 'Tụ nối giữa ngõ ra tầng 1 và ngõ ra tầng 2. Nhờ hiệu ứng Miller, C<sub>c</sub> kéo cực chính f<sub>p1</sub> xuống thấp và đẩy cực phụ f<sub>p2</sub> lên cao (pole splitting).'
        },
        {
          sym: 'C<sub>L</sub>',
          name: 'Tụ tải (Load Capacitance)',
          unit: 'pF',
          desc: 'Điện dung tương đương ở ngõ ra OTA (gồm tầng sau, dây dẫn và tụ đo). Quyết định cực phụ f<sub>p2</sub> và dòng cần thiết để nạp/xả ở tốc độ cao.'
        },
        {
          sym: 'SR',
          name: 'Tốc độ biến thiên (Slew Rate)',
          unit: 'V / µs',
          desc: 'Tốc độ thay đổi điện áp ngõ ra cực đại khi đầu vào có bước nhảy lớn (bị giới hạn bởi I<sub>tail</sub>/C<sub>c</sub>).'
        },
        {
          sym: 'I<sub>tail</sub>',
          name: 'Dòng đuôi cặp vi sai (Tail Current)',
          unit: 'µA / mA',
          desc: 'Tổng dòng DC cấp cho cặp vi sai đầu vào tầng 1 (mỗi nhánh nhận I<sub>tail</sub>/2).'
        },
        {
          sym: 'g<sub>m1</sub>, g<sub>m6</sub>',
          name: 'Độ hỗ dẫn tầng 1 &amp; tầng 2',
          unit: 'µS / mS',
          desc: 'g<sub>m1</sub> quyết định GBW và nhiễu ngõ vào; g<sub>m6</sub> quyết định vị trí cực phụ f<sub>p2</sub> ≈ g<sub>m6</sub>/(2πC<sub>L</sub>) và khả năng kéo tải.'
        },
        {
          sym: 'R<sub>z</sub>',
          name: 'Điện trở khử zero (Nulling Resistor)',
          unit: 'Ω / kΩ',
          desc: 'Mắc nối tiếp với tụ C<sub>c</sub> để triệt tiêu RHP Zero hoặc biến nó thành LHP Zero giúp tăng Phase Margin đáng kể.'
        },
        {
          sym: 'M',
          name: 'Tỷ số sao chép dòng (Mirror Ratio)',
          unit: 'không thứ nguyên',
          desc: 'Tỷ lệ giữa dòng ngõ ra và dòng tham chiếu: I<sub>out</sub> = M·I<sub>ref</sub>. Thực hiện trong layout bằng số lượng finger/unit giống nhau.'
        },
        {
          sym: 'V<sub>out,min</sub>',
          name: 'Điện áp tối thiểu giữ bão hòa (Compliance)',
          unit: 'V',
          desc: 'Mức áp thấp nhất (NMOS) mà ngõ ra mirror có thể hạ xuống trước khi transistor rơi vào vùng Triode làm sụt R<sub>out</sub> và lệch dòng.'
        }
      ]
    },

    noise: {
      title: 'Lý thuyết, Công thức &amp; Các bước tính toán — Noise &amp; kT/C Budget',
      badge: 'DYNAMIC RANGE',
      badgeClass: 'tag-amber',
      role:
        'Nhiễu nhiệt (thermal noise) đặt ra <strong>sàn nhiễu vật lý (noise floor)</strong> quyết định biên độ tín hiệu nhỏ nhất mạch có thể phân biệt được — tức <strong>SNR và ENOB</strong> của ADC, cảm biến, AFE hay PLL. Mọi quyết định chọn tụ lấy mẫu C<sub>S</sub> và hỗ dẫn tầng đầu g<sub>m1</sub> trong dự án thực tế đều bắt nguồn từ ngân sách nhiễu và công suất.',
      formulas: [
        {
          expr: `v<sub>n,R</sub> = ${sqrt('4 · k<sub>B</sub> · T · R')} &nbsp;&nbsp;[${frac('V', sqrt('Hz'))}]`,
          note: 'Mật độ phổ điện áp nhiễu nhiệt của điện trở (k<sub>B</sub> = 1.38×10<sup>−23</sup> J/K)'
        },
        {
          expr: `v<sub>n,MOS</sub> = ${sqrt(frac('4 · k<sub>B</sub> · T · γ', 'g<sub>m</sub>'))} &nbsp;&nbsp;[${frac('V', sqrt('Hz'))}]`,
          note: 'Nhiễu kênh MOSFET quy về ngõ vào; γ = 2/3 (kênh dài), ~1–1.5 (kênh ngắn)'
        },
        {
          expr: `v<sub>n,rms</sub> = v<sub>n</sub>(f) · ${sqrt('NEB')} &nbsp;&nbsp;|&nbsp;&nbsp; NEB<sub>1-pole</sub> = ${frac('π', '2')} · f<sub>3dB</sub>`,
          note: 'Tích phân mật độ phổ nhiễu trên băng thông nhiễu tương đương (NEB)'
        },
        {
          expr: `<span style="white-space:nowrap;">v<sub>n,kTC</sub> = ${sqrt(frac('k<sub>B</sub> · T', 'C<sub>S</sub>'))}</span> &nbsp;|&nbsp; <span style="white-space:nowrap;">ENOB = ${frac('SNR − 1.76', '6.02')}</span>`,
          note: 'Nhiễu lấy mẫu không phụ thuộc R<sub>on</sub> của công tắc; SNR tính cho sóng sin full-scale'
        }
      ],
      steps: [
        '<strong>Xác định nhiệt độ làm việc T:</strong> Dùng 300 K (27°C) cho phòng lab và kiểm tra worst-case 398 K (125°C).',
        '<strong>So sánh mật độ nhiễu linh kiện:</strong> Từ R và g<sub>m</sub>, biết phần tử nào đang chi phối sàn nhiễu (nhiễu cộng theo bình phương RMS).',
        '<strong>Tích phân theo NEB:</strong> Dùng hệ số π/2 cho mạch 1 cực RC, hoặc 1.0 cho bộ lọc lý tưởng brick-wall.',
        '<strong>Chọn tụ lấy mẫu C<sub>S</sub> theo kT/C:</strong> Muốn giảm nhiễu đi 2× (+6 dB SNR / +1 bit ENOB), phải tăng C<sub>S</sub> lên 4×.'
      ],
      glossary: [
        {
          sym: 'k<sub>B</sub> · T',
          name: 'Năng lượng nhiệt (Thermal Energy)',
          unit: 'J (Jun)',
          desc: 'Tại 300 K, k<sub>B</sub>·T ≈ 4.14×10<sup>−21</sup> J. Là nguồn gốc vật lý của dao động ngẫu nhiên hạt dẫn gây ra nhiễu nhiệt.'
        },
        {
          sym: 'γ',
          name: 'Hệ số nhiễu kênh (Noise Factor)',
          unit: 'không thứ nguyên',
          desc: 'Hệ số hiệu chỉnh nhiễu kênh MOSFET: lý thuyết kênh dài là 2/3 ≈ 0.67, kênh ngắn thường tăng lên 1.0–1.5 do hiệu ứng bão hòa vận tốc.'
        },
        {
          sym: 'NEB',
          name: 'Băng thông nhiễu tương đương',
          unit: 'Hz / MHz',
          desc: 'Bề rộng băng tần của bộ lọc chữ nhật lý tưởng có cùng công suất nhiễu tích phân như mạch thực. Với mạch 1 cực RC, NEB = (π/2)·f<sub>3dB</sub> ≈ 1.57·f<sub>3dB</sub>.'
        },
        {
          sym: 'v<sub>n,rms</sub>',
          name: 'Điện áp nhiễu hiệu dụng (RMS)',
          unit: 'µV<sub>rms</sub> / mV<sub>rms</sub>',
          desc: 'Giá trị độ lệch chuẩn tổng của điện áp nhiễu sau khi tích phân toàn băng thông. Dùng trực tiếp để tính SNR.'
        },
        {
          sym: 'C<sub>S</sub>',
          name: 'Tụ lấy mẫu (Sampling Capacitor)',
          unit: 'pF / fF',
          desc: 'Tụ lưu giữ giá trị điện áp trong mạch Switched-Capacitor / ADC. Tụ càng lớn thì nhiễu kT/C càng nhỏ nhưng tốn diện tích chip và công suất lái.'
        },
        {
          sym: 'SNR &amp; ENOB',
          name: 'Tỷ số tín hiệu/nhiễu &amp; Số bit hiệu dụng',
          unit: 'dB &amp; bits',
          desc: 'SNR = 20·log<sub>10</sub>(V<sub>sig,rms</sub>/v<sub>n,rms</sub>). ENOB quy đổi SNR thành độ phân giải bit tương đương của bộ chuyển đổi dữ liệu.'
        }
      ]
    },

    layout: {
      title: 'Lý thuyết, Công thức &amp; Các bước tính toán — Layout, Mismatch &amp; Parasitics',
      badge: 'PHYSICAL DESIGN',
      badgeClass: 'tag-accent',
      role:
        'Một schematic mô phỏng đẹp vẫn có thể hỏng trên silicon do <strong>sai lệch ngẫu nhiên giữa hai transistor giống nhau (mismatch)</strong> gây offset điện áp/dòng, và do <strong>điện trở/tụ ký sinh của dây kim loại</strong> gây sụt áp IR drop, trễ RC hay đứt mạch vì <strong>di trú điện (Electromigration — EM)</strong>. Đây là cầu nối bắt buộc trước khi DRC/LVS và tapeout.',
      formulas: [
        {
          expr: `<span style="white-space:nowrap;">σ(ΔV<sub>T</sub>) = ${frac('A<sub>VT</sub>', sqrt('W · L'))}</span> &nbsp;|&nbsp; <span style="white-space:nowrap;">σ(${frac('Δβ', 'β')}) = ${frac('A<sub>β</sub>', sqrt('W · L'))}</span>`,
          note: 'Định luật Pelgrom — tăng diện tích kênh W·L lên 4× để giảm mismatch đi 2×'
        },
        {
          expr: `<span style="white-space:nowrap;">R<sub>wire</sub> = R<sub>sheet</sub> · ${frac('L', 'W')}</span> &nbsp;|&nbsp; <span style="white-space:nowrap;">C<sub>wire</sub> = C<sub>unit</sub> · L</span>`,
          note: 'Tỷ số L/W là số hình vuông (squares) của đường dây kim loại'
        },
        {
          expr: `ΔV<sub>IR</sub> = I · R<sub>wire</sub> &nbsp;&nbsp;|&nbsp;&nbsp; τ<sub>Elmore</sub> ≈ ${frac('1', '2')} · R<sub>wire</sub> · C<sub>wire</sub>`,
          note: 'Sụt áp DC dọc dây nguồn/bias và trễ RC phân bố trên dây dài'
        },
        {
          expr: `J = ${frac('I', 'W')} ≤ J<sub>max</sub> &nbsp;&nbsp;[${frac('mA', 'µm')}]`,
          note: 'Kiểm tra mật độ dòng để tránh đứt/chập dây do hiện tượng Electromigration'
        }
      ],
      steps: [
        '<strong>Định cỡ cặp khớp (Mismatch):</strong> Lấy hệ số A<sub>VT</sub>, A<sub>β</sub> từ tài liệu PDK; tăng W·L sao cho 3σ(ΔV<sub>T</sub>) nhỏ hơn offset cho phép.',
        '<strong>Áp dụng kỹ thuật layout:</strong> Vẽ <em>Common-Centroid (ABBA)</em>, đặt cùng hướng gate, thêm <em>dummy fingers</em> và bao quanh bởi guard ring.',
        '<strong>Tính ký sinh dây kim loại:</strong> Nhập R<sub>sheet</sub>, C<sub>unit</sub> của tầng metal đang dùng cùng chiều dài L thực tế trên layout.',
        '<strong>Kiểm tra IR drop &amp; EM:</strong> Nếu ΔV<sub>IR</sub> lớn hoặc J &gt; J<sub>max</sub>, tăng bề rộng W hoặc chuyển lên tầng metal dày hơn (top metal).'
      ],
      glossary: [
        {
          sym: 'A<sub>VT</sub> &amp; A<sub>β</sub>',
          name: 'Hệ số mismatch Pelgrom của PDK',
          unit: 'mV·µm &amp; %·µm',
          desc: 'Đặc trưng mức độ biến thiên ngẫu nhiên do doping/khắc quang của từng tiến trình bán dẫn (tiến trình càng lớn thường có matching càng tốt).'
        },
        {
          sym: 'σ(ΔV<sub>T</sub>)',
          name: 'Độ lệch chuẩn offset điện áp ngưỡng',
          unit: 'mV',
          desc: 'Với 1σ thì 68% chip nằm trong khoảng ±σ; trong thiết kế công nghiệp thường yêu cầu <strong>3σ</strong> (99.7%) đạt spec.'
        },
        {
          sym: 'R<sub>sheet</sub>',
          name: 'Điện trở vuông (Sheet Resistance)',
          unit: 'Ω / sq',
          desc: 'Điện trở của một hình vuông bất kỳ trên cùng một lớp kim loại. Lớp metal càng cao (dày) thì R<sub>sheet</sub> càng nhỏ.'
        },
        {
          sym: 'C<sub>unit</sub>',
          name: 'Tụ ký sinh trên đơn vị chiều dài',
          unit: 'fF / µm',
          desc: 'Điện dung ghép giữa đường dây với lớp nền/dây lân cận. Dây dài làm chậm tốc độ và tăng nhiễu xuyên kênh (crosstalk).'
        },
        {
          sym: 'ΔV<sub>IR</sub>',
          name: 'Sụt áp nguồn/đất (IR Drop)',
          unit: 'mV / V',
          desc: 'Độ sụt điện áp dọc theo đường dây cấp nguồn hoặc ground. Có thể làm lệch điểm OP hoặc giảm headroom của mạch.'
        },
        {
          sym: 'J (EM)',
          name: 'Mật độ dòng điện (Electromigration)',
          unit: 'mA / µm',
          desc: 'Dòng DC quá lớn trên dây hẹp làm ion kim loại bị đẩy dịch chuyển theo thời gian gây hở mạch (độ tin cậy chip).'
        }
      ]
    },

    spice: {
      title: 'Lý thuyết, Lệnh đo &amp; Các bước mô phỏng — SPICE Testbench',
      badge: 'LTSPICE / NGSPICE',
      badgeClass: 'tag-accent',
      role:
        'Sau khi tính tay (hand calculation), bước bắt buộc tiếp theo là <strong>kiểm chứng bằng trình mô phỏng SPICE</strong> (LTspice trên macOS hoặc ngspice). Testbench chuẩn hóa giúp tái lập kết quả nhanh, tự động đo thông số bằng lệnh <code>.meas</code> mà không phải dò tay trên đồ thị, và dễ dàng đối chiếu trước/sau khi chỉnh kích thước W/L.',
      formulas: [
        {
          expr: `.op &nbsp;&nbsp;|&nbsp;&nbsp; .dc VDS 0 1.8 0.02 VGS 0.5 1.5 0.25`,
          note: 'Tìm điểm làm việc DC (kiểm tra V<sub>GS</sub>, V<sub>DS</sub>, V<sub>DSAT</sub>) và quét họ đặc tuyến I–V'
        },
        {
          expr: `.ac dec 40 100 10G`,
          note: 'Phân tích đáp ứng tần số tín hiệu nhỏ (40 điểm mỗi decade từ 100 Hz → 10 GHz)'
        },
        {
          expr: `.meas ac GBW when vdb(out)=0`,
          note: 'Tự động trích tần số cắt 0 dB (Unity-Gain Bandwidth) vào Error Log'
        },
        {
          expr: `.meas ac PM find (180+vp(out)) when vdb(out)=0`,
          note: 'Tự động đo Phase Margin ngay tại tần số cắt f<sub>u</sub>'
        }
      ],
      steps: [
        '<strong>Chọn topology mẫu:</strong> MOSFET IV Sweep, Common-Source Amp, Differential Pair hoặc 2-Stage Miller OTA.',
        '<strong>Đồng bộ thông số:</strong> Điền V<sub>DD</sub>, W, L, C<sub>L</sub>, I<sub>bias</sub>, V<sub>cm</sub> từ các bước tính tay trước đó.',
        '<strong>Sao chép hoặc tải file <code>.cir</code>:</strong> Mở trực tiếp bằng LTspice (macOS) hoặc chạy <code>ngspice file.cir</code> trên terminal.',
        '<strong>Thay dòng <code>.model</code> bằng PDK thật:</strong> Khi làm dự án thực tế, thay Level-1 bằng <code>.lib sky130.lib.spice tt</code> hoặc model PDK của lab.',
        '<strong>Đối chiếu Error Log:</strong> So sánh giá trị <code>.meas</code> với kết quả tính tay để tìm ảnh hưởng của ký sinh và CLM.'
      ],
      glossary: [
        {
          sym: '.op',
          name: 'Operating Point Analysis',
          unit: 'DC Analysis',
          desc: 'Tính điện áp tại mọi nút và dòng qua mọi linh kiện ở trạng thái tĩnh. Luôn chạy đầu tiên để xác nhận transistor nằm đúng vùng Saturation.'
        },
        {
          sym: '.dc',
          name: 'DC Sweep Analysis',
          unit: 'DC Sweep',
          desc: 'Quét một hoặc hai nguồn DC (như V<sub>DS</sub> và V<sub>GS</sub>) để vẽ họ đường đặc tuyến I<sub>D</sub>–V<sub>DS</sub> hoặc hàm truyền DC.'
        },
        {
          sym: '.ac',
          name: 'AC Small-Signal Analysis',
          unit: 'Freq Sweep',
          desc: 'Tuyến tính hóa mạch quanh điểm .op rồi quét tần số hình sin biên độ nhỏ để xuất đồ thị Bode (Gain, Phase, GBW, PM).'
        },
        {
          sym: '.tran',
          name: 'Transient Analysis',
          unit: 'Time Domain',
          desc: 'Mô phỏng đáp ứng theo thời gian thực để đo Slew Rate, Settling Time, overshoot, méo hài (THD) và swing.'
        },
        {
          sym: '.meas',
          name: 'Measurement Directive',
          unit: 'Post-process',
          desc: 'Tự động trích xuất chỉ số từ kết quả mô phỏng (Gain, GBW, PM, công suất) giúp chạy quét PVT hoặc tối ưu nhanh.'
        },
        {
          sym: 'V<sub>cm</sub>',
          name: 'Điện áp chế độ chung (Common-Mode)',
          unit: 'V',
          desc: 'Mức điện áp DC đặt lên hai ngõ vào vi sai (hoặc gate CS Amp) để thiết lập đúng điểm phân cực cho cặp transistor đầu vào.'
        }
      ]
    },

    utils: {
      title: 'Lý thuyết, Công thức &amp; Quy trình dự án — Converters &amp; Sign-off',
      badge: 'WORKFLOW & QA',
      badgeClass: 'tag-cyan',
      role:
        'Trong quá trình đọc spec, review mạch và báo cáo tiến độ Analog IC, kỹ sư liên tục phải quy đổi giữa <strong>dB ↔ V/V</strong>, ước lượng <strong>cực RC ký sinh</strong> và <strong>thời gian xác lập (settling time)</strong>. Bên cạnh đó, <strong>Sign-off Checklist</strong> giúp đảm bảo không bỏ sót bước xác minh nào (PVT Corners, Monte Carlo, DRC/LVS/PEX) trước khi chốt thiết kế.',
      formulas: [
        {
          expr: `τ = R · C &nbsp;&nbsp;|&nbsp;&nbsp; f<sub>c</sub> = ${frac('1', '2π · R · C')}`,
          note: 'Hằng số thời gian và tần số cắt −3 dB của mạng lọc RC bậc 1'
        },
        {
          expr: `A<sub>dB</sub>(V) = 20·log<sub>10</sub>(A<sub>v</sub>) &nbsp;&nbsp;|&nbsp;&nbsp; A<sub>dB</sub>(P) = 10·log<sub>10</sub>(A<sub>p</sub>)`,
          note: 'Quy đổi hệ số khuếch đại điện áp (20 log) và công suất (10 log)'
        },
        {
          expr: `t<sub>settle</sub> = N · τ = ${frac('ln(1 / ε)', '2π · BW')}`,
          note: 'Sai số ε = 0.1% → N ≈ 6.91 τ; sai số 0.01% (12-bit) → N ≈ 9.21 τ'
        }
      ],
      steps: [
        '<strong>Chốt Spec &amp; Architecture:</strong> Lập bảng thông số rõ ràng và tính tay ngân sách dòng trước khi mở EDA.',
        '<strong>Pre-Sim toàn diện:</strong> Lần lượt xác nhận .OP → .AC → .TRAN → .NOISE ở góc danh định (TT, 27°C).',
        '<strong>Stress Test PVT &amp; Mismatch:</strong> Chạy corners (TT/FF/SS/SF/FS), nhiệt độ (−40°C → 125°C), nguồn ±10% và Monte Carlo.',
        '<strong>Layout &amp; Post-Sim:</strong> Chỉ coi khối mạch là hoàn thành khi DRC/LVS clean và kết quả trích xuất ký sinh (PEX) vẫn đạt spec.'
      ],
      glossary: [
        {
          sym: 'τ = R·C',
          name: 'Hằng số thời gian (Time Constant)',
          unit: 'ns / µs / ms',
          desc: 'Thời gian để điện áp trên tụ nạp/xả được 63.2% bước nhảy. Dùng để ước lượng nhanh tốc độ đáp ứng quá độ.'
        },
        {
          sym: 'f<sub>c</sub>',
          name: 'Tần số cắt −3 dB (Cutoff Frequency)',
          unit: 'Hz / kHz / MHz',
          desc: 'Tần số tại đó biên độ đáp ứng giảm xuống 1/√2 (≈ 0.707, tức −3 dB) và lệch pha đúng −45°.'
        },
        {
          sym: 'dB (Decibel)',
          name: 'Đơn vị logarit tỷ số độ lợi',
          unit: 'dB',
          desc: 'Giúp nhân nhiều tầng khuếch đại thành phép cộng đơn giản và biểu diễn trực quan dải động rất lớn (vd 1000 V/V = 60 dB).'
        },
        {
          sym: 't<sub>settle</sub> &amp; ε',
          name: 'Thời gian xác lập &amp; Sai số cho phép',
          unit: 'ns &amp; %',
          desc: 'Thời gian ngõ ra đi vào và nằm gọn trong dải sai số ±ε quanh giá trị cuối. Đặc biệt quan trọng với Switched-Capacitor &amp; DAC/ADC.'
        },
        {
          sym: 'PVT Corners',
          name: 'Process – Voltage – Temperature',
          unit: 'TT / FF / SS / SF / FS',
          desc: 'Tổ hợp các điều kiện biên về công nghệ, điện áp nguồn và nhiệt độ mà mạch bắt buộc phải hoạt động đúng ngoài thực tế.'
        },
        {
          sym: 'DRC / LVS / PEX',
          name: 'Kiểm tra vật lý trước tapeout',
          unit: 'Sign-off',
          desc: '<strong>DRC</strong> kiểm luật hình học, <strong>LVS</strong> so khớp layout với schematic, <strong>PEX</strong> trích xuất R/C ký sinh để mô phỏng lại (post-sim).'
        }
      ]
    }
  };
})();
