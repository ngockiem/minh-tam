import { useEffect, useRef, useState } from 'react';
import { CREDENTIAL_STATS, HERO_FALLBACK_IMAGE, HERO_SLIDES } from '../data/constructionData';
import { ResilientImage } from './MediaSlots';

export function HeroSection() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const statsGridRef = useRef<HTMLDivElement>(null);
  const [displayValues, setDisplayValues] = useState<number[]>(() =>
    CREDENTIAL_STATS.map((s) => s.target),
  );
  const hasAnimatedStats = useRef(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isPaused) return;

    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const el = statsGridRef.current;
    if (!el || hasAnimatedStats.current) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const runCountUp = () => {
      if (hasAnimatedStats.current) return;
      hasAnimatedStats.current = true;
      const duration = 2200;
      let startTime: number | null = null;

      const step = (timestamp: number) => {
        if (startTime === null) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setDisplayValues(CREDENTIAL_STATS.map((stat) => Math.round(eased * stat.target)));

        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };

      window.requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              runCountUp();
              observer.disconnect();
              break;
            }
          }
        },
        { threshold: 0.25 },
      );
      observer.observe(el);
      return () => observer.disconnect();
    } else {
      runCountUp();
    }
  }, []);

  const goPrev = () => {
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <>
      {/* 2. Hero Visual Slideshow */}
      <section
        className="relative w-full overflow-hidden bg-secondary border-b border-outline-subtle"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-label="Hình ảnh công trình thực tế Minh Tâm"
      >
        <div className="relative w-full h-[230px] sm:h-[420px] lg:h-[66vh] lg:min-h-[440px] lg:max-h-[600px]">
          {HERO_SLIDES.map((slide, index) => {
            const active = index === slideIdx;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  active ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
                }`}
              >
                <ResilientImage
                  src={slide.imageSrc}
                  alt={slide.alt}
                  fallbackTitle={slide.caption}
                  fallbackSrc={HERO_FALLBACK_IMAGE}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            );
          })}

          {/* Architectural Vignette Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to top, rgba(30, 41, 59, 0.36) 0%, rgba(30, 41, 59, 0.06) 45%, rgba(30, 41, 59, 0.18) 100%)',
            }}
          />

          {/* Controls */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Ảnh trước"
            className="inline-flex absolute left-3 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-surface/90 text-on-surface border border-outline-subtle items-center justify-center hover:bg-surface transition-colors duration-150 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              chevron_left
            </span>
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Ảnh tiếp theo"
            className="inline-flex absolute right-3 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-surface/90 text-on-surface border border-outline-subtle items-center justify-center hover:bg-surface transition-colors duration-150 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              chevron_right
            </span>
          </button>

          {/* Indicator Dots */}
          <div
            className="absolute bottom-3.5 lg:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2"
            role="tablist"
            aria-label="Chọn ảnh công trình"
          >
            {HERO_SLIDES.map((slide, index) => {
              const active = index === slideIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSlideIdx(index)}
                  aria-label={`Slide ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    active
                      ? 'w-7 lg:w-8 bg-safety-orange'
                      : 'w-2.5 bg-surface/75 hover:bg-surface'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* 2B. Company Introduction & Credentials Section */}
      <section
        id="gioi-thieu"
        className="bg-surface-dim border-b border-outline-subtle py-8 lg:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-6 lg:gap-8">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-3.5 lg:gap-5">
            {/* Regional & Trust Kicker (Unboxed editorial line) */}
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-label font-semibold text-on-primary-container">
              <span className="material-symbols-outlined text-safety-orange text-base sm:text-lg" aria-hidden="true">
                engineering
              </span>
              <span>Công Ty Xây Dựng Minh Tâm</span>
              <span aria-hidden="true" className="text-outline">
                ·
              </span>
              <span className="text-on-surface-muted">TP.HCM &amp; Khu Vực Lân Cận</span>
            </div>

            <h1
              className="font-display font-extrabold text-on-surface text-balance"
              style={{ fontSize: 'clamp(1.625rem, 3.2vw, 2.75rem)', lineHeight: 1.2 }}
            >
              Xây Dựng Nhà Ở, Cải Tạo Toàn Diện &amp; Giải Pháp Kỹ Thuật Chuyên Nghiệp
            </h1>

            <p className="font-body text-sm sm:text-base lg:text-[17px] leading-relaxed text-on-surface-muted text-pretty max-w-2xl">
              Đội ngũ kỹ sư và thợ lành nghề trực tiếp đảm nhận từ thi công xây mới, nâng cấp kiến
              trúc đến hoàn thiện kỹ thuật điện nước. Khảo sát chuẩn xác, dự toán minh bạch và bàn
              giao đúng tiến độ.
            </p>

            {/* Dual CTA Buttons */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
              <a
                href="#bao-gia"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-150 font-label text-[15px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange"
              >
                <span>Nhận Báo Giá Miễn Phí</span>
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </a>

              <a
                href="#cong-trinh"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded bg-surface text-on-surface border border-outline hover:bg-surface-container transition-colors duration-150 font-label text-[15px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange"
              >
                Xem Công Trình Thực Tế
              </a>
            </div>

            {/* 3 Compact Trust Commitments */}
            <div className="pt-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-[13px] font-label font-semibold text-on-surface">
              <div className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-safety-orange text-lg shrink-0" aria-hidden="true">
                  schedule
                </span>
                <span>Khảo sát trong 24h</span>
              </div>
              <span aria-hidden="true" className="hidden sm:inline text-outline">
                ·
              </span>
              <div className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-safety-orange text-lg shrink-0" aria-hidden="true">
                  verified_user
                </span>
                <span>Bảo hành rõ ràng</span>
              </div>
              <span aria-hidden="true" className="hidden sm:inline text-outline">
                ·
              </span>
              <div className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-safety-orange text-lg shrink-0" aria-hidden="true">
                  cleaning_services
                </span>
                <span>Bàn giao sạch sẽ</span>
              </div>
            </div>
          </div>

          {/* Company Credentials Row */}
          <div
            id="stats-grid"
            ref={statsGridRef}
            className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 text-center pt-6 border-t border-outline-subtle"
          >
            {CREDENTIAL_STATS.map((stat, idx) => (
              <div key={stat.id} className="flex flex-col items-center gap-1">
                <span className="font-headline font-bold text-2xl lg:text-[32px] lg:leading-10 text-primary tabular-nums">
                  {displayValues[idx]}
                  {stat.suffix}
                </span>
                <span className="font-label text-xs sm:text-[13px] font-semibold text-on-surface-muted">
                  <span className="sm:hidden">{stat.mobileLabel}</span>
                  <span className="hidden sm:inline">{stat.label}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
