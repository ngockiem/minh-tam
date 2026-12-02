import { useEffect, useState } from 'react';

export function FooterAndFab() {
  const [showFab, setShowFab] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      setShowFab(scrollTop > 400);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      {/* Footer */}
      <footer className="bg-secondary text-on-secondary pt-8 pb-20 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-title font-semibold text-base lg:text-lg text-on-secondary">
              Công Ty Xây Dựng Minh Tâm
            </span>
            <span className="font-body text-[13px] text-outline">
              Đơn vị thi công xây dựng &amp; cải tạo dân dụng — Chuẩn mực từng công trình.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="tel:0909xxxxxx"
              className="font-body text-[13px] text-outline hover:text-on-secondary transition-colors tabular-nums"
            >
              Hotline: 0909.xxx.xxx
            </a>
            <span className="font-body text-[13px] text-outline">© 2026 Minh Tâm</span>
          </div>
        </div>
      </footer>

      {/* Floating Quick Actions: Page Top, Zalo, Call */}
      <div
        id="floating-actions"
        aria-label="Liên hệ nhanh"
        className={`fixed bottom-4 right-4 z-40 flex flex-row sm:flex-col items-center gap-2 transition-all duration-200 ease-out ${
          showFab
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <button
          id="btn-page-top"
          type="button"
          onClick={scrollToTop}
          title="Lên đầu trang"
          aria-label="Lên đầu trang"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-secondary/95 text-on-secondary border border-outline/40 shadow-md flex items-center justify-center hover:bg-secondary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange"
        >
          <span className="material-symbols-outlined text-base sm:text-lg" aria-hidden="true">
            arrow_upward
          </span>
        </button>

        <a
          href="https://zalo.me/0909xxxxxx"
          target="_blank"
          rel="noopener noreferrer"
          title="Nhắn Zalo: 0909.xxx.xxx"
          aria-label="Nhắn Zalo tư vấn"
          className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-zalo-blue text-on-zalo-blue shadow-md flex items-center justify-center hover:opacity-90 transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zalo-blue"
        >
          <span className="font-label text-[11px] sm:text-xs font-bold tracking-tight">Zalo</span>
        </a>

        <a
          href="tel:0909xxxxxx"
          title="Gọi ngay: 0909.xxx.xxx"
          aria-label="Gọi ngay 0909.xxx.xxx"
          className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-primary text-on-primary shadow-md flex items-center justify-center hover:bg-primary-hover transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange"
        >
          <span
            className="animate-fab-ring material-symbols-outlined text-base sm:text-lg"
            aria-hidden="true"
          >
            call
          </span>
        </a>
      </div>
    </>
  );
}
