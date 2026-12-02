# Hướng Dẫn Vị Trí Gắn Hình Ảnh — Xây Dựng & Sửa Chữa Minh Tâm

Tài liệu này dùng để chỉ dẫn cho AI / lập trình viên gắn đúng từng file ảnh vào đúng vị trí trên giao diện web (cả phiên bản **Máy tính** và **Di động**).

> **Lưu ý quan trọng về định dạng:** Toàn bộ ảnh đã được chuyển sang định dạng **`.webp`**. Trong bảng bên dưới chỉ nêu **tên file gốc** (không kèm đuôi mở rộng); khi gắn vào code, sử dụng `<tên_ảnh>.webp` theo cấu trúc thư mục ảnh của dự án (ví dụ: `./images/hero/hero_slide_1.webp` hoặc `./images/hero_slide_1.webp`).

---

## 1. Hero Slideshow (Banner đầu trang)

Hiển thị ở section đầu tiên ngay dưới Header (tỷ lệ khung `16:9` / `min-h-[440px] max-h-[600px]` trên desktop, `h-[225px]` trên mobile).

| Thứ tự / Vị trí | Tên ảnh | Mô tả (`alt`) |
| :--- | :--- | :--- |
| Slide 1 (Mặc định) | `hero_slide_1` | Đội ngũ kỹ sư và thợ Công Ty Xây Dựng Minh Tâm tại công trình thi công |
| Slide 2 | `hero_slide_2` | Kiến trúc nhà phố hoàn thiện bởi Công Ty Xây Dựng Minh Tâm |
| Slide 3 | `hero_slide_3` | Không gian nội thất hoàn thiện sạch đẹp sau cải tạo bởi Công Ty Xây Dựng Minh Tâm |
| Ảnh dự phòng (Hero) | `hero_renovation` | Công trình sửa chữa, cải tạo nhà ở dân dụng Minh Tâm (dùng làm ảnh dự phòng hoặc trang giới thiệu nếu cần) |

---

## 2. Section Dịch vụ thi công (`#dich-vu`)

### 2.1. Nhóm 6 dịch vụ chính (tỷ lệ `aspect-video` / `16:9`)

| Tên thẻ dịch vụ trên web | Tên ảnh | Mô tả (`alt`) |
| :--- | :--- | :--- |
| Xây mới & nâng cấp nhà cấp 4, gác lửng | `service_single_story_house` | Xây mới và nâng cấp nhà cấp 4 có gác lửng |
| Cải tạo mặt tiền, chống thấm dột & ốp lát | `service_waterproofing_tiling` | Cải tạo mặt tiền, chống thấm dột và ốp lát gạch |
| Sơn sửa làm mới nhà cũ trọn gói | `service_painting_renovation` | Sơn sửa làm mới nhà cũ trọn gói |
| Thi công nhà phố, nâng tầng & mở rộng diện tích | `service_floor_extension` | Thi công nhà phố, nâng tầng và mở rộng diện tích |
| Cải tạo phòng bếp & nhà vệ sinh trọn gói | `service_kitchen_bathroom` | Cải tạo phòng bếp và nhà vệ sinh trọn gói |
| Gia cố kết cấu, xử lý lún nứt & cấy thép | `service_structural_reinforcement` | Gia cố kết cấu, xử lý lún nứt và cấy thép |

### 2.2. Nhóm 6 dịch vụ phụ trợ (tỷ lệ `aspect-[4/3]`)

| Tên thẻ dịch vụ trên web | Tên ảnh | Mô tả (`alt`) |
| :--- | :--- | :--- |
| Thi công & sửa chữa điện nước dân dụng | `service_electrical_plumbing` | Thi công và sửa chữa điện nước dân dụng |
| Đập phá, thu gom & vận chuyển xà bần | `service_debris_removal` | Đập phá, thu gom và vận chuyển xà bần |
| Đóng trần thạch cao & vách ngăn phòng | `service_drywall_ceiling` | Đóng trần thạch cao và vách ngăn phòng |
| Lắp đặt cửa nhôm Xingfa, lan can & mái tôn | `service_aluminum_glass_roofing` | Lắp đặt cửa nhôm Xingfa, lan can và mái tôn |
| Lắp đặt bồn nước & máy nước nóng NLMT | `service_water_tank_solar` | Lắp đặt bồn nước và máy nước nóng năng lượng mặt trời |
| Vệ sinh công nghiệp sau xây dựng | `service_post_construction_cleaning` | Vệ sinh công nghiệp sau xây dựng trước khi bàn giao |

---

## 3. Section Công trình đã hoàn thiện thực tế (`#cong-trinh`)

Hiển thị dưới dạng carousel / slider các dự án tiêu biểu (tỷ lệ `aspect-[4/3]`).

| STT | Tên công trình trên web | Tên ảnh | Mô tả (`alt`) |
| :-: | :--- | :--- | :--- |
| 01 | Cải tạo nhà cấp 4 — 55m² (Quận Bình Tân) | `project_binh_tan_55m2` | Cải tạo nhà cấp 4 55m2 tại Quận Bình Tân |
| 02 | Chống thấm & cải tạo mặt tiền — 42m² (Gò Vấp) | `project_go_vap_facade` | Chống thấm và cải tạo mặt tiền 42m2 tại Gò Vấp |
| 03 | Thi công gác lửng & hoàn thiện — 36m² (Thủ Đức) | `project_thu_duc_mezzanine` | Thi công gác lửng 36m2 tại Thủ Đức |
| 04 | Xây mới nhà cấp 4 — 65m² (Bình Chánh) | `project_binh_chanh_house` | Xây mới nhà cấp 4 65m2 tại Bình Chánh |
| 05 | Sơn sửa toàn bộ nhà phố 2 tầng (Tân Phú) | `project_tan_phu_painting` | Sơn sửa toàn bộ nhà phố 2 tầng tại Tân Phú |
| 06 | Chống thấm & lát lại sân thượng (Quận 12) | `project_district12_rooftop` | Chống thấm và lát lại sân thượng tại Quận 12 |
| 07 | Cải tạo hệ thống điện nước nhà 3 tầng (Tân Bình) | `project_tan_binh_mep` | Cải tạo hệ thống điện nước nhà 3 tầng tại Tân Bình |
| 08 | Đóng trần thạch cao & vách ngăn (Quận 7) | `project_district7_drywall` | Đóng trần thạch cao và vách ngăn tại Quận 7 |
| 09 | Tháo dỡ mặt bằng & vận chuyển xà bần (Phú Nhuận) | `project_phu_nhuan_demolition` | Tháo dỡ mặt bằng và vận chuyển xà bần tại Phú Nhuận |
| 10 | Cải tạo phòng bếp & khu vệ sinh (Quận 8) | `project_district8_kitchen_bath` | Cải tạo phòng bếp và khu vệ sinh tại Quận 8 |
| 11 | Hoàn thiện căn hộ dịch vụ 4 phòng (Bình Thạnh) | `project_binh_thanh_rental` | Hoàn thiện căn hộ dịch vụ 4 phòng tại Bình Thạnh |

---

## 4. Quy tắc gợi ý cho AI khi build web

1. **Định dạng & đường dẫn:** Luôn dùng đuôi `.webp` cho toàn bộ 27 ảnh trên (ví dụ: `<tên_ảnh>.webp`) và dùng đường dẫn tương đối (`./images/...`).
2. **Tối ưu hiển thị:** Đặt `loading="eager"` cho `hero_slide_1` và `loading="lazy"` cho các ảnh ở section Dịch vụ và Công trình bên dưới.
3. **Giữ tỷ lệ khung ảnh:** Sử dụng `object-cover w-full h-full` bên trong container đúng tỷ lệ (`16:9` cho nhóm 6 dịch vụ chính, `4:3` cho nhóm 6 dịch vụ phụ trợ và 11 công trình) để ảnh không bị méo hoặc cắt lệch.
