import './BirthdayCake.css';

const FLAME_SPARKLES = [
  { id: 'sp1', className: 'candle__sparkle candle__sparkle--1', symbol: '✦' },
  { id: 'sp2', className: 'candle__sparkle candle__sparkle--2', symbol: '✧' },
  { id: 'sp3', className: 'candle__sparkle candle__sparkle--3', symbol: '✨' },
  { id: 'sp4', className: 'candle__sparkle candle__sparkle--4', symbol: '✦' },
];

export default function BirthdayCake({ isLit, onLightCandle }) {
  return (
    <div className={`cake-scene ${isLit ? 'cake-scene--lit' : 'cake-scene--unlit'}`}>
      {/* Soft golden aura behind the cake (brightens smoothly when lit) */}
      <div className="cake-scene__aura" aria-hidden="true" />

      {/* Decorative stars & tiny flowers around the cake */}
      <div className="cake-scene__decor" aria-hidden="true">
        <span className="cake-decor cake-decor--1">✦</span>
        <span className="cake-decor cake-decor--2">🌸</span>
        <span className="cake-decor cake-decor--3">✧</span>
        <span className="cake-decor cake-decor--4">🌿</span>
      </div>

      <div className="cake-wrapper">
        {/* Single Center Candle */}
        <div
          className={`single-candle ${isLit ? 'single-candle--lit' : 'single-candle--unlit'}`}
          aria-label={isLit ? 'Birthday candle, lit with a warm golden flame' : 'Birthday candle, unlit'}
        >
          {/* Flame, Golden Glow & Tiny Sparkles */}
          <span className="single-candle__top" aria-hidden="true">
            <span className="single-candle__glow" />
            <span className="single-candle__flame" />
            {isLit &&
              FLAME_SPARKLES.map((sp) => (
                <span key={sp.id} className={sp.className}>
                  {sp.symbol}
                </span>
              ))}
          </span>

          {/* Wick */}
          <span className="single-candle__wick" aria-hidden="true" />

          {/* Pastel Pink & Cream Striped Wax Stick */}
          <span className="single-candle__stick" aria-hidden="true" />
        </div>

        {/* Pastel Pink Birthday Cake with Cream Decorations */}
        <svg
          className="cake-svg"
          viewBox="0 0 340 205"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Pastel pink birthday cake with cream piping decorations and a single center candle"
        >
          <defs>
            <linearGradient id="pinkTopTierGrad" x1="84" y1="18" x2="256" y2="78" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFF0F5" />
              <stop offset="1" stopColor="#F6C6D6" />
            </linearGradient>

            <linearGradient id="pinkBottomTierGrad" x1="52" y1="76" x2="288" y2="154" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FCE3EC" />
              <stop offset="1" stopColor="#F1B7CA" />
            </linearGradient>

            <linearGradient id="creamStandGradSingle" x1="28" y1="158" x2="312" y2="195" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFDF9" />
              <stop offset="1" stopColor="#E6EFE2" />
            </linearGradient>

            <filter id="cakeShadowSingle" x="-10%" y="-10%" width="120%" height="130%">
              <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#456348" floodOpacity="0.14" />
            </filter>
          </defs>

          <g filter="url(#cakeShadowSingle)">
            {/* Cake Stand Base */}
            <path
              d="M124 188H216C202 184 190 174 188 164H152C150 174 138 184 124 188Z"
              fill="url(#creamStandGradSingle)"
              stroke="#A8C5A0"
              strokeWidth="1.6"
            />
            <ellipse cx="170" cy="190" rx="54" ry="7" fill="#E6EFE2" stroke="#A8C5A0" strokeWidth="1.4" />

            {/* Cake Stand Platter */}
            <rect
              x="28"
              y="154"
              width="284"
              height="14"
              rx="7"
              fill="#FFFDF9"
              stroke="#C4D9BD"
              strokeWidth="1.8"
            />

            {/* Bottom Cake Tier (Pastel Pink) */}
            <rect
              x="52"
              y="76"
              width="236"
              height="78"
              rx="18"
              fill="url(#pinkBottomTierGrad)"
              stroke="#E6B2C3"
              strokeWidth="1.8"
            />

            {/* Bottom Tier Cream Drip Frosting */}
            <path
              d="M52 90C52 82 58 76 66 76H274C282 76 288 82 288 90V96C279 102 271 99 266 93C261 103 250 104 244 95C238 106 226 107 220 96C213 108 199 108 192 97C185 109 170 109 163 97C156 108 142 108 135 96C128 106 116 106 110 95C103 104 92 103 87 94C81 101 70 102 64 95C59 99 54 98 52 96V90Z"
              fill="#FFFDF9"
              stroke="#F2DDE3"
              strokeWidth="1.3"
            />

            {/* Decorative Piped Cream Pearls at Bottom Edge */}
            <g fill="#FFFDF9" stroke="#E8B8C8" strokeWidth="1">
              <circle cx="68" cy="151" r="5" />
              <circle cx="88" cy="151" r="5" />
              <circle cx="108" cy="151" r="5" />
              <circle cx="128" cy="151" r="5" />
              <circle cx="148" cy="151" r="5" />
              <circle cx="168" cy="151" r="5" />
              <circle cx="188" cy="151" r="5" />
              <circle cx="208" cy="151" r="5" />
              <circle cx="228" cy="151" r="5" />
              <circle cx="248" cy="151" r="5" />
              <circle cx="268" cy="151" r="5" />
            </g>

            {/* Little Botanical Leaves & Cream Flowers on Bottom Tier */}
            <path d="M98 128C92 120 98 112 106 118C106 125 103 128 98 128Z" fill="#A8C5A0" opacity="0.85" />
            <circle cx="108" cy="126" r="4.5" fill="#FFFDF9" />
            <circle cx="108" cy="126" r="1.8" fill="#E488A5" />

            <path d="M242 128C248 120 242 112 234 118C234 125 237 128 242 128Z" fill="#A8C5A0" opacity="0.85" />
            <circle cx="232" cy="126" r="4.5" fill="#FFFDF9" />
            <circle cx="232" cy="126" r="1.8" fill="#E488A5" />

            {/* Fondant Heart Centerpiece */}
            <path
              d="M170 137C169.4 137 168.8 136.7 168.3 136.2C160.2 129.1 156 124.7 156 118.4C156 113.8 159.5 110.4 164 110.4C166.6 110.4 169 111.7 170 113.6C171 111.7 173.4 110.4 176 110.4C180.5 110.4 184 113.8 184 118.4C184 124.7 179.8 129.1 171.7 136.2C171.2 136.7 170.6 137 170 137Z"
              fill="#FFFDF9"
              stroke="#E488A5"
              strokeWidth="1.5"
            />

            {/* Top Cake Tier (Pastel Pink) */}
            <rect
              x="84"
              y="18"
              width="172"
              height="60"
              rx="16"
              fill="url(#pinkTopTierGrad)"
              stroke="#E6B2C3"
              strokeWidth="1.8"
            />

            {/* Top Tier Cream Scallop Icing */}
            <path
              d="M84 31C84 24 90 18 97 18H243C250 18 256 24 256 31V36C247 42 239 40 233 34C226 44 214 44 208 35C201 46 188 46 181 36C174 47 160 47 153 36C146 46 133 46 127 35C120 43 108 43 102 34C96 40 89 40 84 36V31Z"
              fill="#FFFDF9"
              stroke="#F2DDE3"
              strokeWidth="1.3"
            />

            {/* Tiny Golden Stars & Sprinkles on Top Tier */}
            <circle cx="122" cy="58" r="2.6" fill="#E4BF74" opacity="0.9" />
            <circle cx="170" cy="56" r="2.8" fill="#FFFDF9" opacity="0.95" />
            <circle cx="218" cy="58" r="2.6" fill="#A8C5A0" opacity="0.9" />
            <path
              d="M146 52L147.6 56L151.6 57.6L147.6 59.2L146 63.2L144.4 59.2L140.4 57.6L144.4 56L146 52Z"
              fill="#E4BF74"
            />
            <path
              d="M194 52L195.6 56L199.6 57.6L195.6 59.2L194 63.2L192.4 59.2L188.4 57.6L192.4 56L194 52Z"
              fill="#E4BF74"
            />
          </g>
        </svg>

        {/* Light Candle CTA (shown only while unlit) */}
        {!isLit && (
          <button
            type="button"
            className="light-candle-btn"
            onClick={onLightCandle}
          >
            <span className="light-candle-btn__shimmer" aria-hidden="true" />
            <span className="light-candle-btn__label">Light your birthday candle ✨</span>
          </button>
        )}
      </div>
    </div>
  );
}
