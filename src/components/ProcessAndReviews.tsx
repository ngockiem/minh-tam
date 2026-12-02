import { PROCESS_STEPS, TESTIMONIALS } from '../data/constructionData';

export function ProcessAndReviews() {
  return (
    <>
      {/* 6. 4-Step Work Process */}
      <section
        id="quy-trinh"
        className="bg-surface-dim py-10 lg:py-16 border-b border-outline-subtle"
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-6 lg:gap-8">
          <div className="flex flex-col items-center text-center gap-2.5 max-w-2xl mx-auto">
            <span className="w-12 h-1 rounded-full bg-safety-orange" aria-hidden="true" />
            <h2 className="font-headline font-bold text-xl sm:text-2xl lg:text-[32px] lg:leading-10 text-on-surface text-balance">
              Quy trình làm việc 4 bước rõ ràng
            </h2>
            <p className="font-body text-sm sm:text-[15px] leading-relaxed text-on-surface-muted text-pretty">
              Nhanh gọn, đúng hẹn và tôn trọng không gian sinh hoạt của gia đình anh chị.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 lg:gap-6 items-stretch">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-surface border border-outline-subtle rounded-xl p-4 lg:p-6 flex sm:flex-col items-start gap-3.5 lg:gap-4 h-full"
              >
                <span className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-primary text-on-primary font-mono text-[15px] font-semibold flex items-center justify-center shrink-0 tabular-nums">
                  {item.step}
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title font-semibold text-base lg:text-lg text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-[13px] leading-relaxed text-on-surface-muted text-pretty">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6B. Customer Testimonials Section */}
      <section id="danh-gia" className="bg-surface py-10 lg:py-16 border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-6 lg:gap-8">
          <div className="flex flex-col items-center text-center gap-2.5 max-w-2xl mx-auto">
            <span className="w-12 h-1 rounded-full bg-safety-orange" aria-hidden="true" />
            <h2 className="font-headline font-bold text-xl sm:text-2xl lg:text-[32px] lg:leading-10 text-on-surface text-balance">
              Đánh giá từ khách hàng đã thi công
            </h2>
            <p className="font-body text-sm sm:text-[15px] leading-relaxed text-on-surface-muted text-pretty">
              Sự hài lòng của gia chủ về chất lượng kỹ thuật, tiến độ và thái độ làm việc là uy tín
              lớn nhất của Công Ty Xây Dựng Minh Tâm.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 items-stretch">
            {TESTIMONIALS.map((review) => (
              <article
                key={review.id}
                className="bg-surface-dim border border-outline-subtle rounded-xl p-5 lg:p-6 flex flex-col justify-between gap-4 h-full"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-1 text-safety-orange" aria-label="Đánh giá 5 sao">
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <span
                        key={starIdx}
                        className="material-symbols-outlined text-lg"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="font-body text-sm lg:text-[15px] leading-relaxed text-on-surface text-pretty">
                    {review.quote}
                  </p>
                </div>

                <footer className="pt-3 border-t border-outline-subtle flex flex-col gap-0.5">
                  <span className="font-label text-sm lg:text-[15px] font-semibold text-on-surface">
                    {review.author}
                  </span>
                  <span className="font-body text-[13px] text-on-surface-muted">
                    {review.project}
                  </span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
