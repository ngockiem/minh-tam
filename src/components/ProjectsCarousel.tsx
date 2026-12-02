import { useEffect, useState } from 'react';
import { COMPLETED_PROJECTS } from '../data/constructionData';
import { ProjectBlueprintSvg, ResilientImage } from './MediaSlots';

export function ProjectsCarousel() {
  const [projIdx, setProjIdx] = useState(0);
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth >= 768 ? 3 : 1,
  );
  const [isPaused, setIsPaused] = useState(false);

  const totalCount = COMPLETED_PROJECTS.length;

  useEffect(() => {
    const handleResize = () => {
      const nextVisible = window.innerWidth >= 768 ? 3 : 1;
      setVisibleCount(nextVisible);
      setProjIdx((prev) => {
        const maxIdx = Math.max(0, totalCount - nextVisible);
        return prev > maxIdx ? maxIdx : prev;
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [totalCount]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isPaused) return;

    const timer = window.setInterval(() => {
      setProjIdx((prev) => {
        const maxIdx = Math.max(0, totalCount - visibleCount);
        return prev >= maxIdx ? 0 : prev + 1;
      });
    }, 4000);

    return () => window.clearInterval(timer);
  }, [isPaused, totalCount, visibleCount]);

  const maxIdx = Math.max(0, totalCount - visibleCount);

  const goPrev = () => {
    setProjIdx((prev) => (prev <= 0 ? maxIdx : prev - 1));
  };

  const goNext = () => {
    setProjIdx((prev) => (prev >= maxIdx ? 0 : prev + 1));
  };

  const stepPct = 100 / visibleCount;
  const startLabel = projIdx + 1;
  const endLabel = Math.min(totalCount, projIdx + visibleCount);

  return (
    <section
      id="cong-trinh"
      className="bg-surface-dim py-10 lg:py-16 border-b border-outline-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-6 lg:gap-8">
        {/* Centered Prominent Heading */}
        <div className="flex flex-col items-center text-center gap-2.5 max-w-2xl mx-auto">
          <span className="w-12 h-1 rounded-full bg-safety-orange" aria-hidden="true" />
          <h2 className="font-headline font-bold text-xl sm:text-2xl lg:text-[32px] lg:leading-10 text-on-surface text-balance">
            Công trình đã hoàn thiện thực tế
          </h2>
          <p className="font-body text-sm sm:text-[15px] leading-relaxed text-on-surface-muted text-pretty">
            Các dự án tiêu biểu do Công Ty Xây Dựng Minh Tâm trực tiếp thi công và bàn giao với chi
            tiết hạng mục và giá trị quyết toán thực tế.
          </p>
        </div>

        {/* Carousel Wrapper */}
        <div
          id="projects-carousel"
          className="relative w-full"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="overflow-hidden -mx-2 md:-mx-3">
            <div
              id="projects-track"
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${projIdx * stepPct}%)` }}
            >
              {COMPLETED_PROJECTS.map((project) => (
                <div key={project.id} className="w-full md:w-1/3 shrink-0 px-2 md:px-3">
                  <article className="bg-surface border border-outline-subtle rounded-xl overflow-hidden shadow-sm flex flex-col h-full">
                    <div className="aspect-[4/3] w-full overflow-hidden bg-surface-container">
                      {project.imageSrc ? (
                        <ResilientImage
                          src={project.imageSrc}
                          alt={project.imageAlt}
                          fallbackTitle={project.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ProjectBlueprintSvg
                          blueprintKey={project.blueprintKey ?? 'binh-chanh-65'}
                          areaLabel={project.areaLabel}
                          locationLabel={project.locationLabel}
                        />
                      )}
                    </div>

                    <div className="p-4 lg:p-6 flex flex-col gap-3 flex-1">
                      <div className="flex flex-col gap-1">
                        <h3 className="font-title font-semibold text-base lg:text-lg text-on-surface text-balance">
                          {project.title}
                        </h3>
                        <p className="font-body text-[13px] leading-relaxed text-on-surface-muted text-pretty">
                          {project.description}
                        </p>
                      </div>

                      <table className="w-full border-collapse rounded overflow-hidden mt-auto bg-surface-dim">
                        <tbody>
                          {project.rows.map((row, rowIdx) => (
                            <tr
                              key={row.item}
                              className={rowIdx % 2 === 0 ? 'bg-surface-dim' : 'bg-surface-container/60'}
                            >
                              <td className="px-3 py-2 font-body text-[13px] text-on-surface-muted">
                                {row.item}
                              </td>
                              <td className="px-3 py-2 text-right font-mono text-[13px] text-on-surface tabular-nums whitespace-nowrap">
                                {row.amount}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr className="bg-primary text-on-primary">
                            <td className="px-3 py-2 font-label text-xs font-semibold">
                              Tổng chi phí
                            </td>
                            <td className="px-3 py-2 text-right font-mono text-[15px] font-semibold tabular-nums whitespace-nowrap">
                              {project.total}
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-center gap-4 mt-5 lg:mt-6">
            <button
              id="proj-prev"
              type="button"
              onClick={goPrev}
              aria-label="Công trình trước"
              className="w-10 h-10 rounded-full bg-surface border border-outline text-on-surface flex items-center justify-center hover:bg-surface-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                chevron_left
              </span>
            </button>

            <span
              id="proj-counter"
              className="font-label text-xs sm:text-[13px] font-semibold text-on-surface-muted tabular-nums"
            >
              {visibleCount > 1
                ? `Dự án tiêu biểu ${startLabel} – ${endLabel} / ${totalCount}`
                : `Dự án tiêu biểu ${startLabel} / ${totalCount}`}
            </span>

            <button
              id="proj-next"
              type="button"
              onClick={goNext}
              aria-label="Công trình tiếp theo"
              className="w-10 h-10 rounded-full bg-surface border border-outline text-on-surface flex items-center justify-center hover:bg-surface-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
