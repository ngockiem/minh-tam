import uploadedImages from 'virtual:uploaded-images';

export interface HeroSlide {
  id: string;
  imageKey: string;
  imageSrc: string;
  alt: string;
  caption: string;
}

export interface CredentialStat {
  id: string;
  target: number;
  suffix: string;
  label: string;
  mobileLabel: string;
}

export interface ServiceItem {
  id: string;
  group: 'A' | 'B';
  title: string;
  description: string;
  icon: string;
  quoteCategory: string;
  imageKey: string;
  imageSrc?: string;
  imageAlt: string;
  diagramKey:
    | 'single-story'
    | 'waterproofing'
    | 'painting'
    | 'floor-extension'
    | 'kitchen-bath'
    | 'structural'
    | 'electrical-plumbing'
    | 'debris'
    | 'drywall'
    | 'aluminum-roof'
    | 'solar-tank'
    | 'cleaning';
}

export interface ProjectCostRow {
  item: string;
  amount: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  imageKey: string;
  imageSrc?: string;
  imageAlt: string;
  blueprintKey?:
    | 'binh-chanh-65'
    | 'tan-phu-90'
    | 'q12-rooftop-48'
    | 'tan-binh-mep'
    | 'q7-drywall-75'
    | 'phu-nhuan-demo'
    | 'q8-kitchen-bath'
    | 'binh-thanh-4rooms';
  areaLabel: string;
  locationLabel: string;
  rows: ProjectCostRow[];
  total: string;
}

export interface PricingRow {
  id: string;
  category: 'xay-dung' | 'hoan-thien' | 'ky-thuat';
  item: string;
  unit: string;
  notes: string;
  mobileSubtext: string;
  price: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  project: string;
}

function resolveUploadedImage(key: string, fallbackSrc?: string): string | undefined {
  return uploadedImages[key] ?? fallbackSrc;
}

export const HERO_FALLBACK_IMAGE = resolveUploadedImage('hero_renovation');

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    imageKey: 'hero_slide_1',
    imageSrc:
      resolveUploadedImage('hero_slide_1', '/src/assets/images/hero_site_engineers_1796213310611.jpg')!,
    alt: 'Đội ngũ kỹ sư và thợ Công Ty Xây Dựng Minh Tâm tại công trình thi công',
    caption: 'Kỹ sư giám sát trực tiếp tại công trình — Khảo sát & nghiệm thu chuẩn xác',
  },
  {
    id: 'slide-2',
    imageKey: 'hero_slide_2',
    imageSrc:
      resolveUploadedImage('hero_slide_2', '/src/assets/images/hero_modern_townhouse_1796213311224.jpg')!,
    alt: 'Kiến trúc nhà phố hoàn thiện bởi Công Ty Xây Dựng Minh Tâm',
    caption: 'Cải tạo mặt tiền & xây dựng nhà phố đồng bộ kiến trúc tại TP.HCM',
  },
  {
    id: 'slide-3',
    imageKey: 'hero_slide_3',
    imageSrc:
      resolveUploadedImage('hero_slide_3', '/src/assets/images/hero_renovated_interior_1796213312132.jpg')!,
    alt: 'Không gian nội thất hoàn thiện sạch đẹp sau cải tạo bởi Công Ty Xây Dựng Minh Tâm',
    caption: 'Không gian nội thất hoàn thiện tinh tươm — Bàn giao đúng tiến độ',
  },
];

export const CREDENTIAL_STATS: CredentialStat[] = [
  {
    id: 'years',
    target: 10,
    suffix: '+ Năm',
    label: 'Kinh nghiệm thi công dân dụng',
    mobileLabel: 'Kinh nghiệm thi công',
  },
  {
    id: 'projects',
    target: 350,
    suffix: '+',
    label: 'Công trình đã bàn giao',
    mobileLabel: 'Công trình bàn giao',
  },
  {
    id: 'transparency',
    target: 100,
    suffix: '%',
    label: 'Minh bạch dự toán chi tiết',
    mobileLabel: 'Minh bạch dự toán',
  },
  {
    id: 'warranty',
    target: 24,
    suffix: ' Tháng',
    label: 'Bảo hành kết cấu & chống thấm',
    mobileLabel: 'Bảo hành kết cấu',
  },
];

export const GROUP_A_SERVICES: ServiceItem[] = [
  {
    id: 'a1',
    group: 'A',
    title: 'Xây mới & nâng cấp nhà cấp 4, gác lửng',
    description:
      'Thi công phần thô và hoàn thiện nhà cấp 4, nâng nền chống ngập, làm gác lửng sắt hộp hoặc đổ giả chắc chắn.',
    icon: 'home_work',
    quoteCategory: 'Xây nhà cấp 4',
    imageKey: 'service_single_story_house',
    imageSrc: resolveUploadedImage('service_single_story_house'),
    imageAlt: 'Xây mới và nâng cấp nhà cấp 4 có gác lửng',
    diagramKey: 'single-story',
  },
  {
    id: 'a2',
    group: 'A',
    title: 'Cải tạo mặt tiền, chống thấm dột, ốp lát gạch',
    description:
      'Xử lý triệt để thấm sân thượng, nhà vệ sinh, tường ngoài; đục nền cũ và ốp lát gạch men, đá hoa cương thẳng đẹp.',
    icon: 'water_drop',
    quoteCategory: 'Sửa chữa cải tạo',
    imageKey: 'service_waterproofing_tiling',
    imageSrc: resolveUploadedImage('service_waterproofing_tiling'),
    imageAlt: 'Cải tạo mặt tiền, chống thấm dột và ốp lát gạch',
    diagramKey: 'waterproofing',
  },
  {
    id: 'a3',
    group: 'A',
    title: 'Sơn sửa làm mới nhà cũ trọn gói',
    description:
      'Cạo sủi tường bong tróc, dặm vá vết nứt, bả matit và lăn sơn nội ngoại thất chính hãng, che chắn đồ đạc kỹ lưỡng.',
    icon: 'format_paint',
    quoteCategory: 'Sửa chữa cải tạo',
    imageKey: 'service_painting_renovation',
    imageSrc: resolveUploadedImage('service_painting_renovation'),
    imageAlt: 'Sơn sửa làm mới nhà cũ trọn gói',
    diagramKey: 'painting',
  },
  {
    id: 'a4',
    group: 'A',
    title: 'Thi công nhà phố, nâng tầng & mở rộng',
    description:
      'Nâng tầng sàn giả hoặc đổ bê tông cốt thép, cơi nới phòng ngủ, ban công và hoàn thiện đồng bộ kiến trúc.',
    icon: 'domain',
    quoteCategory: 'Sửa chữa cải tạo',
    imageKey: 'service_floor_extension',
    imageSrc: resolveUploadedImage('service_floor_extension'),
    imageAlt: 'Thi công nhà phố, nâng tầng và mở rộng diện tích',
    diagramKey: 'floor-extension',
  },
  {
    id: 'a5',
    group: 'A',
    title: 'Cải tạo phòng bếp & nhà vệ sinh',
    description:
      'Xây bàn bếp đá hoa cương, thay ống thoát chống hôi, chống thấm sàn 3 lớp và lắp đặt thiết bị vệ sinh hoàn chỉnh.',
    icon: 'kitchen',
    quoteCategory: 'Sửa chữa cải tạo',
    imageKey: 'service_kitchen_bathroom',
    imageSrc: resolveUploadedImage('service_kitchen_bathroom'),
    imageAlt: 'Cải tạo phòng bếp và nhà vệ sinh trọn gói',
    diagramKey: 'kitchen-bath',
  },
  {
    id: 'a6',
    group: 'A',
    title: 'Gia cố kết cấu & xử lý lún nứt',
    description:
      'Khoan cấy thép bằng hóa chất chuyên dụng, gia cố cột dầm, xử lý nứt tường chịu lực an toàn và bền vững.',
    icon: 'foundation',
    quoteCategory: 'Sửa chữa cải tạo',
    imageKey: 'service_structural_reinforcement',
    imageSrc: resolveUploadedImage('service_structural_reinforcement'),
    imageAlt: 'Gia cố kết cấu, xử lý lún nứt và cấy thép',
    diagramKey: 'structural',
  },
];

export const GROUP_B_SERVICES: ServiceItem[] = [
  {
    id: 'b1',
    group: 'B',
    title: 'Thi công, sửa chữa điện nước dân dụng',
    description:
      'Đi lại dây điện âm/nổi, thay CB chống giật, hàn ống PPR, lắp bồn cầu, lavabo và máy bơm nước.',
    icon: 'electrical_services',
    quoteCategory: 'Điện nước',
    imageKey: 'service_electrical_plumbing',
    imageSrc: resolveUploadedImage('service_electrical_plumbing'),
    imageAlt: 'Thi công và sửa chữa điện nước dân dụng',
    diagramKey: 'electrical-plumbing',
  },
  {
    id: 'b2',
    group: 'B',
    title: 'Đập phá, thu gom & chở xà bần',
    description:
      'Đập tường ngăn, đục gạch nền, đóng bao gọn và chở xà bần bằng xe ba gác hoặc xe tải nhỏ sạch sẽ.',
    icon: 'local_shipping',
    quoteCategory: 'Dọn xà bần',
    imageKey: 'service_debris_removal',
    imageSrc: resolveUploadedImage('service_debris_removal'),
    imageAlt: 'Đập phá, thu gom và vận chuyển xà bần',
    diagramKey: 'debris',
  },
  {
    id: 'b3',
    group: 'B',
    title: 'Đóng trần thạch cao, vách ngăn phòng',
    description:
      'Làm trần phẳng, trần thả, vách ngăn thạch cao cách âm 2 mặt cho phòng ngủ, phòng trọ và văn phòng.',
    icon: 'grid_view',
    quoteCategory: 'Sửa chữa cải tạo',
    imageKey: 'service_drywall_ceiling',
    imageSrc: resolveUploadedImage('service_drywall_ceiling'),
    imageAlt: 'Đóng trần thạch cao và vách ngăn phòng',
    diagramKey: 'drywall',
  },
  {
    id: 'b4',
    group: 'B',
    title: 'Cửa nhôm kính, lan can & mái tôn',
    description:
      'Gia công lắp đặt cửa nhôm Xingfa, vách kính cường lực, lan can sắt hộp và lợp mái tôn cách nhiệt.',
    icon: 'door_sliding',
    quoteCategory: 'Sửa chữa cải tạo',
    imageKey: 'service_aluminum_glass_roofing',
    imageSrc: resolveUploadedImage('service_aluminum_glass_roofing'),
    imageAlt: 'Lắp đặt cửa nhôm Xingfa, lan can và mái tôn',
    diagramKey: 'aluminum-roof',
  },
  {
    id: 'b5',
    group: 'B',
    title: 'Bồn nước & năng lượng mặt trời',
    description:
      'Hàn chân đế sắt V, lắp đặt bồn nước inox, máy nước nóng năng lượng mặt trời và đi ống chịu nhiệt.',
    icon: 'solar_power',
    quoteCategory: 'Điện nước',
    imageKey: 'service_water_tank_solar',
    imageSrc: resolveUploadedImage('service_water_tank_solar'),
    imageAlt: 'Lắp đặt bồn nước và máy nước nóng năng lượng mặt trời',
    diagramKey: 'solar-tank',
  },
  {
    id: 'b6',
    group: 'B',
    title: 'Vệ sinh công nghiệp sau xây dựng',
    description:
      'Tẩy rửa vết sơn, xi măng trên gạch và kính, lau dọn toàn bộ phòng ốc sạch tinh tươm trước khi dọn vào ở.',
    icon: 'cleaning_services',
    quoteCategory: 'Dọn xà bần',
    imageKey: 'service_post_construction_cleaning',
    imageSrc: resolveUploadedImage('service_post_construction_cleaning'),
    imageAlt: 'Vệ sinh công nghiệp sau xây dựng trước khi bàn giao',
    diagramKey: 'cleaning',
  },
];

export const COMPLETED_PROJECTS: ProjectItem[] = [
  {
    id: 'p1',
    title: 'Cải tạo nhà cấp 4 – 55m² (Bình Tân)',
    description: 'Nâng nền chống ngập, đi lại điện nước âm tường và hoàn thiện nội thất cơ bản.',
    imageKey: 'project_binh_tan_55m2',
    imageSrc: resolveUploadedImage(
      'project_binh_tan_55m2',
      '/src/assets/images/project_binh_tan_house_1796213311765.jpg',
    ),
    imageAlt: 'Cải tạo nhà cấp 4 55m2 tại Quận Bình Tân',
    areaLabel: '55m²',
    locationLabel: 'Quận Bình Tân',
    rows: [
      { item: 'Phần thô & nâng nền 25cm', amount: '42.000.000đ' },
      { item: 'Lát gạch, điện nước & sơn', amount: '53.000.000đ' },
    ],
    total: '95.000.000đ',
  },
  {
    id: 'p2',
    title: 'Chống thấm & mặt tiền – 42m² (Gò Vấp)',
    description: 'Xử lý thấm dột sân thượng triệt để và làm mới toàn bộ mặt tiền nhà phố.',
    imageKey: 'project_go_vap_facade',
    imageSrc: resolveUploadedImage(
      'project_go_vap_facade',
      '/src/assets/images/project_go_vap_waterproof_1796213312988.jpg',
    ),
    imageAlt: 'Chống thấm và cải tạo mặt tiền 42m2 tại Gò Vấp',
    areaLabel: '42m²',
    locationLabel: 'Quận Gò Vấp',
    rows: [
      { item: 'Chống thấm Sika sân thượng', amount: '18.000.000đ' },
      { item: 'Ốp gạch & sơn mặt tiền', amount: '30.000.000đ' },
    ],
    total: '48.000.000đ',
  },
  {
    id: 'p3',
    title: 'Làm gác lửng & sơn sửa – 36m² (Thủ Đức)',
    description: 'Mở rộng thêm không gian sinh hoạt với kết cấu thép hộp chịu lực nhẹ và bền.',
    imageKey: 'project_thu_duc_mezzanine',
    imageSrc: resolveUploadedImage(
      'project_thu_duc_mezzanine',
      '/src/assets/images/project_thu_duc_mezzanine_1796213313833.jpg',
    ),
    imageAlt: 'Thi công gác lửng 36m2 tại Thủ Đức',
    areaLabel: '36m²',
    locationLabel: 'TP. Thủ Đức',
    rows: [
      { item: 'Khung thép & tấm Cemboard', amount: '44.000.000đ' },
      { item: 'Cầu thang, trần & sơn nước', amount: '24.000.000đ' },
    ],
    total: '68.000.000đ',
  },
  {
    id: 'p4',
    title: 'Xây mới nhà cấp 4 – 65m² (Bình Chánh)',
    description: 'Thi công trọn gói chìa khóa trao tay cho gia đình 4 người gồm 2 phòng ngủ.',
    imageKey: 'project_binh_chanh_house',
    imageSrc: resolveUploadedImage('project_binh_chanh_house'),
    imageAlt: 'Xây mới nhà cấp 4 65m2 tại Bình Chánh',
    blueprintKey: 'binh-chanh-65',
    areaLabel: '65m²',
    locationLabel: 'Bình Chánh',
    rows: [
      { item: 'Móng băng & xây thô', amount: '208.000.000đ' },
      { item: 'Mái tôn, gạch, cửa & sơn', amount: '112.000.000đ' },
    ],
    total: '320.000.000đ',
  },
  {
    id: 'p5',
    title: 'Sơn sửa nhà phố 2 tầng – 90m² (Tân Phú)',
    description: 'Cạo bỏ lớp sơn cũ bong tróc, xử lý vết nứt chân chim và sơn lại toàn bộ nhà.',
    imageKey: 'project_tan_phu_painting',
    imageSrc: resolveUploadedImage('project_tan_phu_painting'),
    imageAlt: 'Sơn sửa toàn bộ nhà phố 2 tầng tại Tân Phú',
    blueprintKey: 'tan-phu-90',
    areaLabel: '90m²',
    locationLabel: 'Quận Tân Phú',
    rows: [
      { item: 'Xử lý nứt & bả matit', amount: '14.000.000đ' },
      { item: 'Sơn lót & 2 lớp Dulux', amount: '24.000.000đ' },
    ],
    total: '38.000.000đ',
  },
  {
    id: 'p6',
    title: 'Chống thấm sân thượng – 48m² (Quận 12)',
    description: 'Khắc phục tình trạng thấm dột trần tầng trên, thử nước 48 giờ trước khi lát gạch.',
    imageKey: 'project_district12_rooftop',
    imageSrc: resolveUploadedImage('project_district12_rooftop'),
    imageAlt: 'Chống thấm và lát lại sân thượng tại Quận 12',
    blueprintKey: 'q12-rooftop-48',
    areaLabel: '48m²',
    locationLabel: 'Quận 12',
    rows: [
      { item: 'Đục nền & xử lý cổ ống', amount: '9.000.000đ' },
      { item: 'Chống thấm 3 lớp & lát gạch', amount: '19.000.000đ' },
    ],
    total: '28.000.000đ',
  },
  {
    id: 'p7',
    title: 'Cải tạo điện nước 3 tầng (Tân Bình)',
    description: 'Thay thế đường dây tải cũ quá tải và nâng cấp hệ thống cấp thoát nước 3 toilet.',
    imageKey: 'project_tan_binh_mep',
    imageSrc: resolveUploadedImage('project_tan_binh_mep'),
    imageAlt: 'Cải tạo hệ thống điện nước nhà 3 tầng tại Tân Bình',
    blueprintKey: 'tan-binh-mep',
    areaLabel: '3 Tầng',
    locationLabel: 'Quận Tân Bình',
    rows: [
      { item: 'Tủ điện tổng & dây Cadivi', amount: '16.000.000đ' },
      { item: 'Ống PPR & thiết bị 3 toilet', amount: '19.000.000đ' },
    ],
    total: '35.000.000đ',
  },
  {
    id: 'p8',
    title: 'Trần thạch cao & vách ngăn – 75m² (Quận 7)',
    description: 'Thi công trần giật cấp phòng khách và chia thêm 2 phòng ngủ cách âm bông thủy tinh.',
    imageKey: 'project_district7_drywall',
    imageSrc: resolveUploadedImage('project_district7_drywall'),
    imageAlt: 'Đóng trần thạch cao và vách ngăn tại Quận 7',
    blueprintKey: 'q7-drywall-75',
    areaLabel: '75m²',
    locationLabel: 'Quận 7',
    rows: [
      { item: 'Khung Vĩnh Tường & tấm Gyproc', amount: '17.000.000đ' },
      { item: 'Bả mối nối, sơn & đèn LED', amount: '9.000.000đ' },
    ],
    total: '26.000.000đ',
  },
  {
    id: 'p9',
    title: 'Tháo dỡ & giải phóng mặt bằng (Phú Nhuận)',
    description: 'Hoàn trả mặt bằng trống sạch sẽ cho cửa hàng kinh doanh trong hẻm xe ba gác.',
    imageKey: 'project_phu_nhuan_demolition',
    imageSrc: resolveUploadedImage('project_phu_nhuan_demolition'),
    imageAlt: 'Tháo dỡ mặt bằng và vận chuyển xà bần tại Phú Nhuận',
    blueprintKey: 'phu-nhuan-demo',
    areaLabel: '18 Khối',
    locationLabel: 'Phú Nhuận',
    rows: [
      { item: 'Đập phá vách & đục nền', amount: '11.000.000đ' },
      { item: 'Đóng bao & chở 18 khối xà bần', amount: '10.000.000đ' },
    ],
    total: '21.000.000đ',
  },
  {
    id: 'p10',
    title: 'Cải tạo bếp & 2 nhà vệ sinh (Quận 8)',
    description: 'Làm mới hoàn toàn khu vực ẩm ướt, thay ống thoát và lắp đặt thiết bị vệ sinh đồng bộ.',
    imageKey: 'project_district8_kitchen_bath',
    imageSrc: resolveUploadedImage('project_district8_kitchen_bath'),
    imageAlt: 'Cải tạo phòng bếp và khu vệ sinh tại Quận 8',
    blueprintKey: 'q8-kitchen-bath',
    areaLabel: 'Bếp + 2 WC',
    locationLabel: 'Quận 8',
    rows: [
      { item: 'Chống thấm & ốp lát gạch', amount: '32.000.000đ' },
      { item: 'Đá bếp & thiết bị vệ sinh', amount: '26.000.000đ' },
    ],
    total: '58.000.000đ',
  },
  {
    id: 'p11',
    title: 'Hoàn thiện 4 phòng cho thuê (Bình Thạnh)',
    description: 'Cải tạo nhà nguyên căn thành 4 phòng khép kín có gác lửng và đồng hồ điện nước riêng.',
    imageKey: 'project_binh_thanh_rental',
    imageSrc: resolveUploadedImage('project_binh_thanh_rental'),
    imageAlt: 'Hoàn thiện căn hộ dịch vụ 4 phòng tại Bình Thạnh',
    blueprintKey: 'binh-thanh-4rooms',
    areaLabel: '4 Phòng',
    locationLabel: 'Bình Thạnh',
    rows: [
      { item: 'Ngăn phòng, gác & điện nước', amount: '74.000.000đ' },
      { item: 'Ốp lát, cửa nhôm & sơn', amount: '46.000.000đ' },
    ],
    total: '120.000.000đ',
  },
];

export const PRICING_ROWS: PricingRow[] = [
  {
    id: 'pr1',
    category: 'xay-dung',
    item: 'Xây thô nhà cấp 4',
    unit: 'm² sàn',
    notes: 'Bao gồm nhân công & vật tư thô (xi măng, cát, đá, thép, gạch)',
    mobileSubtext: 'Đơn vị: m² sàn · Vật tư thô & nhân công',
    price: 'Từ 3.200.000đ',
  },
  {
    id: 'pr2',
    category: 'hoan-thien',
    item: 'Nhân công sơn sửa nhà cũ',
    unit: 'm² tường',
    notes: 'Vệ sinh, dặm vá vết nứt, lăn 1 lớp lót + 2 lớp phủ',
    mobileSubtext: 'Đơn vị: m² tường · Dặm vá, 1 lót + 2 phủ',
    price: 'Từ 45.000đ',
  },
  {
    id: 'pr3',
    category: 'hoan-thien',
    item: 'Chống thấm sân thượng, toilet',
    unit: 'm²',
    notes: 'Vật tư Sika/Kova chuẩn hãng, thử nước trước khi lát gạch',
    mobileSubtext: 'Đơn vị: m² · Sika/Kova chuẩn hãng, thử nước',
    price: 'Từ 180.000đ',
  },
  {
    id: 'pr4',
    category: 'ky-thuat',
    item: 'Sửa chữa điện nước theo hạng mục',
    unit: 'Hạng mục',
    notes: 'Thay thiết bị vệ sinh, xử lý rò rỉ, kéo dây, lắp CB chống giật',
    mobileSubtext: 'Đơn vị: Hạng mục · Thiết bị, rò rỉ, CB',
    price: 'Từ 250.000đ',
  },
  {
    id: 'pr5',
    category: 'ky-thuat',
    item: 'Thu gom & vận chuyển xà bần',
    unit: 'Chuyến / khối',
    notes: 'Đóng bao, bốc xếp từ hẻm nhỏ ra xe và quét dọn sạch mặt bằng',
    mobileSubtext: 'Đơn vị: Chuyến / khối · Đóng bao hẻm nhỏ',
    price: 'Từ 350.000đ',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Khảo sát tận nơi',
    description:
      'Thợ chính đến kiểm tra hiện trạng trong 24h, đo đạc kỹ và tư vấn phương án tiết kiệm nhất.',
  },
  {
    step: 2,
    title: 'Báo giá chi tiết',
    description:
      'Bóc tách từng hạng mục nhân công, vật tư và tiến độ rõ ràng, cam kết không phát sinh vô lý.',
  },
  {
    step: 3,
    title: 'Thi công gọn gàng',
    description:
      'Che chắn đồ đạc cẩn thận, làm đúng kỹ thuật, thu gom xà bần cuối ngày để giữ vệ sinh khu vực.',
  },
  {
    step: 4,
    title: 'Nghiệm thu & Bảo hành',
    description:
      'Kiểm tra từng chi tiết cùng gia chủ, bàn giao sạch sẽ và bảo hành thấm dột, kết cấu 12–24 tháng.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      '"Nhà tôi nâng nền và cải tạo lại toàn bộ phòng khách ở Bình Tân. Đội thợ Minh Tâm làm rất gọn, báo giá sao thu vậy không phát sinh, xong còn dọn rửa sạch sẽ."',
    author: 'Anh Nguyễn Văn Hùng',
    project: 'Cải tạo nhà cấp 4 – Quận Bình Tân',
  },
  {
    id: 't2',
    quote:
      '"Sân thượng bị thấm mấy năm nay gọi nhiều chỗ chưa hết, anh Tâm khảo sát tìm đúng nguyên nhân cổ ống, xử lý 3 lớp Sika và thử nước kỹ. Mùa mưa vừa rồi khô ráo hoàn toàn."',
    author: 'Chị Trần Thị Lan Anh',
    project: 'Chống thấm & mặt tiền – Quận Gò Vấp',
  },
  {
    id: 't3',
    quote:
      '"Tôi làm thêm gác lửng sắt hộp và đi lại điện nước cho 4 phòng ở Thủ Đức. Kỹ sư tư vấn kết cấu rất chắc chắn, bàn giao đúng hẹn như hợp đồng đã ký."',
    author: 'Cô Phạm Ngọc Mai',
    project: 'Làm gác lửng & điện nước – TP. Thủ Đức',
  },
];
