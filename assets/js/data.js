/**
 * Structured content data for Xây Dựng & Sửa Chữa Minh Tâm (NK làm web Demo).
 * Separated into a standalone module so it can be reused directly when
 * expanding this static site into React or Next.js in the future.
 */
window.MINH_TAM_DATA = {
  heroFallbackImage: './images/hero_renovation.webp',
  heroSlides: [
    {
      id: 'slide-1',
      imageSrc: './images/hero_slide_1.webp',
      alt: 'Đội ngũ kỹ sư và thợ Công Ty Xây Dựng Minh Tâm tại công trình thi công',
      caption: 'Kỹ sư giám sát trực tiếp tại công trình — Khảo sát & nghiệm thu chuẩn xác',
    },
    {
      id: 'slide-2',
      imageSrc: './images/hero_slide_2.webp',
      alt: 'Kiến trúc nhà phố hoàn thiện bởi Công Ty Xây Dựng Minh Tâm',
      caption: 'Cải tạo mặt tiền & xây dựng nhà phố đồng bộ kiến trúc tại TP.HCM',
    },
    {
      id: 'slide-3',
      imageSrc: './images/hero_slide_3.webp',
      alt: 'Không gian nội thất hoàn thiện sạch đẹp sau cải tạo bởi Công Ty Xây Dựng Minh Tâm',
      caption: 'Không gian nội thất hoàn thiện tinh tươm — Bàn giao đúng tiến độ',
    },
  ],
  credentialStats: [
    { id: 'years', target: 10, suffix: '+ Năm', label: 'Kinh nghiệm thi công dân dụng' },
    { id: 'projects', target: 350, suffix: '+', label: 'Công trình đã bàn giao' },
    { id: 'transparency', target: 100, suffix: '%', label: 'Minh bạch dự toán chi tiết' },
    { id: 'warranty', target: 24, suffix: ' Tháng', label: 'Bảo hành kết cấu & chống thấm' },
  ],
  servicesGroupA: [
    {
      id: 'a1',
      title: 'Xây mới & nâng cấp nhà cấp 4, gác lửng',
      quoteCategory: 'Xây nhà cấp 4',
      imageSrc: './images/service_single_story_house.webp',
      imageAlt: 'Xây mới và nâng cấp nhà cấp 4 có gác lửng',
    },
    {
      id: 'a2',
      title: 'Cải tạo mặt tiền, chống thấm dột, ốp lát gạch',
      quoteCategory: 'Sửa chữa cải tạo',
      imageSrc: './images/service_waterproofing_tiling.webp',
      imageAlt: 'Cải tạo mặt tiền, chống thấm dột và ốp lát gạch',
    },
    {
      id: 'a3',
      title: 'Sơn sửa làm mới nhà cũ trọn gói',
      quoteCategory: 'Sửa chữa cải tạo',
      imageSrc: './images/service_painting_renovation.webp',
      imageAlt: 'Sơn sửa làm mới nhà cũ trọn gói',
    },
    {
      id: 'a4',
      title: 'Thi công nhà phố, nâng tầng & mở rộng',
      quoteCategory: 'Sửa chữa cải tạo',
      imageSrc: './images/service_floor_extension.webp',
      imageAlt: 'Thi công nhà phố, nâng tầng và mở rộng diện tích',
    },
    {
      id: 'a5',
      title: 'Cải tạo phòng bếp & nhà vệ sinh',
      quoteCategory: 'Sửa chữa cải tạo',
      imageSrc: './images/service_kitchen_bathroom.webp',
      imageAlt: 'Cải tạo phòng bếp và nhà vệ sinh trọn gói',
    },
    {
      id: 'a6',
      title: 'Gia cố kết cấu & xử lý lún nứt',
      quoteCategory: 'Sửa chữa cải tạo',
      imageSrc: './images/service_structural_reinforcement.webp',
      imageAlt: 'Gia cố kết cấu, xử lý lún nứt và cấy thép',
    },
  ],
  servicesGroupB: [
    {
      id: 'b1',
      title: 'Thi công, sửa chữa điện nước dân dụng',
      quoteCategory: 'Điện nước',
      imageSrc: './images/service_electrical_plumbing.webp',
      imageAlt: 'Thi công và sửa chữa điện nước dân dụng',
    },
    {
      id: 'b2',
      title: 'Đập phá, thu gom & chở xà bần',
      quoteCategory: 'Dọn xà bần',
      imageSrc: './images/service_debris_removal.webp',
      imageAlt: 'Đập phá, thu gom và vận chuyển xà bần',
    },
    {
      id: 'b3',
      title: 'Đóng trần thạch cao, vách ngăn phòng',
      quoteCategory: 'Sửa chữa cải tạo',
      imageSrc: './images/service_drywall_ceiling.webp',
      imageAlt: 'Đóng trần thạch cao và vách ngăn phòng',
    },
    {
      id: 'b4',
      title: 'Cửa nhôm kính, lan can & mái tôn',
      quoteCategory: 'Sửa chữa cải tạo',
      imageSrc: './images/service_aluminum_glass_roofing.webp',
      imageAlt: 'Lắp đặt cửa nhôm Xingfa, lan can và mái tôn',
    },
    {
      id: 'b5',
      title: 'Bồn nước & năng lượng mặt trời',
      quoteCategory: 'Điện nước',
      imageSrc: './images/service_water_tank_solar.webp',
      imageAlt: 'Lắp đặt bồn nước và máy nước nóng năng lượng mặt trời',
    },
    {
      id: 'b6',
      title: 'Vệ sinh công nghiệp sau xây dựng',
      quoteCategory: 'Dọn xà bần',
      imageSrc: './images/service_post_construction_cleaning.webp',
      imageAlt: 'Vệ sinh công nghiệp sau xây dựng trước khi bàn giao',
    },
  ],
  completedProjectsCount: 11,
};
