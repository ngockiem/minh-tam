import { GROUP_A_SERVICES, GROUP_B_SERVICES, type ServiceItem } from '../data/constructionData';
import { ResilientImage, ServiceBlueprintSvg } from './MediaSlots';

interface ServicesSectionProps {
  onSelectServiceForQuote: (category: string, serviceTitle: string) => void;
}

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const handleCardAction = (service: ServiceItem) => {
    onSelectServiceForQuote(service.quoteCategory, service.title);
    const quoteEl = document.getElementById('bao-gia');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="dich-vu" className="bg-surface py-10 lg:py-16 border-b border-outline-subtle">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-10 lg:gap-12">
        {/* Centered Section Heading */}
        <div className="flex flex-col items-center text-center gap-2.5 max-w-2xl mx-auto">
          <span className="w-12 h-1 rounded-full bg-safety-orange" aria-hidden="true" />
          <h2 className="font-headline font-bold text-xl sm:text-2xl lg:text-[32px] lg:leading-10 text-on-surface text-balance">
            Dịch vụ thi công trọn gói &amp; giải pháp kỹ thuật
          </h2>
          <p className="font-body text-sm sm:text-[15px] leading-relaxed text-on-surface-muted text-pretty">
            Từ xây mới, cải tạo kết cấu đến hoàn thiện kỹ thuật và bảo trì công trình — Minh Tâm
            trực tiếp triển khai với quy trình kiểm soát chất lượng chặt chẽ.
          </p>
        </div>

        {/* Group A: Xây dựng & Cải tạo chính */}
        <div className="flex flex-col gap-5 lg:gap-6">
          <div className="flex flex-col items-center text-center gap-1 pb-3 border-b border-outline-subtle">
            <div className="inline-flex items-center gap-2">
              <span className="material-symbols-outlined text-safety-orange text-xl lg:text-2xl shrink-0" aria-hidden="true">
                home_work
              </span>
              <h3 className="font-headline font-bold text-lg sm:text-xl lg:text-2xl text-on-surface text-balance">
                Nhóm A — Xây dựng &amp; Cải tạo chính
              </h3>
            </div>
            <p className="font-body text-xs sm:text-sm text-on-surface-muted">
              Thi công kết cấu, nâng cấp không gian và hoàn thiện đồng bộ.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
            {GROUP_A_SERVICES.map((service) => (
              <article
                key={service.id}
                className="group bg-surface border border-outline-subtle rounded-xl overflow-hidden shadow-sm hover:border-outline transition-colors duration-150 flex flex-col h-full"
              >
                <div className="aspect-video w-full overflow-hidden bg-secondary">
                  {service.imageSrc ? (
                    <ResilientImage
                      src={service.imageSrc}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ServiceBlueprintSvg diagramKey={service.diagramKey} />
                  )}
                </div>
                <div className="p-5 lg:p-6 flex flex-col gap-2.5 flex-1">
                  <h4 className="font-title font-bold text-base sm:text-lg lg:text-xl text-on-surface text-balance">
                    {service.title}
                  </h4>
                  <p className="font-body text-sm lg:text-[15px] leading-relaxed text-on-surface-muted text-pretty flex-1">
                    {service.description}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => handleCardAction(service)}
                      className="inline-flex items-center gap-1.5 font-label text-xs sm:text-sm font-semibold text-primary hover:text-primary-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange rounded"
                    >
                      <span>Nhận báo giá hạng mục này</span>
                      <span className="material-symbols-outlined text-base transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Group B: Dịch vụ phụ trợ & Kỹ thuật chuyên môn */}
        <div className="flex flex-col gap-5 lg:gap-6">
          <div className="flex flex-col items-center text-center gap-1 pb-3 border-b border-outline-subtle">
            <div className="inline-flex items-center gap-2">
              <span className="material-symbols-outlined text-safety-orange text-xl lg:text-2xl shrink-0" aria-hidden="true">
                handyman
              </span>
              <h3 className="font-headline font-bold text-lg sm:text-xl lg:text-2xl text-on-surface text-balance">
                Nhóm B — Dịch vụ phụ trợ &amp; Kỹ thuật chuyên môn
              </h3>
            </div>
            <p className="font-body text-xs sm:text-sm text-on-surface-muted">
              Giải pháp kỹ thuật chuyên sâu, triển khai nhanh gọn.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
            {GROUP_B_SERVICES.map((service) => (
              <article
                key={service.id}
                className="group bg-surface border border-outline-subtle rounded-xl overflow-hidden shadow-sm hover:border-outline transition-colors duration-150 flex flex-col h-full"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-secondary">
                  {service.imageSrc ? (
                    <ResilientImage
                      src={service.imageSrc}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ServiceBlueprintSvg diagramKey={service.diagramKey} />
                  )}
                </div>
                <div className="p-4 lg:p-5 flex flex-col gap-2.5 flex-1">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded bg-primary-container flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-safety-orange text-lg" aria-hidden="true">
                        {service.icon}
                      </span>
                    </div>
                    <h4 className="font-title font-semibold text-base lg:text-lg text-on-surface text-balance">
                      {service.title}
                    </h4>
                  </div>
                  <p className="font-body text-[13px] leading-relaxed text-on-surface-muted text-pretty flex-1">
                    {service.description}
                  </p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => handleCardAction(service)}
                      className="inline-flex items-center gap-1.5 font-label text-xs sm:text-[13px] font-semibold text-primary hover:text-primary-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange rounded"
                    >
                      <span>Đặt lịch khảo sát hạng mục</span>
                      <span className="material-symbols-outlined text-base transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
