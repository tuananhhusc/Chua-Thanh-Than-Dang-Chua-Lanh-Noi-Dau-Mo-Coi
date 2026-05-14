# Chúa Thánh Thần Đấng Chữa Lành Nỗi Đau Mồ Côi — Đấng Chữa Lành Nỗi Đau Mồ Côi

[![Next.js](https://img.shields.io/badge/Next.js-15+-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11+-purple?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

Nền tảng nghiên cứu thần học cao cấp, trình bày báo cáo chuyên sâu về vai trò của Chúa Thánh Thần trong việc chữa lành "nỗi đau mồ côi" bản thể luận của nhân loại. Dự án được thiết kế với tiêu chuẩn hàn lâm, mang tính thẩm mỹ Công giáo đương đại.

## 🏛️ Triết lý Thiết kế & Thẩm mỹ

Ứng dụng được xây dựng dựa trên hệ thống nhận diện **Catholic Academic Design System**:
- **Bảng màu:** Sự kết hợp giữa màu giấy da (Parchment), vàng kim (Gold), và đỏ thẫm (Crimson) tạo cảm giác trang trọng, uy quyền và cổ điển.
- **Typography:** Sử dụng các bộ font Serif (Cormorant Garamond, Lora) gợi nhắc đến các bản thảo cổ và tài liệu huấn quyền.
- **Trải nghiệm:** Tối giản, tập trung tuyệt đối vào nội dung (Distraction-free reading), mang lại không gian chiêm niệm cho người nghiên cứu.

## ✨ Tính năng Nổi bật

### 1. Hệ thống Điều hướng Scholarly Dock
Thanh điều khiển trung tâm (Unified Control Hub) tích hợp mọi công cụ cần thiết:
- **Tìm kiếm thông minh:** Tìm nhanh các chương mục và thuật ngữ thần học.
- **Tùy chỉnh giao diện:** Thay đổi font chữ, kích thước văn bản và chế độ màu nền (Light/Sepia/Dark).
- **Mục lục động:** Truy cập nhanh các phần của báo cáo mọi lúc.
- **Công cụ trích dẫn:** Tự động tạo định dạng trích dẫn học thuật chuyên nghiệp.

### 2. Trình đọc nội dung Chuyên sâu
- **Markdown Engine:** Hiển thị nội dung từ file `.md` với định dạng chuẩn học thuật.
- **Hệ thống Chú thích (Footnotes):** Chú thích động, hiển thị ngay tại chỗ khi di chuột hoặc chạm.
- **Khối trích dẫn Kinh Thánh:** Thiết kế riêng biệt cho lời Chúa và các bản văn quan trọng.
- **Bảng so sánh Thần học:** Trình bày dữ liệu đối chiếu đa chiều một cách minh bạch.

### 3. Hiệu ứng & Tương tác
- **Smooth Animations:** Sử dụng Framer Motion cho các chuyển cảnh mượt mà.
- **Sticky Progress:** Thanh tiến trình đọc (Scroll Progress) tinh tế phía trên cùng.
- **Responsive Design:** Tối ưu hóa trải nghiệm từ màn hình Desktop lớn đến thiết bị di động.

## 🛠️ Công nghệ Sử dụng

- **Framework:** Next.js 15+ (App Router)
- **Ngôn ngữ:** TypeScript
- **Styling:** CSS Modules & Styled JSX
- **Animation:** Framer Motion
- **Content:** React Markdown, Remark-GFM, Rehype-Raw
- **Deployment:** Tối ưu hóa cho Vercel hoặc GitHub Pages

## 📁 Cấu trúc Dự án

```text
src/
├── app/
│   ├── components/       # Các thành phần giao diện (Dock, Renderer, UI...)
│   ├── layout.tsx        # Cấu trúc khung của ứng dụng
│   └── page.tsx          # Trang chính xử lý dữ liệu báo cáo
├── data/                 # Chứa file nội dung nghiên cứu (Markdown)
├── styles/               # Biến CSS và thiết kế hệ thống (Theme)
└── public/               # Tài nguyên hình ảnh và font chữ
```

## 🚀 Hướng dẫn Cài đặt

1. **Clone dự án:**
   ```bash
   git clone [url-your-repo]
   ```

2. **Cài đặt thư viện:**
   ```bash
   npm install
   ```

3. **Chạy môi trường phát triển:**
   ```bash
   npm run dev
   ```

4. **Build sản phẩm:**
   ```bash
   npm run build
   ```

## 📖 Cập nhật Nội dung

Để cập nhật nội dung báo cáo nghiên cứu, bạn chỉ cần chỉnh sửa file `thanhthan.md` trong thư mục gốc. Hệ thống sẽ tự động phân tích (parse) mục lục và hiển thị nội dung mới với đầy đủ các định dạng định sẵn.

---

*Dự án được thực hiện với tâm tình tôn vinh Chúa Thánh Thần và phục vụ cộng đồng nghiên cứu Thần học.*
