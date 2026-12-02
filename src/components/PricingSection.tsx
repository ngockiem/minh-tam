import { useState } from 'react';
import { PRICING_ROWS, type PricingRow } from '../data/constructionData';

type FilterKey = 'all' | PricingRow['category'];

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'Tất cả hạng mục' },
  { key: 'xay-dung', label: 'Xây thô & Cải tạo' },
  { key: 'hoan-thien', label: 'Sơn & Chống thấm' },
  { key: 'ky-thuat', label: 'Điện nước & Xà bần' },
];

export function PricingSection() {
  const [filter, setFilter] = useState<FilterKey>('all');

  const visibleRows =
    filter === 'all' ? PRICING_ROWS : PRICING_ROWS.filter((row) => row.category === filter);

  return (
    <section id="bang-gia" className="bg-surface py-10 lg:py-16 border-b border-outline-subtle">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-6 lg:gap-8">
        <div className="flex flex-col items-center text-center gap-2.5 max-w-2xl mx-auto">
          <span className="w-12 h-1 rounded-full bg-safety-orange" aria-hidden="true" />
          <h2 className="font-headline font-bold text-xl sm:text-2xl lg:text-[32px] lg:leading-10 text-on-surface text-balance">
            Bảng giá tham khảo minh bạch
          </h2>
          <p className="font-body text-sm sm:text-[15px] leading-relaxed text-on-surface-muted text-pretty">
            Đơn giá dưới đây giúp gia chủ dự trù ngân sách ban đầu. Sau khi khảo sát thực tế, Minh
            Tâm gửi bảng dự toán chi tiết từng hạng mục trước khi làm.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="Lọc hạng mục bảng giá"
            className="inline-flex flex-wrap items-center justify-center gap-1 p-1 bg-surface-container rounded-lg border border-outline-subtle"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`px-3.5 py-2 text-xs sm:text-[13px] font-label font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange ${
                    active
                      ? 'bg-surface text-primary shadow-sm'
                      : 'text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing Table */}
        <div className="w-full overflow-x-auto bg-surface border border-outline-subtle rounded-xl shadow-sm">
          {/* Desktop / Tablet 4-Column Table */}
          <table className="hidden sm:table w-full text-left border-collapse">
            <thead className="bg-surface-container border-b border-outline-subtle">
              <tr>
                <th scope="col" className="px-4 lg:px-6 py-4">
                  <span className="font-label text-[13px] font-semibold text-on-surface whitespace-nowrap">
                    Hạng mục
                  </span>
                </th>
                <th scope="col" className="px-4 lg:px-6 py-4">
                  <span className="font-label text-[13px] font-semibold text-on-surface whitespace-nowrap">
                    Đơn vị
                  </span>
                </th>
                <th scope="col" className="px-4 lg:px-6 py-4">
                  <span className="font-label text-[13px] font-semibold text-on-surface">
                    Ghi chú vật tư / phạm vi
                  </span>
                </th>
                <th scope="col" className="px-4 lg:px-6 py-4 text-right">
                  <span className="font-label text-[13px] font-semibold text-on-surface whitespace-nowrap">
                    Giá tham khảo
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-subtle">
              {visibleRows.map((row) => (
                <tr key={row.id} className="hover:bg-surface-dim transition-colors duration-150">
                  <td className="px-4 lg:px-6 py-4">
                    <span className="font-label text-[15px] font-semibold text-on-surface">
                      {row.item}
                    </span>
                  </td>
                  <td className="px-4 lg:px-6 py-4">
                    <span className="font-body text-[15px] text-on-surface-muted whitespace-nowrap">
                      {row.unit}
                    </span>
                  </td>
                  <td className="px-4 lg:px-6 py-4">
                    <span className="font-body text-[13px] text-on-surface-muted">{row.notes}</span>
                  </td>
                  <td className="px-4 lg:px-6 py-4 text-right tabular-nums">
                    <span className="font-mono text-[15px] font-semibold text-primary whitespace-nowrap">
                      {row.price}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile 2-Column Compact Table (No harsh wraps) */}
          <table className="sm:hidden w-full text-left border-collapse">
            <thead className="bg-surface-container border-b border-outline-subtle">
              <tr>
                <th scope="col" className="px-3.5 py-2.5">
                  <span className="font-label text-xs font-semibold text-on-surface">Hạng mục</span>
                </th>
                <th scope="col" className="px-3.5 py-2.5 text-right">
                  <span className="font-label text-xs font-semibold text-on-surface whitespace-nowrap">
                    Giá tham khảo
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-subtle">
              {visibleRows.map((row) => (
                <tr key={row.id}>
                  <td className="px-3.5 py-3">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-label text-[13px] font-semibold text-on-surface">
                        {row.item}
                      </span>
                      <span className="font-body text-xs text-on-surface-muted">
                        {row.mobileSubtext}
                      </span>
                    </div>
                  </td>
                  <td className="px-3.5 py-3 text-right align-top tabular-nums">
                    <span className="font-mono text-sm font-semibold text-primary whitespace-nowrap">
                      {row.price}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Disclaimer Box */}
        <div className="flex items-start gap-3 p-4 rounded-xl bg-surface-dim border border-outline-subtle">
          <span
            className="material-symbols-outlined text-safety-orange text-xl shrink-0 mt-0.5"
            aria-hidden="true"
          >
            info
          </span>
          <p className="font-body text-[13px] leading-relaxed text-on-surface-muted text-pretty">
            <strong className="text-on-surface font-semibold">Lưu ý:</strong> Đơn giá thực tế phụ
            thuộc vào hiện trạng công trình, hẻm vận chuyển và chủng loại vật tư gia chủ lựa chọn.
            Minh Tâm luôn <strong>khảo sát tận nơi miễn phí</strong> và chốt giá trọn gói bằng văn
            bản trước khi thi công.
          </p>
        </div>
      </div>
    </section>
  );
}
