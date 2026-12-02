import { type FormEvent, useEffect, useState } from 'react';

const SERVICE_OPTIONS = [
  'Xây nhà cấp 4',
  'Sửa chữa cải tạo',
  'Điện nước',
  'Dọn xà bần',
];

interface QuoteContactSectionProps {
  preselectedCategory: string | null;
  preselectedNote: string;
}

export function QuoteContactSection({
  preselectedCategory,
  preselectedNote,
}: QuoteContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>(['Sửa chữa cải tạo']);
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    phone: string;
    services: string[];
  } | null>(null);

  useEffect(() => {
    if (preselectedCategory) {
      setSelectedServices((prev) =>
        prev.includes(preselectedCategory) ? prev : [...prev, preselectedCategory],
      );
      setSubmittedInfo(null);
    }
    if (preselectedNote) {
      setNote(`Quan tâm hạng mục: ${preselectedNote}`);
    }
  }, [preselectedCategory, preselectedNote]);

  const toggleService = (value: string) => {
    setSelectedServices((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  };

  const validatePhone = (raw: string) => {
    const cleaned = raw.replace(/[\s.-]/g, '');
    return /^(0|\+84)[2-9]\d{8,9}$/.test(cleaned);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Vui lòng nhập họ tên hoặc tên gọi (tối thiểu 2 ký tự).');
      return;
    }

    if (!validatePhone(trimmedPhone)) {
      setErrorMsg('Số điện thoại chưa đúng định dạng Việt Nam (ví dụ: 0909 123 456).');
      return;
    }

    setErrorMsg('');
    setSubmittedInfo({
      name: trimmedName,
      phone: trimmedPhone,
      services: selectedServices.length ? selectedServices : ['Tư vấn tổng thể'],
    });
    setName('');
    setPhone('');
    setNote('');
    setSelectedServices(['Sửa chữa cải tạo']);
  };

  const handleReset = () => {
    setSubmittedInfo(null);
    setErrorMsg('');
  };

  return (
    <section id="bao-gia" className="bg-surface-dim py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-6 lg:gap-8">
        <div className="flex flex-col items-center text-center gap-2.5 max-w-2xl mx-auto">
          <span className="w-12 h-1 rounded-full bg-safety-orange" aria-hidden="true" />
          <h2 className="font-headline font-bold text-xl sm:text-2xl lg:text-[32px] lg:leading-10 text-on-surface text-balance">
            Đặt lịch khảo sát &amp; nhận báo giá miễn phí
          </h2>
          <p className="font-body text-sm sm:text-[15px] leading-relaxed text-on-surface-muted text-pretty">
            Anh chị để lại số điện thoại hoặc gọi trực tiếp, kỹ thuật viên Minh Tâm sẽ liên hệ hẹn
            giờ khảo sát thuận tiện nhất.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Local Info */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex flex-col gap-4 p-5 lg:p-6 rounded-xl bg-surface border border-outline-subtle shadow-sm">
              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-safety-orange text-xl shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[13px] font-semibold text-on-surface">
                    Khu vực phục vụ
                  </span>
                  <span className="font-body text-[13px] leading-relaxed text-on-surface-muted">
                    Toàn TP.HCM (Bình Tân, Tân Phú, Gò Vấp, Quận 12, Thủ Đức, Bình Chánh) &amp; các
                    khu vực lân cận.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-safety-orange text-xl shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[13px] font-semibold text-on-surface">
                    Giờ làm việc
                  </span>
                  <span className="font-body text-[13px] leading-relaxed text-on-surface-muted">
                    Thứ 2 – Chủ Nhật: 07:00 – 19:00 (Khảo sát cả cuối tuần theo lịch gia chủ)
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-safety-orange text-xl shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  call
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[13px] font-semibold text-on-surface">
                    Điện thoại / Zalo trực tiếp
                  </span>
                  <a
                    href="tel:0909xxxxxx"
                    className="font-mono text-[15px] font-semibold text-primary hover:underline tabular-nums"
                  >
                    0909.xxx.xxx (Anh Tâm)
                  </a>
                </div>
              </div>

              <div className="pt-2 border-t border-outline-subtle flex flex-wrap gap-2.5">
                <a
                  href="https://zalo.me/0909xxxxxx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-zalo-blue text-on-zalo-blue hover:opacity-90 transition-opacity font-label text-[13px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zalo-blue"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    chat
                  </span>
                  <span>Nhắn Zalo tư vấn nhanh</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Quote Request Form / Success Card */}
          <div className="lg:col-span-7">
            {!submittedInfo ? (
              <form
                id="quote-form"
                onSubmit={handleSubmit}
                noValidate
                className="bg-surface border border-outline-subtle rounded-xl p-5 lg:p-8 flex flex-col gap-5 shadow-sm"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5 w-full">
                    <span className="font-label text-[13px] font-semibold text-on-surface">
                      Họ và tên *
                    </span>
                    <input
                      id="customer-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder="Ví dụ: Anh Tuấn – Bình Tân"
                      className="w-full px-3.5 py-2.5 rounded border border-outline bg-surface text-on-surface placeholder:text-on-surface-muted/70 focus:border-safety-orange focus:outline-none focus:ring-2 focus:ring-safety-orange/25 font-body text-[15px]"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 w-full">
                    <span className="font-label text-[13px] font-semibold text-on-surface">
                      Số điện thoại / Zalo *
                    </span>
                    <div className="relative flex items-center">
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined absolute left-3 text-on-surface-muted text-lg"
                      >
                        call
                      </span>
                      <input
                        id="customer-phone"
                        type="tel"
                        required
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errorMsg) setErrorMsg('');
                        }}
                        placeholder="0909 xxx xxx"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded border border-outline bg-surface text-on-surface placeholder:text-on-surface-muted/70 focus:border-safety-orange focus:outline-none focus:ring-2 focus:ring-safety-orange/25 font-body text-[15px] tabular-nums"
                      />
                    </div>
                  </label>
                </div>

                {/* Service Checkboxes */}
                <div className="flex flex-col gap-2">
                  <span className="font-label text-[13px] font-semibold text-on-surface">
                    Hạng mục anh chị đang cần
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SERVICE_OPTIONS.map((service) => {
                      const checked = selectedServices.includes(service);
                      return (
                        <label
                          key={service}
                          className={`flex items-center gap-2.5 p-3 rounded border cursor-pointer transition-colors ${
                            checked
                              ? 'border-safety-orange/60 bg-primary-container/30'
                              : 'border-outline-subtle bg-surface-dim hover:border-outline'
                          }`}
                        >
                          <input
                            type="checkbox"
                            name="service"
                            value={service}
                            checked={checked}
                            onChange={() => toggleService(service)}
                            className="w-4 h-4 rounded border-outline text-primary accent-primary focus:ring-safety-orange"
                          />
                          <span className="font-body text-sm lg:text-[15px] text-on-surface">
                            {service}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Optional Note */}
                <label className="flex flex-col gap-1.5 w-full">
                  <span className="font-label text-[13px] font-semibold text-on-surface">
                    Ghi chú hiện trạng / khu vực (không bắt buộc)
                  </span>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Ví dụ: Sân thượng 40m² bị thấm, hẻm 3m tại Gò Vấp"
                    className="w-full px-3.5 py-2.5 rounded border border-outline bg-surface text-on-surface placeholder:text-on-surface-muted/70 focus:border-safety-orange focus:outline-none focus:ring-2 focus:ring-safety-orange/25 font-body text-sm"
                  />
                </label>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 px-3.5 py-2.5 rounded bg-primary-container text-on-primary-container border border-safety-orange/30 text-[13px] font-medium"
                  >
                    <span className="material-symbols-outlined text-lg shrink-0" aria-hidden="true">
                      error
                    </span>
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-150 font-label text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    send
                  </span>
                  <span>Gửi Yêu Cầu Khảo Sát</span>
                </button>
              </form>
            ) : (
              <div
                id="form-success"
                className="animate-success-card bg-surface border border-outline-subtle rounded-xl p-6 lg:p-8 min-h-[396px] flex flex-col items-center justify-center text-center gap-4 shadow-sm"
                role="status"
              >
                <div className="animate-check-pop w-16 h-16 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl" aria-hidden="true">
                    check_circle
                  </span>
                </div>
                <div className="flex flex-col gap-1.5 max-w-md">
                  <h3 className="font-headline font-bold text-xl lg:text-2xl text-on-surface">
                    Đã tiếp nhận yêu cầu!
                  </h3>
                  <p className="font-body text-sm lg:text-[15px] leading-relaxed text-on-surface-muted">
                    Cảm ơn <strong className="text-on-surface">{submittedInfo.name}</strong> (
                    <span className="font-mono tabular-nums text-on-surface">
                      {submittedInfo.phone}
                    </span>
                    ). Công Ty Xây Dựng Minh Tâm đã ghi nhận hạng mục{' '}
                    <strong className="text-on-surface">{submittedInfo.services.join(', ')}</strong>{' '}
                    và sẽ liên hệ hẹn lịch khảo sát trong thời gian sớm nhất.
                  </p>
                </div>
                <button
                  id="btn-reset-form"
                  type="button"
                  onClick={handleReset}
                  className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-surface-dim border border-outline text-on-surface hover:bg-surface-container transition-colors duration-150 font-label text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    refresh
                  </span>
                  <span>Gửi yêu cầu khác</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
