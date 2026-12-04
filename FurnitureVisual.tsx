import { useId } from 'react';

export type FurnitureIllustrationId =
  | 'mvule-coffee-table'
  | 'velvet-armchair'
  | 'fluted-tv-console'
  | 'walnut-nightstand';

interface FurnitureVisualProps {
  illustrationId: FurnitureIllustrationId;
  title: string;
}

export function FurnitureVisual({ illustrationId, title }: FurnitureVisualProps) {
  const uid = useId().replace(/:/g, '');

  switch (illustrationId) {
    case 'mvule-coffee-table':
      return (
        <svg
          viewBox="0 0 400 280"
          role="img"
          aria-label={title}
          className="w-full h-full object-cover"
        >
          <defs>
            <linearGradient id={`${uid}-bg-mvule`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F6EFE6" />
              <stop offset="55%" stopColor="#EAE0D2" />
              <stop offset="100%" stopColor="#DFD0BC" />
            </linearGradient>
            <radialGradient id={`${uid}-sun-mvule`} cx="0.25" cy="0.2" r="0.75">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-mvule-wood`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9C643B" />
              <stop offset="50%" stopColor="#7C4B28" />
              <stop offset="100%" stopColor="#5C3419" />
            </linearGradient>
            <linearGradient id={`${uid}-glass-top`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
              <stop offset="50%" stopColor="#D7EDF7" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#A9D3E6" stopOpacity="0.58" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill={`url(#${uid}-bg-mvule)`} />
          <rect width="400" height="280" fill={`url(#${uid}-sun-mvule)`} />
          {/* Floor */}
          <rect y="205" width="400" height="75" fill="#D5C4AD" fillOpacity="0.45" />
          {/* Woven Rug */}
          <ellipse cx="200" cy="222" rx="148" ry="30" fill="#C7B293" fillOpacity="0.65" />
          {/* Cast Shadow */}
          <ellipse cx="204" cy="212" rx="95" ry="18" fill="#5A402A" fillOpacity="0.18" />
          {/* Sculpted Mvule Wood Pedestal Legs */}
          <path d="M132 140 L118 205 L136 205 L154 140 Z" fill={`url(#${uid}-mvule-wood)`} />
          <path d="M268 140 L282 205 L264 205 L246 140 Z" fill={`url(#${uid}-mvule-wood)`} />
          <path d="M188 142 L184 210 L216 210 L212 142 Z" fill="#6B3E20" />
          {/* Cross Stretcher */}
          <ellipse cx="200" cy="182" rx="64" ry="12" fill="none" stroke="#7C4B28" strokeWidth="7" />
          {/* Mvule Rim */}
          <ellipse cx="200" cy="134" rx="112" ry="30" fill={`url(#${uid}-mvule-wood)`} />
          {/* Tempered Glass Top */}
          <ellipse
            cx="200"
            cy="128"
            rx="108"
            ry="27"
            fill={`url(#${uid}-glass-top)`}
            stroke="#E8F4FA"
            strokeWidth="2.5"
          />
          {/* Specular Reflection on Glass */}
          <path
            d="M126 122 Q175 110 242 117"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Coffee Book & Ceramic Cup */}
          <rect x="148" y="114" width="54" height="10" rx="2" fill="#2A14B4" opacity="0.85" />
          <rect x="152" y="107" width="46" height="8" rx="2" fill="#F8F9FF" />
          <ellipse cx="238" cy="121" rx="12" ry="4" fill="#FFFFFF" />
          <path d="M229 107 L247 107 L244 121 L232 121 Z" fill="#E8DFD1" />
          <ellipse cx="238" cy="107" rx="9" ry="3" fill="#6F4423" />
        </svg>
      );

    case 'velvet-armchair':
      return (
        <svg
          viewBox="0 0 400 280"
          role="img"
          aria-label={title}
          className="w-full h-full object-cover"
        >
          <defs>
            <linearGradient id={`${uid}-bg-chair`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FAF3F5" />
              <stop offset="60%" stopColor="#EFE3E8" />
              <stop offset="100%" stopColor="#E4D4DC" />
            </linearGradient>
            <linearGradient id={`${uid}-blush-velvet`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E99BB3" />
              <stop offset="55%" stopColor="#D87B98" />
              <stop offset="100%" stopColor="#B85C79" />
            </linearGradient>
            <linearGradient id={`${uid}-blush-seat`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F0ACBF" />
              <stop offset="100%" stopColor="#CC6D8B" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill={`url(#${uid}-bg-chair)`} />
          {/* Wall & Sunlight Arch */}
          <path d="M90 210 L90 70 A110 110 0 0 1 310 70 L310 210 Z" fill="#FFFFFF" fillOpacity="0.45" />
          {/* Floor */}
          <rect y="210" width="400" height="70" fill="#DBC9D0" fillOpacity="0.55" />
          {/* Shadow */}
          <ellipse cx="200" cy="222" rx="88" ry="15" fill="#784256" fillOpacity="0.18" />
          {/* Tapered Timber Legs with Brass Tips */}
          <path d="M138 184 L126 222 L134 222 L147 184 Z" fill="#5D3A24" />
          <path d="M262 184 L274 222 L266 222 L253 184 Z" fill="#5D3A24" />
          <rect x="125" y="216" width="9" height="6" rx="1" fill="#D4AF37" />
          <rect x="266" y="216" width="9" height="6" rx="1" fill="#D4AF37" />
          {/* Scalloped Velvet Backrest */}
          <path
            d="M126 146 Q126 66 200 66 Q274 66 274 146 L264 176 L136 176 Z"
            fill={`url(#${uid}-blush-velvet)`}
          />
          {/* Channel Tufting Lines */}
          <path d="M162 76 Q160 114 162 144" stroke="#A64D69" strokeWidth="2.5" opacity="0.5" fill="none" />
          <path d="M200 68 L200 144" stroke="#A64D69" strokeWidth="2.5" opacity="0.5" fill="none" />
          <path d="M238 76 Q240 114 238 144" stroke="#A64D69" strokeWidth="2.5" opacity="0.5" fill="none" />
          {/* Armrests */}
          <path d="M114 134 Q114 114 134 114 L142 174 L118 176 Z" fill="#C96A88" />
          <path d="M286 134 Q286 114 266 114 L258 174 L282 176 Z" fill="#C96A88" />
          {/* Plush Seat Cushion */}
          <rect x="128" y="142" width="144" height="34" rx="14" fill={`url(#${uid}-blush-seat)`} />
          {/* Base Apron */}
          <rect x="122" y="168" width="156" height="20" rx="8" fill="#B85C79" />
          {/* Accent Cushion */}
          <rect
            x="166"
            y="108"
            width="52"
            height="38"
            rx="10"
            transform="rotate(-8 192 127)"
            fill="#FFF8F4"
            stroke="#E6D8D0"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'fluted-tv-console':
      return (
        <svg
          viewBox="0 0 400 280"
          role="img"
          aria-label={title}
          className="w-full h-full object-cover"
        >
          <defs>
            <linearGradient id={`${uid}-bg-console`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5F1EB" />
              <stop offset="100%" stopColor="#E4DDD3" />
            </linearGradient>
            <linearGradient id={`${uid}-oak-console`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#C99662" />
              <stop offset="50%" stopColor="#B8824C" />
              <stop offset="100%" stopColor="#9C6938" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill={`url(#${uid}-bg-console)`} />
          {/* Subtle Wall Screen / Frame Hint */}
          <rect x="108" y="34" width="184" height="104" rx="6" fill="#182230" />
          <rect x="114" y="40" width="172" height="92" rx="3" fill="#243247" />
          <path d="M126 52 L195 52 L145 124 L126 124 Z" fill="#FFFFFF" opacity="0.06" />
          {/* Floor */}
          <rect y="218" width="400" height="62" fill="#D4C9BA" fillOpacity="0.55" />
          <ellipse cx="200" cy="228" rx="145" ry="12" fill="#5A4632" fillOpacity="0.16" />
          {/* Console Legs */}
          <rect x="68" y="200" width="8" height="26" rx="2" fill="#4A3321" />
          <rect x="324" y="200" width="8" height="26" rx="2" fill="#4A3321" />
          <rect x="196" y="200" width="8" height="24" rx="2" fill="#4A3321" />
          {/* Main Console Body */}
          <rect x="52" y="148" width="296" height="56" rx="6" fill={`url(#${uid}-oak-console)`} />
          <rect x="50" y="144" width="300" height="8" rx="3" fill="#D5A675" />
          {/* Left Fluted Door */}
          <rect x="60" y="156" width="84" height="40" rx="3" fill="#AE7843" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line
              key={`l-${i}`}
              x1={68 + i * 10}
              y1="158"
              x2={68 + i * 10}
              y2="194"
              stroke="#7E5126"
              strokeWidth="2.5"
            />
          ))}
          {/* Center Open Shelf */}
          <rect x="152" y="156" width="96" height="40" rx="3" fill="#3D2A1A" />
          <line x1="152" y1="176" x2="248" y2="176" stroke="#9C6938" strokeWidth="3" />
          {/* Right Fluted Door */}
          <rect x="256" y="156" width="84" height="40" rx="3" fill="#AE7843" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line
              key={`r-${i}`}
              x1={264 + i * 10}
              y1="158"
              x2={264 + i * 10}
              y2="194"
              stroke="#7E5126"
              strokeWidth="2.5"
            />
          ))}
          {/* Brass Pulls */}
          <circle cx="137" cy="176" r="2.5" fill="#E8C66B" />
          <circle cx="263" cy="176" r="2.5" fill="#E8C66B" />
          {/* Ceramic Vase & Foliage on Console */}
          <path d="M84 144 Q80 124 88 118 L98 118 Q106 124 102 144 Z" fill="#F8F6F0" />
          <path d="M93 118 Q84 96 72 92" stroke="#4D7C5B" strokeWidth="2.5" fill="none" />
          <path d="M94 118 Q104 94 114 96" stroke="#4D7C5B" strokeWidth="2.5" fill="none" />
          <ellipse cx="74" cy="92" rx="7" ry="4" fill="#5D8F6B" transform="rotate(-25 74 92)" />
          <ellipse cx="112" cy="96" rx="7" ry="4" fill="#5D8F6B" transform="rotate(20 112 96)" />
        </svg>
      );

    case 'walnut-nightstand':
    default:
      return (
        <svg
          viewBox="0 0 400 280"
          role="img"
          aria-label={title}
          className="w-full h-full object-cover"
        >
          <defs>
            <linearGradient id={`${uid}-bg-nightstand`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F4EFE9" />
              <stop offset="100%" stopColor="#E1D6C9" />
            </linearGradient>
            <linearGradient id={`${uid}-walnut-wood`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7B4E34" />
              <stop offset="55%" stopColor="#5F3923" />
              <stop offset="100%" stopColor="#462817" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill={`url(#${uid}-bg-nightstand)`} />
          {/* Warm Lamp Glow */}
          <circle cx="176" cy="86" r="72" fill="#FFE6B3" fillOpacity="0.45" />
          {/* Floor */}
          <rect y="220" width="400" height="60" fill="#CFC0AE" fillOpacity="0.55" />
          <ellipse cx="200" cy="230" rx="88" ry="12" fill="#442A1B" fillOpacity="0.18" />
          {/* Tapered Walnut Legs */}
          <path d="M136 200 L128 230 L136 230 L145 200 Z" fill="#462817" />
          <path d="M264 200 L272 230 L264 230 L255 200 Z" fill="#462817" />
          {/* Nightstand Cabinet */}
          <rect x="122" y="124" width="156" height="80" rx="8" fill={`url(#${uid}-walnut-wood)`} />
          <rect x="118" y="118" width="164" height="10" rx="4" fill="#8B5A3C" />
          {/* Soft-Close Drawers */}
          <rect x="132" y="134" width="136" height="28" rx="4" fill="#694028" stroke="#4D2D1B" strokeWidth="1.5" />
          <rect x="132" y="168" width="136" height="28" rx="4" fill="#694028" stroke="#4D2D1B" strokeWidth="1.5" />
          {/* Minimal Brass Pulls */}
          <rect x="184" y="146" width="32" height="4" rx="2" fill="#E3C16B" />
          <rect x="184" y="180" width="32" height="4" rx="2" fill="#E3C16B" />
          {/* Bedside Ceramic Lamp */}
          <ellipse cx="176" cy="115" rx="14" ry="5" fill="#E8DFD3" />
          <path d="M164 115 Q162 96 176 92 Q190 96 188 115 Z" fill="#EFE7DA" />
          <path d="M150 90 L160 56 L192 56 L202 90 Z" fill="#FFFBF2" stroke="#E0D4C3" strokeWidth="1.5" />
          {/* Stacked Books & Mug */}
          <rect x="218" y="111" width="36" height="7" rx="2" fill="#006780" />
          <rect x="222" y="104" width="30" height="7" rx="2" fill="#F8F9FF" />
        </svg>
      );
  }
}
