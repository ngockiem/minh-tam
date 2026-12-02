# Xây Dựng & Sửa Chữa Minh Tâm — Static Demo Website

<div align="center">

<img src="./images/NK.svg" alt="NK làm web" width="84" />

**Sản phẩm trang web mẫu (Demo) của NK làm web** · **Demo Product by NK làm web**

[![Static Site](https://img.shields.io/badge/Static%20Site-HTML%20%7C%20CSS%20%7C%20JS-1e3a8a?style=flat-square)](./index.html)
[![Zero Build](https://img.shields.io/badge/Deploy-Zero%20Build%20Required-15803D?style=flat-square)](#-triển-khai-deploy-không-cần-build)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Ready-EA580C?style=flat-square)](#-triển-khai-deploy-không-cần-build)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare%20Pages-Ready-F38020?style=flat-square)](#-triển-khai-deploy-không-cần-build)

[Tiếng Việt](#-tiếng-việt) · [English](#-english)

</div>

---

> ### ⚠️ Lưu Ý Quan Trọng / Important Disclaimer
>
> **Tiếng Việt:** Đây là **trang web mẫu (demo)** — toàn bộ tên thương hiệu giả định, số liệu, bảng giá và thông tin liên hệ đều không có thực. Sản phẩm được thiết kế và phát triển bởi **NK làm web**.
>
> **English:** This is a **demo website** — all brand names, figures, pricing tables, testimonials, and contact details are fictional sample data. This demo product is designed and built by **NK làm web**.

---

## 🇻🇳 Tiếng Việt

### Giới thiệu dự án

Trang landing page mẫu cho lĩnh vực **xây dựng dân dụng, sửa chữa – cải tạo nhà ở và giải pháp kỹ thuật điện nước**. Dự án được tổ chức theo kiến trúc **Static Site thuần (HTML / CSS / Vanilla JS)** để có thể triển khai trực tiếp lên **GitHub Pages** hoặc **Cloudflare Pages** mà **không cần bước build**, đồng thời tách sẵn dữ liệu và style để dễ dàng nâng cấp lên **React** hoặc **Next.js** về sau.

### Tính năng chính

- **Dải thông báo Demo (`.demo-notice`)**: Hiển thị cố định trên cùng kèm logo `NK.svg` giúp người xem nhận biết đây là sản phẩm mẫu của **NK làm web**.
- **Header ghim (`sticky`) & Menu di động**: Tự động đánh dấu mục đang xem theo vị trí cuộn trang và hỗ trợ menu xổ xuống trên điện thoại.
- **Hero Slideshow & Bộ đếm năng lực**: Trình chiếu 3 ảnh công trình thực tế (tự động chuyển cảnh, tạm dừng khi rê chuột) kết hợp hiệu ứng đếm số khi cuộn tới.
- **12 Hạng mục dịch vụ (Nhóm A `16:9` & Nhóm B `4:3`)**: Bấm vào bất kỳ thẻ dịch vụ nào để tự động chọn hạng mục và điền sẵn ghi chú vào biểu mẫu báo giá.
- **Carousel 11 Công trình thực tế**: Hiển thị 3 thẻ trên máy tính / 1 thẻ trên di động, kèm bảng bóc tách chi phí mẫu.
- **Bảng giá tham khảo minh bạch**: Bộ lọc tương tác theo nhóm hạng mục (*Tất cả*, *Xây thô & Cải tạo*, *Sơn & Chống thấm*, *Điện nước & Xà bần*) và bảng tối giản riêng cho di động.
- **Quy trình 4 bước, Đánh giá 5 sao & Form đặt lịch khảo sát**: Kiểm tra định dạng số điện thoại Việt Nam, hiển thị thẻ xác nhận ngay trên trang cùng cụm nút liên hệ nhanh (*Lên đầu trang*, *Zalo*, *Gọi ngay*).

### Cấu trúc thư mục

```text
.
├── index.html                  # Trang tĩnh chính (entry cho GitHub Pages / Cloudflare Pages)
├── README.md                   # Tài liệu dự án hiển thị trên GitHub (VN & EN)
├── assets/
│   ├── css/
│   │   ├── site.css            # CSS đã biên dịch sẵn — chạy ngay không cần build
│   │   └── tailwind.input.css  # Nguồn Tailwind CSS v4 (@theme & style tùy chỉnh)
│   └── js/
│       ├── data.js             # Dữ liệu tách riêng (sẵn sàng chuyển sang React / Next.js)
│       └── site.js             # Logic tương tác thuần JS (slider, carousel, filter, form)
└── images/                     # 27 ảnh công trình/dịch vụ (.webp) & logo NK.svg
```

### 🚀 Triển khai (Deploy) không cần build

Dự án dùng đường dẫn tương đối (`./assets/...`, `./images/...`) nên hoạt động trực tiếp trên mọi dịch vụ lưu trữ tĩnh:

1. **GitHub Pages**
   - Vào **Settings → Pages** trong repository GitHub.
   - Ở mục **Build and deployment → Source**, chọn **Deploy from a branch**.
   - Chọn nhánh `main` (hoặc nhánh mặc định) và thư mục `/ (root)`, sau đó bấm **Save**.
2. **Cloudflare Pages**
   - Kết nối repository GitHub với Cloudflare Pages.
   - Để trống **Build command** (không nhập lệnh build).
   - Đặt **Build output directory** là `/` (hoặc `.`).
   - Bấm **Save and Deploy**.

### 🔄 Định hướng mở rộng sang React / Next.js

- **Dữ liệu (`assets/js/data.js`)**: Toàn bộ mảng dữ liệu (`heroSlides`, `credentialStats`, `servicesGroupA`, `servicesGroupB`, `completedProjectsCount`) đã được tách riêng, dễ dàng chuyển thành `data/*.ts` hoặc fetch từ CMS/API trong React hoặc Next.js.
- **Giao diện (`assets/css/tailwind.input.css`)**: Đã định nghĩa sẵn `@theme` của Tailwind CSS v4 (bảng màu, font chữ, hiệu ứng) để tái sử dụng trực tiếp trong dự án Vite + React hoặc Next.js App Router.
- **HTML phân vùng rõ ràng**: Mỗi `<section id="...">` trong `index.html` tương ứng trực tiếp với một component độc lập (`Header`, `HeroSection`, `ServicesSection`, `ProjectsCarousel`, `PricingSection`, `ProcessAndReviews`, `QuoteContactSection`, `Footer`).

---

## 🇬🇧 English

### Project Overview

A responsive **static demo landing page** for **residential construction, home renovation, and MEP (electrical & plumbing) contracting services**. Built as a **zero-build static website (HTML / CSS / Vanilla JS)** so it can be deployed directly to **GitHub Pages** or **Cloudflare Pages** with no build pipeline, while keeping data and styles cleanly separated for seamless future expansion into **React** or **Next.js**.

### Key Features

- **Top Demo Notice (`.demo-notice`)**: Prominent banner with the `NK.svg` logo clearly identifying this page as a demo product by **NK làm web**.
- **Sticky Header & Mobile Drawer**: Scroll-spy active indicators on desktop and a responsive slide-down navigation drawer on mobile.
- **Hero Slideshow & Animated Stats**: 3-slide showcase (auto-play, pause on hover) paired with IntersectionObserver count-up credential stats.
- **12 Service Cards (Group A `16:9` & Group B `4:3`)**: Clicking any service card pre-selects its category and pre-fills the quote form note.
- **11 Completed Projects Carousel**: Responsive 3-card desktop / 1-card mobile slider with itemized sample cost tables.
- **Transparent Reference Pricing Table**: Interactive category filter tabs and a compact mobile table layout.
- **4-Step Workflow, Testimonials & Quote Form**: Client-side Vietnamese phone validation, animated confirmation card, and scroll-triggered floating quick actions.

### Folder Structure

```text
.
├── index.html                  # Main static entry point (GitHub Pages / Cloudflare Pages)
├── README.md                   # Bilingual GitHub documentation
├── assets/
│   ├── css/
│   │   ├── site.css            # Pre-compiled production CSS — zero build required
│   │   └── tailwind.input.css  # Tailwind CSS v4 source (@theme tokens & custom rules)
│   └── js/
│       ├── data.js             # Structured data module (ready for React / Next.js)
│       └── site.js             # Vanilla JS interactivity (slider, carousel, filters, form)
└── images/                     # 27 .webp construction/project images & NK.svg logo
```

### 🚀 Zero-Build Deployment

All assets use relative paths (`./assets/...`, `./images/...`) and work out-of-the-box:

1. **GitHub Pages**: Go to **Settings → Pages → Source: Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
2. **Cloudflare Pages**: Connect your GitHub repository, leave **Build command** empty, set **Build output directory** to `/` (or `.`), and deploy.

### 🔄 Future Expansion to React / Next.js

- Move structured content from `assets/js/data.js` into TypeScript data modules or CMS/API endpoints.
- Reuse `assets/css/tailwind.input.css` directly with Tailwind v4 in Vite + React or Next.js.
- Map each `<section id="...">` in `index.html` cleanly into modular React/Next.js components.

---

<div align="center">
  <strong>Sản phẩm demo của NK làm web · Demo product by NK làm web</strong>
</div>
