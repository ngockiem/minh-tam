import { useState } from 'react';
import type { ProjectItem, ServiceItem } from '../data/constructionData';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSrc?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackSrc,
  loading = 'lazy',
}: ResilientImageProps) {
  const [activeSrc, setActiveSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 bg-gradient-to-br from-surface-container via-surface-dim to-primary-container/40 text-on-surface"
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-safety-orange text-3xl" aria-hidden="true">
          architecture
        </span>
        <span className="font-title text-sm font-semibold text-center text-on-surface line-clamp-2">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => {
        if (fallbackSrc && activeSrc !== fallbackSrc) {
          setActiveSrc(fallbackSrc);
        } else {
          setHasError(true);
        }
      }}
      className={className}
    />
  );
}

/**
 * Custom architectural drafting & technical cross-section SVG plates
 * crafted specifically for each construction & MEP service card.
 */
export function ServiceBlueprintSvg({ diagramKey }: { diagramKey: ServiceItem['diagramKey'] }) {
  return (
    <div className="relative w-full h-full bg-secondary overflow-hidden select-none">
      {/* Fine Architectural Drafting Grid */}
      <svg
        viewBox="0 0 400 225"
        className="w-full h-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={`grid-${diagramKey}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(148, 163, 184, 0.14)"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="400" height="225" fill="#1E293B" />
        <rect width="400" height="225" fill={`url(#grid-${diagramKey})`} />

        {/* Subtle Top-Right Technical Frame Marks */}
        <path d="M 16 28 L 16 16 L 28 16" fill="none" stroke="#EA580C" strokeWidth="1.5" />
        <path d="M 372 16 L 384 16 L 384 28" fill="none" stroke="#EA580C" strokeWidth="1.5" />
        <path d="M 16 197 L 16 209 L 28 209" fill="none" stroke="rgba(203,213,225,0.35)" strokeWidth="1" />
        <path d="M 372 209 L 384 209 L 384 197" fill="none" stroke="rgba(203,213,225,0.35)" strokeWidth="1" />

        {diagramKey === 'single-story' && (
          <g>
            {/* Foundation slab */}
            <rect x="65" y="172" width="270" height="14" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="50" y1="186" x2="350" y2="186" stroke="#EA580C" strokeWidth="1.5" strokeDasharray="6 4" />
            {/* Main House Frame & Roof */}
            <path d="M 80 172 L 80 86 L 200 42 L 320 86 L 320 172" fill="rgba(255,255,255,0.04)" stroke="#F8FAFC" strokeWidth="2" />
            <path d="M 64 92 L 200 38 L 336 92" fill="none" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
            {/* Mezzanine Beam */}
            <line x1="80" y1="126" x2="230" y2="126" stroke="#EA580C" strokeWidth="3" />
            <line x1="230" y1="126" x2="265" y2="172" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 3" />
            {/* Window & Door */}
            <rect x="108" y="136" width="38" height="36" fill="rgba(234,88,12,0.12)" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="270" y="102" width="30" height="34" fill="rgba(56,189,248,0.12)" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="88" y="118" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">GÁC LỬNG</text>
            <text x="155" y="199" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">COS +0.25m CHỐNG NGẬP</text>
          </g>
        )}

        {diagramKey === 'waterproofing' && (
          <g>
            {/* 3-Layer Waterproofing Cutaway */}
            <rect x="55" y="142" width="290" height="28" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
            <rect x="55" y="128" width="290" height="14" fill="#0284C7" fillOpacity="0.35" stroke="#38BDF8" strokeWidth="1.5" />
            <rect x="55" y="112" width="290" height="16" fill="#EA580C" fillOpacity="0.35" stroke="#EA580C" strokeWidth="1.5" />
            {/* Ceramic Tile Grid Top Layer */}
            <rect x="55" y="96" width="290" height="16" fill="#475569" stroke="#F8FAFC" strokeWidth="1.5" />
            <line x1="113" y1="96" x2="113" y2="112" stroke="#CBD5E1" strokeWidth="1" />
            <line x1="171" y1="96" x2="171" y2="112" stroke="#CBD5E1" strokeWidth="1" />
            <line x1="229" y1="96" x2="229" y2="112" stroke="#CBD5E1" strokeWidth="1" />
            <line x1="287" y1="96" x2="287" y2="112" stroke="#CBD5E1" strokeWidth="1" />
            {/* Water Droplets Repelled */}
            <path d="M 140 60 Q 146 72 140 78 Q 134 72 140 60 Z" fill="#38BDF8" />
            <path d="M 200 52 Q 206 64 200 70 Q 194 64 200 52 Z" fill="#38BDF8" />
            <path d="M 260 62 Q 266 74 260 80 Q 254 74 260 62 Z" fill="#38BDF8" />
            <line x1="120" y1="88" x2="280" y2="88" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="64" y="190" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">SIKA 3 LỚP · THỬ NƯỚC 48H · ỐP LÁT CHUẨN</text>
          </g>
        )}

        {diagramKey === 'painting' && (
          <g>
            {/* Layered Wall Cutaway */}
            <rect x="65" y="54" width="270" height="118" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" rx="3" />
            <rect x="85" y="68" width="230" height="90" fill="#475569" stroke="#CBD5E1" strokeWidth="1" />
            <rect x="110" y="80" width="180" height="66" fill="#F8FAFC" fillOpacity="0.9" />
            {/* Paint Roller Graphic */}
            <rect x="176" y="88" width="58" height="22" rx="4" fill="#EA580C" />
            <path d="M 234 99 L 248 99 L 248 122 L 210 132 L 210 150" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <rect x="204" y="146" width="12" height="22" rx="2" fill="#1E293B" />
            <rect x="122" y="88" width="54" height="22" fill="#FFEDE7" />
            <text x="90" y="192" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">BẢ MATIT · 1 LỚP LÓT · 2 LỚP PHỦ DULUX</text>
          </g>
        )}

        {diagramKey === 'floor-extension' && (
          <g>
            {/* Existing Floor */}
            <rect x="95" y="124" width="210" height="58" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
            {/* New Extended Upper Floor */}
            <rect x="95" y="60" width="210" height="64" fill="rgba(234,88,12,0.12)" stroke="#EA580C" strokeWidth="2" strokeDasharray="5 3" />
            {/* Balcony Extension */}
            <rect x="260" y="92" width="45" height="32" fill="rgba(255,255,255,0.06)" stroke="#F8FAFC" strokeWidth="1.5" />
            {/* Elevation Arrow */}
            <line x1="70" y1="182" x2="70" y2="60" stroke="#EA580C" strokeWidth="1.8" />
            <path d="M 64 68 L 70 58 L 76 68" fill="none" stroke="#EA580C" strokeWidth="1.8" />
            <text x="115" y="96" fill="#F8FAFC" fontSize="11" fontFamily="JetBrains Mono, monospace">+1 TẦNG / SÀN BTCT</text>
            <text x="148" y="156" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">KẾT CẤU HIỆN HỮU</text>
            <text x="116" y="201" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CƠI NỚI BAN CÔNG · NÂNG TẦNG ĐỒNG BỘ</text>
          </g>
        )}

        {diagramKey === 'kitchen-bath' && (
          <g>
            {/* Kitchen Counter + Sink Elevation */}
            <rect x="60" y="114" width="136" height="56" fill="#334155" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="56" y="106" width="144" height="8" fill="#94A3B8" />
            {/* Upper Cabinets */}
            <rect x="64" y="54" width="128" height="34" fill="#475569" stroke="#CBD5E1" strokeWidth="1.2" />
            <line x1="128" y1="54" x2="128" y2="88" stroke="#CBD5E1" strokeWidth="1" />
            {/* Bathroom Waterproof Zone & Shower */}
            <rect x="218" y="54" width="122" height="116" fill="rgba(56,189,248,0.08)" stroke="#38BDF8" strokeWidth="1.5" />
            <path d="M 244 74 L 244 62 L 270 62" fill="none" stroke="#F8FAFC" strokeWidth="2" />
            <line x1="266" y1="68" x2="274" y2="68" stroke="#EA580C" strokeWidth="2.5" />
            <rect x="292" y="128" width="32" height="42" rx="4" fill="#475569" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="72" y="194" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">ĐÁ GRANITE · THOÁT CHỐNG HÔI · CHỐNG THẤM 3 LỚP</text>
          </g>
        )}

        {diagramKey === 'structural' && (
          <g>
            {/* Reinforced Concrete Column & Rebar */}
            <rect x="160" y="42" width="80" height="140" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
            {/* Vertical Rebar */}
            <line x1="176" y1="42" x2="176" y2="182" stroke="#EA580C" strokeWidth="2.5" />
            <line x1="224" y1="42" x2="224" y2="182" stroke="#EA580C" strokeWidth="2.5" />
            <line x1="200" y1="42" x2="200" y2="182" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="6 3" />
            {/* Stirrups */}
            <line x1="168" y1="66" x2="232" y2="66" stroke="#CBD5E1" strokeWidth="1.8" />
            <line x1="168" y1="96" x2="232" y2="96" stroke="#CBD5E1" strokeWidth="1.8" />
            <line x1="168" y1="126" x2="232" y2="126" stroke="#CBD5E1" strokeWidth="1.8" />
            <line x1="168" y1="156" x2="232" y2="156" stroke="#CBD5E1" strokeWidth="1.8" />
            {/* Side Anchor Bolts */}
            <line x1="100" y1="96" x2="176" y2="96" stroke="#38BDF8" strokeWidth="2.5" />
            <line x1="224" y1="126" x2="300" y2="126" stroke="#38BDF8" strokeWidth="2.5" />
            <text x="82" y="201" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CẤY THÉP RAMSET · GIA CỐ DẦM CỘT CHỊU LỰC</text>
          </g>
        )}

        {diagramKey === 'electrical-plumbing' && (
          <g>
            {/* Breaker Box */}
            <rect x="75" y="54" width="76" height="92" rx="4" fill="#334155" stroke="#F8FAFC" strokeWidth="1.8" />
            <rect x="90" y="72" width="46" height="18" fill="#EA580C" />
            <rect x="90" y="100" width="20" height="24" fill="#475569" stroke="#CBD5E1" strokeWidth="1" />
            <rect x="116" y="100" width="20" height="24" fill="#475569" stroke="#CBD5E1" strokeWidth="1" />
            {/* Electrical Routing */}
            <path d="M 151 82 L 210 82 L 210 130" fill="none" stroke="#EA580C" strokeWidth="2.5" />
            {/* PPR Pipe Routing */}
            <path d="M 240 60 L 240 144 L 325 144" fill="none" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="240" cy="144" r="5" fill="#F8FAFC" />
            <path d="M 275 144 L 275 96 L 325 96" fill="none" stroke="#38BDF8" strokeWidth="3" />
            <text x="86" y="192" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">DÂY CADIVI ÂM TƯỜNG · CB CHỐNG GIẬT · ỐNG PPR</text>
          </g>
        )}

        {diagramKey === 'debris' && (
          <g>
            {/* Mini Truck Silhouette */}
            <rect x="110" y="88" width="115" height="62" fill="#334155" stroke="#CBD5E1" strokeWidth="1.8" />
            <path d="M 225 104 L 268 104 L 284 126 L 284 150 L 225 150 Z" fill="#EA580C" fillOpacity="0.85" stroke="#F8FAFC" strokeWidth="1.5" />
            <rect x="236" y="112" width="30" height="16" fill="#1E293B" />
            <circle cx="148" cy="154" r="14" fill="#1E293B" stroke="#F8FAFC" strokeWidth="3" />
            <circle cx="256" cy="154" r="14" fill="#1E293B" stroke="#F8FAFC" strokeWidth="3" />
            {/* Neat Debris Sacks */}
            <rect x="122" y="102" width="24" height="36" rx="4" fill="#64748B" stroke="#CBD5E1" strokeWidth="1" />
            <rect x="150" y="102" width="24" height="36" rx="4" fill="#64748B" stroke="#CBD5E1" strokeWidth="1" />
            <rect x="178" y="102" width="24" height="36" rx="4" fill="#64748B" stroke="#CBD5E1" strokeWidth="1" />
            <text x="84" y="194" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">ĐÓNG BAO GỌN GÀNG · XE BA GÁC HẺM NHỎ</text>
          </g>
        )}

        {diagramKey === 'drywall' && (
          <g>
            {/* Ceiling Grid Perspective */}
            <rect x="65" y="54" width="270" height="114" fill="#334155" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="95" y="74" width="210" height="74" fill="#1E293B" stroke="#EA580C" strokeWidth="2" />
            {/* Recessed LED strip */}
            <rect x="108" y="84" width="184" height="54" fill="rgba(255,255,255,0.05)" stroke="#F8FAFC" strokeWidth="1" strokeDasharray="6 4" />
            <circle cx="150" cy="111" r="6" fill="#FDE68A" />
            <circle cx="200" cy="111" r="6" fill="#FDE68A" />
            <circle cx="250" cy="111" r="6" fill="#FDE68A" />
            <text x="90" y="194" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">KHUNG VĨNH TƯỜNG · TẤM GYPROC CÁCH ÂM</text>
          </g>
        )}

        {diagramKey === 'aluminum-roof' && (
          <g>
            {/* Xingfa Sliding Door Frame */}
            <rect x="70" y="64" width="120" height="106" fill="rgba(56,189,248,0.08)" stroke="#F8FAFC" strokeWidth="2.5" />
            <line x1="130" y1="64" x2="130" y2="170" stroke="#F8FAFC" strokeWidth="2" />
            <line x1="100" y1="105" x2="120" y2="85" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            <line x1="155" y1="125" x2="175" y2="105" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            {/* Insulated Corrugated Roof */}
            <path d="M 215 110 L 335 72 L 335 90 L 215 128 Z" fill="#EA580C" fillOpacity="0.8" stroke="#F8FAFC" strokeWidth="1.5" />
            <line x1="225" y1="128" x2="225" y2="170" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="325" y1="92" x2="325" y2="170" stroke="#CBD5E1" strokeWidth="2" />
            <text x="86" y="194" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">NHÔM XINGFA KÍNH CƯỜNG LỰC · MÁI TÔN CÁCH NHIỆT</text>
          </g>
        )}

        {diagramKey === 'solar-tank' && (
          <g>
            {/* Steel Frame */}
            <path d="M 85 166 L 105 128 L 295 128 L 315 166" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
            {/* Stainless Water Tank */}
            <rect x="85" y="70" width="84" height="58" rx="10" fill="#475569" stroke="#F8FAFC" strokeWidth="1.8" />
            <line x1="85" y1="90" x2="169" y2="90" stroke="#94A3B8" strokeWidth="1" />
            {/* Solar Heater Tubes */}
            <rect x="195" y="54" width="110" height="22" rx="11" fill="#F8FAFC" stroke="#EA580C" strokeWidth="2" />
            <path d="M 206 76 L 186 128 M 226 76 L 206 128 M 246 76 L 226 128 M 266 76 L 246 128 M 286 76 L 266 128" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
            <text x="84" y="194" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">BỒN INOX · NĂNG LƯỢNG MẶT TRỜI · ỐNG CHỊU NHIỆT</text>
          </g>
        )}

        {diagramKey === 'cleaning' && (
          <g>
            {/* Sparkling Window & Floor Grid */}
            <rect x="90" y="56" width="220" height="110" fill="#334155" stroke="#CBD5E1" strokeWidth="1.5" rx="4" />
            <line x1="90" y1="130" x2="310" y2="130" stroke="#94A3B8" strokeWidth="1.2" />
            <line x1="164" y1="56" x2="164" y2="130" stroke="#94A3B8" strokeWidth="1" />
            <line x1="236" y1="56" x2="236" y2="130" stroke="#94A3B8" strokeWidth="1" />
            {/* Clean Checkmark Badge */}
            <circle cx="200" cy="100" r="24" fill="#15803D" fillOpacity="0.9" stroke="#DCFCE7" strokeWidth="2" />
            <path d="M 190 100 L 197 107 L 211 92" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <text x="88" y="194" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">TẨY XI MĂNG · LAU KÍNH · BÀN GIAO SẠCH ĐẸP</text>
          </g>
        )}
      </svg>
    </div>
  );
}

/**
 * Architectural Blueprint Cards for Completed Projects 4-11
 */
export function ProjectBlueprintSvg({
  blueprintKey,
  areaLabel,
  locationLabel,
}: {
  blueprintKey: NonNullable<ProjectItem['blueprintKey']>;
  areaLabel: string;
  locationLabel: string;
}) {
  return (
    <div className="relative w-full h-full bg-secondary overflow-hidden select-none">
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={`proj-grid-${blueprintKey}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(148, 163, 184, 0.14)"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="400" height="300" fill="#1E293B" />
        <rect width="400" height="300" fill={`url(#proj-grid-${blueprintKey})`} />

        {/* Architectural Border & Corner Brackets */}
        <rect
          x="16"
          y="16"
          width="368"
          height="268"
          fill="none"
          stroke="rgba(203,213,225,0.22)"
          strokeWidth="1"
        />
        <path d="M 16 34 L 16 16 L 34 16" fill="none" stroke="#EA580C" strokeWidth="2" />
        <path d="M 366 16 L 384 16 L 384 34" fill="none" stroke="#EA580C" strokeWidth="2" />

        {/* Floorplan / Elevation Artwork */}
        <g transform="translate(0, -8)">
          {blueprintKey === 'binh-chanh-65' && (
            <g>
              <rect x="75" y="70" width="250" height="145" fill="rgba(255,255,255,0.03)" stroke="#F8FAFC" strokeWidth="2" />
              <line x1="175" y1="70" x2="175" y2="215" stroke="#CBD5E1" strokeWidth="1.5" />
              <line x1="175" y1="142" x2="325" y2="142" stroke="#CBD5E1" strokeWidth="1.5" />
              <rect x="85" y="84" width="76" height="50" fill="rgba(234,88,12,0.12)" stroke="#EA580C" strokeWidth="1.2" />
              <text x="95" y="114" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">P. KHÁCH</text>
              <text x="215" y="110" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">P. NGỦ 1</text>
              <text x="215" y="182" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">P. NGỦ 2</text>
            </g>
          )}
          {blueprintKey === 'tan-phu-90' && (
            <g>
              <rect x="115" y="60" width="170" height="160" fill="rgba(255,255,255,0.03)" stroke="#F8FAFC" strokeWidth="2" />
              <line x1="115" y1="140" x2="285" y2="140" stroke="#EA580C" strokeWidth="2" />
              <rect x="135" y="76" width="54" height="44" fill="rgba(255,255,255,0.06)" stroke="#CBD5E1" strokeWidth="1.2" />
              <rect x="210" y="76" width="54" height="44" fill="rgba(255,255,255,0.06)" stroke="#CBD5E1" strokeWidth="1.2" />
              <rect x="172" y="160" width="56" height="60" fill="rgba(234,88,12,0.15)" stroke="#EA580C" strokeWidth="1.5" />
            </g>
          )}
          {blueprintKey === 'q12-rooftop-48' && (
            <g>
              <rect x="70" y="88" width="260" height="110" fill="rgba(56,189,248,0.08)" stroke="#38BDF8" strokeWidth="2" />
              <line x1="70" y1="124" x2="330" y2="124" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="70" y1="160" x2="330" y2="160" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="290" cy="176" r="10" fill="#EA580C" fillOpacity="0.8" stroke="#F8FAFC" strokeWidth="1.5" />
              <text x="90" y="112" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">MÀNG CHỐNG THẤM SIKA 3 LỚP</text>
              <text x="90" y="148" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">THỬ NƯỚC 48H + CỔ ỐNG</text>
            </g>
          )}
          {blueprintKey === 'tan-binh-mep' && (
            <g>
              <rect x="115" y="54" width="170" height="170" fill="rgba(255,255,255,0.03)" stroke="#CBD5E1" strokeWidth="1.5" />
              <line x1="115" y1="110" x2="285" y2="110" stroke="#64748B" strokeWidth="1.2" />
              <line x1="115" y1="166" x2="285" y2="166" stroke="#64748B" strokeWidth="1.2" />
              <path d="M 145 64 L 145 212" stroke="#EA580C" strokeWidth="3" />
              <path d="M 255 64 L 255 212" stroke="#38BDF8" strokeWidth="3" />
              <circle cx="145" cy="84" r="5" fill="#F8FAFC" />
              <circle cx="145" cy="138" r="5" fill="#F8FAFC" />
              <circle cx="145" cy="194" r="5" fill="#F8FAFC" />
              <circle cx="255" cy="84" r="5" fill="#F8FAFC" />
              <circle cx="255" cy="138" r="5" fill="#F8FAFC" />
              <circle cx="255" cy="194" r="5" fill="#F8FAFC" />
            </g>
          )}
          {blueprintKey === 'q7-drywall-75' && (
            <g>
              <rect x="70" y="70" width="260" height="145" fill="rgba(255,255,255,0.04)" stroke="#F8FAFC" strokeWidth="2" />
              <rect x="88" y="86" width="224" height="112" fill="none" stroke="#EA580C" strokeWidth="1.5" strokeDasharray="6 4" />
              <line x1="200" y1="86" x2="200" y2="198" stroke="#CBD5E1" strokeWidth="2" />
              <text x="108" y="146" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">TRẦN GIẬT CẤP</text>
              <text x="218" y="146" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">VÁCH CÁCH ÂM</text>
            </g>
          )}
          {blueprintKey === 'phu-nhuan-demo' && (
            <g>
              <rect x="75" y="74" width="250" height="136" fill="rgba(234,88,12,0.08)" stroke="#EA580C" strokeWidth="2" strokeDasharray="8 4" />
              <line x1="75" y1="74" x2="325" y2="210" stroke="rgba(203,213,225,0.35)" strokeWidth="1.2" />
              <line x1="325" y1="74" x2="75" y2="210" stroke="rgba(203,213,225,0.35)" strokeWidth="1.2" />
              <rect x="135" y="122" width="130" height="36" fill="#1E293B" stroke="#F8FAFC" strokeWidth="1.2" />
              <text x="150" y="144" fill="#F8FAFC" fontSize="10.5" fontFamily="JetBrains Mono, monospace">MẶT BẰNG TRỐNG</text>
            </g>
          )}
          {blueprintKey === 'q8-kitchen-bath' && (
            <g>
              <rect x="75" y="72" width="120" height="140" fill="rgba(234,88,12,0.08)" stroke="#F8FAFC" strokeWidth="1.8" />
              <rect x="205" y="72" width="120" height="66" fill="rgba(56,189,248,0.1)" stroke="#38BDF8" strokeWidth="1.8" />
              <rect x="205" y="146" width="120" height="66" fill="rgba(56,189,248,0.1)" stroke="#38BDF8" strokeWidth="1.8" />
              <text x="108" y="146" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">KHU BẾP</text>
              <text x="242" y="108" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">WC 01</text>
              <text x="242" y="182" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">WC 02</text>
            </g>
          )}
          {blueprintKey === 'binh-thanh-4rooms' && (
            <g>
              <rect x="70" y="70" width="260" height="144" fill="rgba(255,255,255,0.03)" stroke="#F8FAFC" strokeWidth="2" />
              <line x1="200" y1="70" x2="200" y2="214" stroke="#EA580C" strokeWidth="1.8" />
              <line x1="70" y1="142" x2="330" y2="142" stroke="#EA580C" strokeWidth="1.8" />
              <text x="106" y="110" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">PHÒNG 01</text>
              <text x="236" y="110" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">PHÒNG 02</text>
              <text x="106" y="182" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">PHÒNG 03</text>
              <text x="236" y="182" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">PHÒNG 04</text>
            </g>
          )}
        </g>

        {/* Bottom Architectural Stamp Bar */}
        <rect x="16" y="244" width="368" height="40" fill="rgba(15, 23, 42, 0.72)" />
        <line x1="16" y1="244" x2="384" y2="244" stroke="rgba(234, 88, 12, 0.6)" strokeWidth="1.2" />
        <text x="30" y="268" fill="#F8FAFC" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          {areaLabel}
        </text>
        <text x="370" y="268" textAnchor="end" fill="#CBD5E1" fontSize="11" fontFamily="JetBrains Mono, monospace">
          {locationLabel}
        </text>
      </svg>
    </div>
  );
}
