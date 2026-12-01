export function ChaosPhotoPlaceholder({ motif, number, large = false }) {
  return (
    <div className={`chaos-placeholder ${large ? 'chaos-placeholder--large' : ''}`}>
      <div className="chaos-placeholder__glow" aria-hidden="true" />

      <svg
        className="chaos-placeholder__svg"
        viewBox="0 0 180 120"
        fill="none"
        aria-hidden="true"
      >
        {/* Soft botanical corner leaves */}
        <path
          d="M22 96C32 82 42 74 56 70"
          stroke="#A8C5A0"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M34 86C26 78 28 68 38 69C42 75 40 82 34 86Z"
          fill="#A8C5A0"
          fillOpacity="0.45"
        />
        <path
          d="M158 26C148 38 140 46 128 50"
          stroke="#A8C5A0"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="144" cy="34" r="4" fill="#F2DDE3" />

        {/* Center dreamy Polaroid frame emblem (no fake people stock art) */}
        <circle cx="90" cy="56" r="28" fill="#FFFDF9" stroke="#A8C5A0" strokeWidth="1.6" strokeDasharray="3 3" />

        {(motif === 'stars-duo' || motif === 'doodle-swirl') && (
          <>
            <path d="M82 46L84.5 52.5L91 55L84.5 57.5L82 64L79.5 57.5L73 55L79.5 52.5L82 46Z" fill="#CFA659" fillOpacity="0.85" />
            <path d="M101 50L102.5 54L106.5 55.5L102.5 57L101 61L99.5 57L95.5 55.5L99.5 54L101 50Z" fill="#DCA4B5" />
          </>
        )}

        {(motif === 'lightning-laugh' || motif === 'floral-wink') && (
          <>
            <circle cx="90" cy="56" r="10" fill="#F2DDE3" />
            <circle cx="90" cy="44" r="5" fill="#FAF7EF" stroke="#A8C5A0" strokeWidth="1.2" />
            <circle cx="101" cy="52" r="5" fill="#FAF7EF" stroke="#A8C5A0" strokeWidth="1.2" />
            <circle cx="97" cy="65" r="5" fill="#FAF7EF" stroke="#A8C5A0" strokeWidth="1.2" />
            <circle cx="83" cy="65" r="5" fill="#FAF7EF" stroke="#A8C5A0" strokeWidth="1.2" />
            <circle cx="79" cy="52" r="5" fill="#FAF7EF" stroke="#A8C5A0" strokeWidth="1.2" />
            <circle cx="90" cy="56" r="4" fill="#CFA659" fillOpacity="0.7" />
          </>
        )}

        {(motif === 'rabbit-crown' || motif === 'tortoise-shield') && (
          <>
            <ellipse cx="83" cy="48" rx="4" ry="11" transform="rotate(-12 83 48)" fill="#FFFDF9" stroke="#A8C5A0" strokeWidth="1.5" />
            <ellipse cx="97" cy="48" rx="4" ry="11" transform="rotate(12 97 48)" fill="#FFFDF9" stroke="#A8C5A0" strokeWidth="1.5" />
            <circle cx="90" cy="61" r="10" fill="#FFFDF9" stroke="#A8C5A0" strokeWidth="1.5" />
            <circle cx="86.5" cy="60" r="1.2" fill="#456348" />
            <circle cx="93.5" cy="60" r="1.2" fill="#456348" />
            <ellipse cx="90" cy="62.5" rx="1.8" ry="1.1" fill="#C97D93" />
          </>
        )}

        {(motif === 'classified-seal' || motif === 'heart-leaf') && (
          <>
            <path
              d="M90 67C89.5 67 89 66.8 88.6 66.4C81.8 60.4 78 56.6 78 51.3C78 47.4 81 44.5 84.8 44.5C87 44.5 89 45.6 90 47.3C91 45.6 93 44.5 95.2 44.5C99 44.5 102 47.4 102 51.3C102 56.6 98.2 60.4 91.4 66.4C91 66.8 90.5 67 90 67Z"
              fill="#DCA4B5"
            />
            <path d="M108 42L109.5 46L113.5 47.5L109.5 49L108 53L106.5 49L102.5 47.5L106.5 46L108 42Z" fill="#CFA659" />
          </>
        )}
      </svg>

      <div className="chaos-placeholder__meta">
        <span className="chaos-placeholder__badge">Memory #{number}</span>
        <span className="chaos-placeholder__hint">
          {large ? 'Replace with your actual photo in chapterFourData.js' : 'Tap to view · Replace with photo'}
        </span>
      </div>
    </div>
  );
}
