# 2ThinhLe.dev — Personal Engineering Hub

Trang web cá nhân & không gian kỹ thuật của **Lê Hải Thịnh (2ThinhLe)** — sinh viên ngành Kỹ thuật máy tính, **UET-VNU (2025–2026)**, định hướng **Analog IC / Analog CMOS Design** (CLB **UETChip+**), **Embedded Linux / Edge AI** và hệ thống phần mềm.

Trang web được thiết kế theo kiến trúc **tĩnh đa trang (multi-page static)** tối ưu cho **GitHub Pages**, không cần bước build phức tạp, dễ bảo trì và mở rộng lâu dài.

## Cấu trúc thư mục

```text
├── index.html                  # Trang chủ: Hero, signal card, 3 trụ cột & dự án nổi bật
├── about.html                  # Giới thiệu, nền tảng, lộ trình phát triển & phương pháp học
├── projects.html               # Dự án & Lab Notebook (lọc theo danh mục + modal chi tiết)
├── tools.html                  # Analog IC Design Lab — phòng lab tính toán & phân tích mạch CMOS
├── contact.html                # Liên hệ & chủ đề kết nối
├── Context.md                  # Ngữ cảnh dự án & định hướng cập nhật
└── assets/
    ├── css/
    │   ├── tokens.css          # Design tokens (màu sắc, font, bo góc, dark/light theme)
    │   └── main.css            # Stylesheet dùng chung cho toàn bộ trang
    └── js/
        ├── data/
        │   └── site-data.js    # Nguồn dữ liệu duy nhất (Single Source of Truth)
        ├── core/
        │   └── layout.js       # Header, Mobile Nav, Footer, Theme Toggle, Toast, Scroll Reveal
        └── pages/
            ├── home.js
            ├── about.js
            ├── projects.js
            ├── tools.js
            └── contact.js
```

## Cách cập nhật nội dung nhanh

Mọi dữ liệu hiển thị đều tập trung trong **[`assets/js/data/site-data.js`](assets/js/data/site-data.js)**:
- **Đổi thông tin cá nhân / email / GitHub:** chỉnh object `profile`.
- **Thêm dự án hoặc bài lab LTspice mới:** thêm một phần tử vào mảng `projects`.
- **Cập nhật lộ trình học tập:** chỉnh mảng `roadmap`.
- **Thêm sách / công cụ EDA:** chỉnh mảng `resources`.
- **Thêm trang mới:** tạo file `.html` mới theo mẫu có sẵn và thêm 1 dòng vào mảng `nav`.

## Cách tùy biến giao diện

Toàn bộ màu sắc, font chữ, hiệu ứng ánh sáng và bo góc nằm trong **[`assets/css/tokens.css`](assets/css/tokens.css)**. Sửa biến CSS trong `:root` (chế độ sáng) hoặc `.dark` (chế độ tối) sẽ áp dụng đồng bộ lên toàn bộ 5 trang.
