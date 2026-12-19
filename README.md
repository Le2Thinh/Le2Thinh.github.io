# Hthinh.dev — Personal Engineering Hub

Trang web cá nhân & không gian kỹ thuật của **Lê Hải Thịnh (Hthinh)** — định hướng **Analog / Mixed-Signal IC Design**, **Embedded Linux** và **Systems Engineering**.

Trang web được thiết kế theo kiến trúc **tĩnh đa trang (multi-page static)** tối ưu cho **GitHub Pages**, không cần bước build phức tạp, dễ bảo trì và mở rộng lâu dài.

## Cấu trúc thư mục

```text
├── index.html                  # Trang chủ: Hero, signal card, 3 trụ cột, dự án & ghi chú nổi bật
├── about.html                  # Giới thiệu, nền tảng, lộ trình phát triển & phương pháp học
├── projects.html               # Dự án & Lab Notebook (lọc theo danh mục + modal chi tiết)
├── notes.html                  # Knowledge Base / Cornell Notes (lọc + tìm kiếm + modal đọc)
├── tools.html                  # Công cụ tính nhanh Analog IC (RC, dB, MOSFET) & tài nguyên EDA
├── contact.html                # Liên hệ & chủ đề kết nối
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
            ├── notes.js
            ├── tools.js
            └── contact.js
```

## Cách cập nhật nội dung nhanh

Mọi dữ liệu hiển thị đều tập trung trong **[`assets/js/data/site-data.js`](assets/js/data/site-data.js)**:
- **Đổi thông tin cá nhân / email / GitHub:** chỉnh object `profile`.
- **Thêm dự án hoặc bài lab LTspice mới:** thêm một phần tử vào mảng `projects`.
- **Thêm ghi chú Cornell Notes mới:** thêm một phần tử vào mảng `notes`.
- **Cập nhật lộ trình học tập:** chỉnh mảng `roadmap`.
- **Thêm sách / công cụ EDA:** chỉnh mảng `resources`.
- **Thêm trang mới:** tạo file `.html` mới theo mẫu có sẵn và thêm 1 dòng vào mảng `nav`.

## Cách tùy biến giao diện

Toàn bộ màu sắc, font chữ, hiệu ứng ánh sáng và bo góc nằm trong **[`assets/css/tokens.css`](assets/css/tokens.css)**. Sửa biến CSS trong `:root` (chế độ sáng) hoặc `.dark` (chế độ tối) sẽ áp dụng đồng bộ lên toàn bộ 6 trang.
