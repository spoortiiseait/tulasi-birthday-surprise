import { useEffect, useRef, useState } from 'react';
import { audioManager } from '../../utils/audioManager';
import './CakeCutting.css';

const CUT_CONFETTI = [
  { id: 'cc1', left: '8%',  delay: '0s',    dur: '2.8s', tone: 'blush',  shape: 'petal'  },
  { id: 'cc2', left: '19%', delay: '0.2s',  dur: '3.1s', tone: 'sage',   shape: 'dot'    },
  { id: 'cc3', left: '31%', delay: '0.07s', dur: '2.6s', tone: 'gold',   shape: 'ribbon' },
  { id: 'cc4', left: '45%', delay: '0.35s', dur: '3.3s', tone: 'blush',  shape: 'dot'    },
  { id: 'cc5', left: '57%', delay: '0.15s', dur: '2.9s', tone: 'sage',   shape: 'petal'  },
  { id: 'cc6', left: '69%', delay: '0.42s', dur: '3.0s', tone: 'gold',   shape: 'ribbon' },
  { id: 'cc7', left: '81%', delay: '0.25s', dur: '2.7s', tone: 'blush',  shape: 'petal'  },
  { id: 'cc8', left: '91%', delay: '0.5s',  dur: '3.2s', tone: 'sage',   shape: 'dot'    },
];

const CUT_HEARTS = [
  { id: 'ch1', left: '22%', delay: '0.1s',  symbol: '💗' },
  { id: 'ch2', left: '48%', delay: '0.4s',  symbol: '✨' },
  { id: 'ch3', left: '74%', delay: '0.25s', symbol: '💚' },
  { id: 'ch4', left: '86%', delay: '0.55s', symbol: '🍰' },
];

/* Cream piping pearls along the intact bottom rim (excluding the 18°–52° cut wedge) */
const BOTTOM_PEARLS_INTACT = [
  175, 160, 145, 130, 115, 100, 88, 79, // left curve
  192, 208, 224,                        // front-center up to 52° (x≈237)
  273,                                  // right edge above 18° (x≈270)
].map((cx) => {
  const dx = (cx - 175) / 100;
  const dy = Math.sqrt(Math.max(0, 1 - dx * dx)) * 34;
  return { cx, cy: 174 + dy };
});

/* Cream piping pearls along the intact top rim (excluding the 18°–52° cut wedge) */
const TOP_PIPING_DOTS = [
  175, 155, 135, 115, 98, 86,
  195, 215, 230,
  267,
  // back half
  100, 125, 150, 175, 200, 225, 250,
].map((cx, i) => {
  const isBack = i >= 10;
  const dx = (cx - 175) / 94;
  const dy = Math.sqrt(Math.max(0, 1 - dx * dx)) * 30;
  return { cx, cy: isBack ? 102 - dy : 102 + dy };
});

/**
 * CakeCutting — round pastel-pink birthday cake with 1 lit candle,
 * realistic diagonal knife slice, and a small triangular slice moving
 * outward onto a serving plate while the rest of the cake stays intact.
 *
 * phase flow: 'idle' → 'cutting' → 'sliced' → 'revealed'
 */
export default function CakeCutting({ onDone, isDone = false }) {
  const [phase, setPhase] = useState('idle');
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const handleCut = () => {
    if (phase !== 'idle') return;
    audioManager.playSfx('cut');
    setPhase('cutting');
  };

  useEffect(() => {
    if (phase === 'cutting') {
      const id = setTimeout(() => setPhase('sliced'), 1500);
      return () => clearTimeout(id);
    }
    if (phase === 'sliced') {
      const id = setTimeout(() => {
        setPhase('revealed');
        onDoneRef.current?.();
      }, 1300);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [phase]);

  const isCutting = phase === 'cutting';
  const isSliced = phase === 'sliced' || phase === 'revealed';

  return (
    <div className="cake-cut-wrapper">
      {/* ── IDLE: Show CTA button ── */}
      {phase === 'idle' && (
        <button
          type="button"
          className="cake-cut__cta"
          onClick={handleCut}
          aria-label="Cut the birthday cake"
        >
          <span className="cake-cut__cta-shimmer" aria-hidden="true" />
          <span className="cake-cut__cta-label">Time to cut your cake! 🎂</span>
        </button>
      )}

      {/* ── CUTTING / SLICED / REVEALED: Animated round cake scene ── */}
      {phase !== 'idle' && (
        <div className="cake-cut__scene">
          {/* Confetti burst when slice separates */}
          {isSliced && (
            <div className="cake-cut__confetti-overlay" aria-hidden="true">
              {CUT_CONFETTI.map((p) => (
                <span
                  key={p.id}
                  className={`cut-confetti cut-confetti--${p.tone} cut-confetti--${p.shape}`}
                  style={{ left: p.left, animationDelay: p.delay, animationDuration: p.dur }}
                />
              ))}
              {CUT_HEARTS.map((h) => (
                <span
                  key={h.id}
                  className="cut-heart-float"
                  style={{ left: h.left, animationDelay: h.delay }}
                >
                  {h.symbol}
                </span>
              ))}
            </div>
          )}

          {/*
            SVG viewBox: 440 x 260
            Round pastel-pink cake centered at (175, 102), rx=100, ry=34, height=72.
            Small triangular wedge cut from front-right (18° to 52°):
              Center O = (175, 102)
              Point  A = (270.1, 112.5)
              Point  B = (236.6, 128.8)
          */}
          <svg
            className="cake-cut__svg"
            viewBox="0 0 440 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label={
              isSliced
                ? 'Round pastel-pink birthday cake with one small slice cut out onto a plate'
                : 'Round pastel-pink birthday cake being sliced'
            }
          >
            <defs>
              {/* Pastel-pink cake gradients */}
              <linearGradient id="pinkSideGrad" x1="75" y1="102" x2="275" y2="174" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FBE3EC" />
                <stop offset="55%" stopColor="#F5C2D3" />
                <stop offset="100%" stopColor="#E9A8BE" />
              </linearGradient>
              <radialGradient id="pinkTopGrad" cx="45%" cy="40%" r="65%">
                <stop offset="0%" stopColor="#FFF0F5" />
                <stop offset="65%" stopColor="#FAD4E1" />
                <stop offset="100%" stopColor="#F1B7CA" />
              </radialGradient>
              <linearGradient id="creamStandGrad" x1="115" y1="190" x2="235" y2="235" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFFDF9" />
                <stop offset="1" stopColor="#E6EFE2" />
              </linearGradient>
              <linearGradient id="spongeWallBack" x1="175" y1="102" x2="270" y2="184" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FCE9C9" />
                <stop offset="1" stopColor="#F3D4A3" />
              </linearGradient>
              <linearGradient id="spongeWallLeft" x1="175" y1="102" x2="237" y2="200" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F4D8AD" />
                <stop offset="1" stopColor="#E7C28D" />
              </linearGradient>
              <linearGradient id="knifeBladeGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#E8ECEF" />
                <stop offset="45%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#BCC5CC" />
              </linearGradient>
              <radialGradient id="candleFlameGrad" cx="50%" cy="60%" r="55%">
                <stop offset="0%" stopColor="#FFF9C4" />
                <stop offset="55%" stopColor="#FFD166" />
                <stop offset="100%" stopColor="#F48C06" stopOpacity="0" />
              </radialGradient>

              <filter id="roundCakeShadow" x="-15%" y="-15%" width="130%" height="140%">
                <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#456348" floodOpacity="0.14" />
              </filter>
              <filter id="sliceDropShadow" x="-25%" y="-25%" width="150%" height="160%">
                <feDropShadow dx="4" dy="7" stdDeviation="5" floodColor="#456348" floodOpacity="0.18" />
              </filter>

              {/* ClipPath that punches out ONLY the 18°–52° front-right wedge when sliced */}
              <clipPath id="cakeMissingWedgeClip">
                <path d="M 0 0 H 440 V 260 H 0 Z M 175 102 L 270.1 112.5 L 270.1 215 L 236.6 215 L 236.6 128.8 Z" clipRule="evenodd" />
              </clipPath>
            </defs>

            {/* ── CAKE STAND & PLATTER ── */}
            <g filter="url(#roundCakeShadow)">
              <ellipse cx="175" cy="228" rx="58" ry="8" fill="#D5E4CF" stroke="#A8C5A0" strokeWidth="1.4" />
              <path
                d="M142 225 C156 218 162 204 162 196 H188 C188 204 194 218 208 225 Z"
                fill="url(#creamStandGrad)"
                stroke="#A8C5A0"
                strokeWidth="1.4"
              />
              <ellipse cx="175" cy="196" rx="126" ry="26" fill="#FFFDF9" stroke="#C4D9BD" strokeWidth="1.8" />
              <ellipse cx="175" cy="195" rx="116" ry="22" fill="none" stroke="#F2DDE3" strokeWidth="1.2" />
            </g>

            {/* ── SMALL SERVING PLATE (appears for the removed slice) ── */}
            {isSliced && (
              <g className="cake-cut__serve-plate">
                <ellipse cx="326" cy="212" rx="56" ry="16" fill="#FFFDF9" stroke="#A8C5A0" strokeWidth="1.6" />
                <ellipse cx="326" cy="211" rx="46" ry="12" fill="none" stroke="#F2DDE3" strokeWidth="1.2" />
              </g>
            )}

            {/* ── INTACT MAIN ROUND CAKE (with triangular gap exposed when sliced) ── */}
            <g className="cake-cut__whole-cake">
              {/* Main outer cake body: clipped ONLY when sliced so the wedge is truly gone */}
              <g clipPath={isSliced ? 'url(#cakeMissingWedgeClip)' : undefined}>
                {/* Cylinder side wall */}
                <path
                  d="M 75 102 V 174 A 100 34 0 0 0 275 174 V 102 Z"
                  fill="url(#pinkSideGrad)"
                  stroke="#E3A2B7"
                  strokeWidth="1.5"
                />

                {/* Soft cream drip / frosting wave around side */}
                <path
                  d="M 75 114 C 92 126, 108 118, 124 128 C 140 138, 155 124, 175 135 C 192 144, 212 128, 228 135 C 245 142, 260 120, 275 114 V 102 H 75 Z"
                  fill="#FFF7FA"
                  opacity="0.72"
                />

                {/* Top elliptical face */}
                <ellipse
                  cx="175"
                  cy="102"
                  rx="100"
                  ry="34"
                  fill="url(#pinkTopGrad)"
                  stroke="#E8ADC1"
                  strokeWidth="1.5"
                />

                {/* Inner cream border ring on top */}
                <ellipse
                  cx="175"
                  cy="102"
                  rx="86"
                  ry="27"
                  fill="none"
                  stroke="#FFFDF9"
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                  opacity="0.85"
                />

                {/* Cute cream piping pearls along bottom rim */}
                <g fill="#FFFDF9" stroke="#E8ADC1" strokeWidth="0.9">
                  {BOTTOM_PEARLS_INTACT.map((p, idx) => (
                    <circle key={`bp-${idx}`} cx={p.cx} cy={p.cy} r="4.8" />
                  ))}
                </g>

                {/* Cute cream piping pearls along top rim */}
                <g fill="#FFFDF9" stroke="#F0C1D0" strokeWidth="0.8">
                  {TOP_PIPING_DOTS.map((p, idx) => (
                    <circle key={`tp-${idx}`} cx={p.cx} cy={p.cy} r="3.2" />
                  ))}
                </g>

                {/* Pastel sprinkles & tiny strawberry/heart accents on intact top */}
                <circle cx="122" cy="96" r="2.5" fill="#E4BF74" />
                <circle cx="145" cy="114" r="2.5" fill="#A8C5A0" />
                <circle cx="202" cy="86" r="2.4" fill="#E4BF74" />
                <circle cx="132" cy="84" r="2.3" fill="#DCA4B5" />
                <path
                  d="M 114 112 C 114 108 119 106 121 109 C 123 106 128 108 128 112 C 128 116 121 120 121 120 C 121 120 114 116 114 112 Z"
                  fill="#E488A5"
                  stroke="#FFFDF9"
                  strokeWidth="0.9"
                />
              </g>

              {/* ── EXPOSED TRIANGULAR GAP INTERIOR WALLS (visible once slice is cut) ── */}
              {isSliced && (
                <g className="cake-cut__gap-walls">
                  {/* Back-right cut face: O(175,102) -> A(270.1,112.5) -> A_bot(270.1,184.5) -> O_bot(175,174) */}
                  <polygon
                    points="175,102 270.1,112.5 270.1,184.5 175,174"
                    fill="url(#spongeWallBack)"
                    stroke="#E3A2B7"
                    strokeWidth="1.1"
                  />
                  {/* Pink cream filling stripes on back-right face */}
                  <line x1="175" y1="128" x2="270.1" y2="138.5" stroke="#F4B6C9" strokeWidth="4" />
                  <line x1="175" y1="152" x2="270.1" y2="162.5" stroke="#FFFDF9" strokeWidth="3.5" />

                  {/* Front-left cut face: O(175,102) -> B(236.6,128.8) -> B_bot(236.6,200.8) -> O_bot(175,174) */}
                  <polygon
                    points="175,102 236.6,128.8 236.6,200.8 175,174"
                    fill="url(#spongeWallLeft)"
                    stroke="#DC98AE"
                    strokeWidth="1.1"
                  />
                  {/* Pink cream filling stripes on front-left face */}
                  <line x1="175" y1="128" x2="236.6" y2="154.8" stroke="#EEAAC0" strokeWidth="4" />
                  <line x1="175" y1="152" x2="236.6" y2="178.8" stroke="#FFF8F4" strokeWidth="3.5" />
                </g>
              )}

              {/* ── SINGLE LIT CANDLE NEAR CENTER OF CAKE ── */}
              <g className="cake-cut__single-candle">
                {/* Candle base icing */}
                <ellipse cx="168" cy="96" rx="8" ry="3.2" fill="#FFFDF9" stroke="#E8ADC1" strokeWidth="0.9" />
                {/* Candle wax body */}
                <rect x="163" y="58" width="10" height="38" rx="3.5" fill="#FFFDF9" stroke="#E8ADC1" strokeWidth="1.2" />
                {/* Cute pastel pink diagonal stripes */}
                <path d="M163.5 67 L172.5 63 M163.5 77 L172.5 73 M163.5 87 L172.5 83" stroke="#F2A7BE" strokeWidth="2.4" strokeLinecap="round" />
                {/* Wick */}
                <line x1="168" y1="58" x2="168" y2="52" stroke="#5A4A42" strokeWidth="1.5" strokeLinecap="round" />
                {/* Soft aura */}
                <circle cx="168" cy="43" r="12" fill="url(#candleFlameGrad)" className="cake-cut__flame-glow" />
                {/* Flame */}
                <path
                  className="cake-cut__flame"
                  d="M168 32 C173 39, 173 47, 168 49 C163 47, 163 39, 168 32 Z"
                  fill="#FFB703"
                  stroke="#FB8500"
                  strokeWidth="0.8"
                />
                <path
                  d="M168 38 C170.5 42, 170.5 46, 168 47.5 C165.5 46, 165.5 42, 168 38 Z"
                  fill="#FFF3B0"
                />
              </g>
            </g>

            {/* ── REMOVED SMALL TRIANGULAR SLICE (moves outward onto plate & stays visible) ── */}
            {isSliced && (
              <g className="cake-cut__wedge" filter="url(#sliceDropShadow)">
                {/* Left exposed sponge face of the slice (matches cut wall) */}
                <polygon
                  points="175,102 236.6,128.8 236.6,200.8 175,174"
                  fill="url(#spongeWallLeft)"
                  stroke="#DC98AE"
                  strokeWidth="1.1"
                />
                <line x1="175" y1="128" x2="236.6" y2="154.8" stroke="#EEAAC0" strokeWidth="4" />
                <line x1="175" y1="152" x2="236.6" y2="178.8" stroke="#FFF8F4" strokeWidth="3.5" />

                {/* Curved outer pink frosting wall (B -> A -> A_bot -> B_bot) */}
                <path
                  d="M 236.6 128.8 A 100 34 0 0 0 270.1 112.5 V 184.5 A 100 34 0 0 1 236.6 200.8 Z"
                  fill="url(#pinkSideGrad)"
                  stroke="#E3A2B7"
                  strokeWidth="1.3"
                />
                {/* Cream pearls on bottom of slice */}
                <circle cx="246" cy="197" r="4.4" fill="#FFFDF9" stroke="#E8ADC1" strokeWidth="0.9" />
                <circle cx="261" cy="190" r="4.4" fill="#FFFDF9" stroke="#E8ADC1" strokeWidth="0.9" />

                {/* Top triangular frosting face */}
                <path
                  d="M 175 102 L 270.1 112.5 A 100 34 0 0 1 236.6 128.8 Z"
                  fill="url(#pinkTopGrad)"
                  stroke="#E8ADC1"
                  strokeWidth="1.3"
                />
                {/* Piping pearl & sprinkle on slice top */}
                <circle cx="248" cy="117" r="3" fill="#FFFDF9" stroke="#F0C1D0" strokeWidth="0.8" />
                <circle cx="222" cy="115" r="2.2" fill="#E4BF74" />
              </g>
            )}

            {/* ── DIAGONAL CUTTING LINE FLASH (during 'cutting') ── */}
            {isCutting && (
              <g className="cake-cut__cut-trace">
                <line
                  x1="175"
                  y1="102"
                  x2="255"
                  y2="122"
                  stroke="#FFFDF9"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* ── REALISTIC DIAGONAL CAKE KNIFE ──
                During 'cutting': animates diagonally through the front-right cut.
                During 'sliced'/'revealed': rests diagonally beside the cake & plate. */}
            <g
              className={`cake-cut__knife ${
                isCutting ? 'cake-cut__knife--slicing' : 'cake-cut__knife--resting'
              }`}
            >
              {/* Knife blade + handle drawn at a diagonal ~34° angle */}
              <g transform="translate(242, 96) rotate(-32)">
                {/* Blade */}
                <path
                  d="M -68 0 L 14 -6 L 14 7 L -62 7 C -68 7 -72 4 -68 0 Z"
                  fill="url(#knifeBladeGrad)"
                  stroke="#AAB4BC"
                  strokeWidth="1"
                />
                {/* Blade shine */}
                <line x1="-58" y1="-1" x2="10" y2="-3" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.8" />
                {/* Bolster */}
                <rect x="13" y="-6" width="7" height="14" rx="2" fill="#7DA377" stroke="#456348" strokeWidth="0.9" />
                {/* Sage handle */}
                <rect x="20" y="-5" width="42" height="12" rx="6" fill="#A8C5A0" stroke="#7DA377" strokeWidth="1.3" />
                <line x1="27" y1="-1" x2="54" y2="-1" stroke="rgba(255,253,249,0.65)" strokeWidth="2" strokeLinecap="round" />
              </g>
            </g>
          </svg>

          {/* Sharing message + next button */}
          {isSliced && (
            <div className="cake-cut__share-msg" aria-live="polite">
              <p className="cake-cut__share-text">
                Birthday cake without sharing? Absolutely not! 😂🎂
              </p>
              {phase === 'revealed' && !isDone && (
                <button
                  type="button"
                  className="cake-cut__next-btn"
                  onClick={() => {
                    audioManager.playSfx('pop');
                    onDone?.();
                  }}
                >
                  <span className="cake-cut__next-shimmer" aria-hidden="true" />
                  <span className="cake-cut__next-label">Wait... one more question 🥹💗</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
