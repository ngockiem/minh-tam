import { useEffect, useRef, useState } from 'react';

const NAV_ITEMS = [
  { id: 'dich-vu', label: 'Dịch vụ', mobileLabel: 'Dịch vụ thi công' },
  { id: 'cong-trinh', label: 'Công trình', mobileLabel: 'Công trình tiêu biểu' },
  { id: 'bang-gia', label: 'Bảng giá', mobileLabel: 'Bảng giá tham khảo' },
  { id: 'quy-trinh', label: 'Quy trình', mobileLabel: 'Quy trình làm việc' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateActiveNav = () => {
      const triggerY = Math.min(window.innerHeight * 0.35, 220);
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY && rect.bottom > 96) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };

    updateActiveNav();
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveNav);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        toggleRef.current &&
        !toggleRef.current.contains(target)
      ) {
        setMobileOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-outline-subtle">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 h-14 sm:h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single-line Brand Logo & Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange rounded"
          >
            <div className="w-9 h-9 lg:w-11 lg:h-11 rounded bg-secondary flex items-center justify-center shrink-0">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="w-5 h-5 lg:w-[26px] lg:h-[26px]"
              >
                <path d="M3 20H21" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
                <path
                  d="M5 20V10L12 4L19 10V20"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 20V14H15V20"
                  stroke="#EA580C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M12 4V2" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <span className="font-display font-bold text-base lg:text-lg tracking-tight text-on-surface whitespace-nowrap shrink-0">
              Xây Dựng Minh Tâm
            </span>
          </a>

          {/* Zone 2: Desktop Navigation */}
          <nav
            id="desktop-nav"
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-4"
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`nav-construction font-label text-[15px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange ${
                    isCurrent ? 'is-active' : ''
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="tel:0909xxxxxx"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 lg:px-5 py-2 lg:py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange"
            >
              <span className="material-symbols-outlined text-base lg:text-lg" aria-hidden="true">
                call
              </span>
              <span className="font-label text-xs sm:text-sm lg:text-[15px] font-semibold tabular-nums whitespace-nowrap">
                <span className="sm:hidden">0909.xxx.xxx</span>
                <span className="hidden sm:inline">Gọi ngay: 0909.xxx.xxx</span>
              </span>
            </a>

            <button
              ref={toggleRef}
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange ${
                mobileOpen
                  ? 'border-safety-orange bg-primary-container/50 text-primary'
                  : 'bg-surface-dim text-on-surface border-outline-subtle hover:bg-surface-container'
              }`}
            >
              <span
                className={`material-symbols-outlined text-xl transition-transform duration-200 ${
                  mobileOpen ? 'rotate-90' : ''
                }`}
                aria-hidden="true"
              >
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fixed Header Spacer */}
      <div id="top" className="h-14 sm:h-16 lg:h-20 shrink-0" aria-hidden="true" />

      {/* Mobile Dropdown Backdrop & Panel */}
      <div
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
        className={`lg:hidden fixed inset-0 top-14 sm:top-16 z-40 bg-secondary/40 backdrop-blur-[2px] transition-opacity duration-200 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />
      <div
        ref={menuRef}
        id="mobile-menu"
        className={`lg:hidden fixed top-14 sm:top-16 left-0 right-0 z-[45] bg-surface border-b border-outline-subtle shadow-lg px-4 py-3 transition-all duration-200 ${
          mobileOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col gap-1" aria-label="Menu di động">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className="py-3 px-3 rounded font-label text-sm font-semibold text-on-surface hover:text-primary hover:bg-surface-dim transition-colors"
            >
              {item.mobileLabel}
            </a>
          ))}
          <a
            href="#bao-gia"
            onClick={() => handleNavClick('bao-gia')}
            className="py-3 px-3 rounded font-label text-sm font-semibold text-primary hover:bg-primary-container/40 transition-colors"
          >
            Đặt lịch khảo sát miễn phí
          </a>
        </nav>
      </div>
    </>
  );
}
