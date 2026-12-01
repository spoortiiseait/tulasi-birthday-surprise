export function PolaroidArtwork({ stageId, label, hint }) {
  return (
    <div className={`polaroid-placeholder polaroid-placeholder--${stageId}`}>
      {/* Soft pastel paper grain & glow */}
      <div className="polaroid-placeholder__glow" aria-hidden="true" />

      {/* Stage-specific dreamy storybook SVG motif */}
      {stageId === 'stage-1' && (
        <svg
          className="polaroid-placeholder__motif"
          viewBox="0 0 180 130"
          fill="none"
          aria-hidden="true"
        >
          {/* Cute open notebook + stars for 6th Standard */}
          <rect
            x="40"
            y="26"
            width="100"
            height="78"
            rx="12"
            fill="#FFFDFB"
            stroke="#ECC7D7"
            strokeWidth="2"
          />
          <line x1="90" y1="28" x2="90" y2="102" stroke="#E9D5EC" strokeWidth="1.8" strokeDasharray="3 3" />
          <path d="M54 48H80M54 60H77M54 72H73" stroke="#E3A5BD" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M101 50H126M101 62H122" stroke="#BFA5E7" strokeWidth="2.4" strokeLinecap="round" />
          {/* Tiny heart doodle inside notebook */}
          <path
            d="M114 84C113.7 84 113.4 83.9 113.1 83.6C109.7 80.6 108 78.7 108 76.2C108 74.3 109.5 72.9 111.3 72.9C112.4 72.9 113.4 73.5 114 74.3C114.6 73.5 115.6 72.9 116.7 72.9C118.5 72.9 120 74.3 120 76.2C120 78.7 118.3 80.6 114.9 83.6C114.6 83.9 114.3 84 114 84Z"
            fill="#EE8CB0"
          />
          {/* Floating sparkles */}
          <path
            d="M27 36L29 42L35 44L29 46L27 52L25 46L19 44L25 42L27 36Z"
            fill="#F5C97B"
          />
          <path
            d="M154 24L155.5 28.5L160 30L155.5 31.5L154 36L152.5 31.5L148 30L152.5 28.5L154 24Z"
            fill="#E794B4"
          />
          <circle cx="152" cy="92" r="3.5" fill="#C7ADEB" />
        </svg>
      )}

      {stageId === 'stage-2' && (
        <svg
          className="polaroid-placeholder__motif"
          viewBox="0 0 180 130"
          fill="none"
          aria-hidden="true"
        >
          {/* Dreamy secret envelope & floating hearts for Growing Up */}
          <rect
            x="40"
            y="38"
            width="100"
            height="66"
            rx="12"
            fill="#FFFDFD"
            stroke="#DEC5EE"
            strokeWidth="2"
          />
          <path
            d="M42 42L90 76L138 42"
            stroke="#DFC4EE"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Wax seal heart */}
          <circle cx="90" cy="74" r="11" fill="#FAD7E4" />
          <path
            d="M90 80C89.7 80 89.4 79.9 89.2 79.7C86.4 77.2 85 75.7 85 73.6C85 72.1 86.2 71 87.7 71C88.6 71 89.5 71.5 90 72.2C90.5 71.5 91.4 71 92.3 71C93.8 71 95 72.1 95 73.6C95 75.7 93.6 77.2 90.8 79.7C90.6 79.9 90.3 80 90 80Z"
            fill="#DC6E96"
          />
          {/* Laughing stars & mini hearts floating out */}
          <path
            d="M66 24C65.8 24 65.5 23.9 65.3 23.7C62.8 21.5 61.5 20 61.5 18.2C61.5 16.8 62.6 15.8 64 15.8C64.9 15.8 65.6 16.2 66 16.9C66.4 16.2 67.1 15.8 68 15.8C69.4 15.8 70.5 16.8 70.5 18.2C70.5 20 69.2 21.5 66.7 23.7C66.5 23.9 66.2 24 66 24Z"
            fill="#F097B7"
          />
          <path
            d="M114 21L116 26L121 28L116 30L114 35L112 30L107 28L112 26L114 21Z"
            fill="#F4C775"
          />
          <circle cx="30" cy="70" r="3" fill="#BFA3EC" />
          <circle cx="152" cy="58" r="3.5" fill="#F29FBE" />
        </svg>
      )}

      {stageId === 'stage-3' && (
        <svg
          className="polaroid-placeholder__motif"
          viewBox="0 0 180 130"
          fill="none"
          aria-hidden="true"
        >
          {/* Starlight arc connecting two paths */}
          <path
            d="M34 86C56 44 124 44 146 86"
            stroke="#DFB8DC"
            strokeWidth="2"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          {/* Left glowing constellation node */}
          <circle cx="36" cy="86" r="14" fill="#FFF8FB" stroke="#F0B7CE" strokeWidth="1.8" />
          <path
            d="M36 92C35.7 92 35.4 91.9 35.2 91.7C32.4 89.2 31 87.7 31 85.6C31 84.1 32.2 83 33.7 83C34.6 83 35.5 83.5 36 84.2C36.5 83.5 37.4 83 38.3 83C39.8 83 41 84.1 41 85.6C41 87.7 39.6 89.2 36.8 91.7C36.6 91.9 36.3 92 36 92Z"
            fill="#E47DA3"
          />
          {/* Right glowing constellation node */}
          <circle cx="144" cy="86" r="14" fill="#FBF8FF" stroke="#CDB7EE" strokeWidth="1.8" />
          <path
            d="M144 77L146 83L152 85L146 87L144 93L142 87L136 85L142 83L144 77Z"
            fill="#A687DB"
          />
          {/* Center glowing star */}
          <path
            d="M90 36L93 45L102 48L93 51L90 60L87 51L78 48L87 45L90 36Z"
            fill="#F6CF7D"
          />
          <circle cx="62" cy="40" r="2.5" fill="#F29FBE" />
          <circle cx="119" cy="40" r="2.5" fill="#BFA3EC" />
        </svg>
      )}

      <div className="polaroid-placeholder__meta">
        <span className="polaroid-placeholder__label">{label}</span>
        <span className="polaroid-placeholder__hint">{hint}</span>
      </div>
    </div>
  );
}

export function StickerBadge({ type }) {
  if (type === 'ribbon') {
    return (
      <span className="scrapbook-sticker scrapbook-sticker--rose" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M16 15C10 9 5 12 7 18C9 22 14 19 16 15Z"
            fill="#F39CBE"
          />
          <path
            d="M16 15C22 9 27 12 25 18C23 22 18 19 16 15Z"
            fill="#F39CBE"
          />
          <path d="M14 17L10 26M18 17L22 26" stroke="#D96B96" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="16" cy="15.5" r="3.2" fill="#FCE2EC" stroke="#D96B96" strokeWidth="1.5" />
        </svg>
      </span>
    );
  }

  if (type === 'heart-sparkle') {
    return (
      <span className="scrapbook-sticker scrapbook-sticker--lavender" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M16 25C15.6 25 15.2 24.8 14.9 24.5C9.8 20 7 17 7 12.9C7 10 9.3 7.8 12.1 7.8C13.8 7.8 15.2 8.7 16 9.9C16.8 8.7 18.2 7.8 19.9 7.8C22.7 7.8 25 10 25 12.9C25 17 22.2 20 17.1 24.5C16.8 24.8 16.4 25 16 25Z"
            fill="#EB85AC"
          />
          <path
            d="M24 5L25 7.5L27.5 8.5L25 9.5L24 12L23 9.5L20.5 8.5L23 7.5L24 5Z"
            fill="#F5C97B"
          />
        </svg>
      </span>
    );
  }

  return (
    <span className="scrapbook-sticker scrapbook-sticker--cream" aria-hidden="true">
      <svg viewBox="0 0 36 32" fill="none">
        {/* Cute mini bunny ears + tiny star */}
        <ellipse cx="14" cy="10" rx="2.6" ry="6.2" transform="rotate(-10 14 10)" fill="#FFF9F7" stroke="#E4A7C0" strokeWidth="1.4" />
        <ellipse cx="21" cy="10" rx="2.6" ry="6.2" transform="rotate(10 21 10)" fill="#FFF9F7" stroke="#E4A7C0" strokeWidth="1.4" />
        <circle cx="17.5" cy="19" r="6.8" fill="#FFF9F7" stroke="#E4A7C0" strokeWidth="1.4" />
        <circle cx="15.3" cy="18.5" r="0.9" fill="#593C56" />
        <circle cx="19.7" cy="18.5" r="0.9" fill="#593C56" />
        <ellipse cx="17.5" cy="20.2" rx="1.4" ry="0.9" fill="#EA86AA" />
        <path
          d="M29 19L30 21.5L32.5 22.5L30 23.5L29 26L28 23.5L25.5 22.5L28 21.5L29 19Z"
          fill="#F5C97B"
        />
      </svg>
    </span>
  );
}
