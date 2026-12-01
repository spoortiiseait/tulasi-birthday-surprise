import { useState } from 'react';
import {
  CHAPTER_THREE_META,
  FRIENDSHIP_MEMORY_GALLERY,
  LITTLE_THINGS_CARDS,
  PART_ONE_HEADER,
  PART_TWO_TEMPLE,
  TEMPLE_MEMORY_GALLERY,
} from '../data/chapterThreeData';
import ScrapbookPhotoViewer from '../components/scrapbook/ScrapbookPhotoViewer';
import './ChapterThreeSection.css';

export default function ChapterThreeSection({
  onBackToChapterTwo,
  onBackToCover,
  onContinueStory,
}) {
  const [openCards, setOpenCards] = useState({});
  const [placeRevealed, setPlaceRevealed] = useState(false);

  const toggleCard = (id) => {
    setOpenCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const openedCount = Object.values(openCards).filter(Boolean).length;

  return (
    <article className="chapter-three" aria-labelledby="chapter-three-heading">
      {/* Layered botanical scrapbook backing sheets */}
      <div className="chapter-three__paper-layer chapter-three__paper-layer--sage" aria-hidden="true" />
      <div className="chapter-three__paper-layer chapter-three__paper-layer--blush" aria-hidden="true" />

      <div className="chapter-three__sheet">
        <div className="chapter-three__inner-frame" aria-hidden="true" />

        {/* Ambient floating sparkles & hearts */}
        <div className="chapter-three__ambient" aria-hidden="true">
          <span className="chapter-three__sparkle chapter-three__sparkle--1">✦</span>
          <span className="chapter-three__sparkle chapter-three__sparkle--2">♡</span>
          <span className="chapter-three__sparkle chapter-three__sparkle--3">✧</span>
        </div>

        {/* Top navigation bar */}
        <header className="chapter-three__topbar chapter-three__reveal chapter-three__reveal--1">
          <div className="chapter-three__nav-group">
            <button
              type="button"
              className="chapter-three__nav-btn"
              onClick={onBackToChapterTwo}
            >
              ← Back to Chapter II
            </button>
            <button
              type="button"
              className="chapter-three__nav-btn chapter-three__nav-btn--subtle"
              onClick={onBackToCover}
            >
              Cover
            </button>
          </div>

          <span className="chapter-three__pill">{CHAPTER_THREE_META.pill}</span>
        </header>

        {/* Chapter Title */}
        <div className="chapter-three__header chapter-three__reveal chapter-three__reveal--2">
          <p className="chapter-three__kicker">Scrapbook Notes &amp; Heartfelt Keepsakes</p>
          <h1 id="chapter-three-heading" className="chapter-three__title">
            {CHAPTER_THREE_META.title}
          </h1>
        </div>

        {/* PART ONE: LITTLE THINGS I LOVE ABOUT YOU */}
        <section
          className="chapter-three__part-one chapter-three__reveal chapter-three__reveal--3"
          aria-labelledby="part-one-heading"
        >
          <div className="part-one__intro-box">
            <h2 id="part-one-heading" className="part-one__heading">
              {PART_ONE_HEADER.heading}
            </h2>
            <p className="part-one__intro">{PART_ONE_HEADER.intro}</p>
            <div className="part-one__progress">
              <span>
                {openedCount === LITTLE_THINGS_CARDS.length
                  ? 'All 6 little notes opened 💚'
                  : `${openedCount} of ${LITTLE_THINGS_CARDS.length} notes opened · Tap any card`}
              </span>
            </div>
          </div>

          {/* 6 Interactive Scrapbook Note Cards */}
          <div className="notes-grid">
            {LITTLE_THINGS_CARDS.map((card, index) => {
              const isOpen = Boolean(openCards[card.id]);
              return (
                <button
                  key={card.id}
                  type="button"
                  className={`love-note ${isOpen ? 'love-note--open' : ''}`}
                  style={{ '--note-delay': `${0.08 * index}s` }}
                  onClick={() => toggleCard(card.id)}
                  aria-expanded={isOpen}
                >
                  <span
                    className={`note-tape note-tape--${card.tapeTone}`}
                    aria-hidden="true"
                  />

                  <div className="love-note__top">
                    <span className="love-note__num">{card.number}</span>
                    <span className="love-note__stamp" aria-hidden="true">
                      {card.stamp}
                    </span>
                  </div>

                  <h3 className="love-note__title">{card.title}</h3>

                  {/* Smooth unfold / reveal message body */}
                  <div className="love-note__body-wrap">
                    <div className="love-note__body-inner">
                      <div className="love-note__divider" aria-hidden="true">
                        <span>❀</span>
                      </div>
                      <p className="love-note__message">{card.message}</p>
                    </div>
                  </div>

                  <div className="love-note__footer">
                    <span className="love-note__hint">
                      {isOpen ? 'Tap to close ↑' : 'Tap to open 💌'}
                    </span>
                    <span className="love-note__seal" aria-hidden="true">
                      {isOpen ? '🌸' : '✿'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Botanical Transition Divider */}
        <div className="chapter-three__transition-divider" aria-hidden="true">
          <span className="chapter-three__divider-line" />
          <span className="chapter-three__divider-leaf">🌿 ✿ 🌿</span>
          <span className="chapter-three__divider-line" />
        </div>

        {/* PART TWO: OUR LITTLE PLACE */}
        <section
          className={`sanctuary ${
            placeRevealed ? 'sanctuary--revealed' : ''
          } chapter-three__reveal chapter-three__reveal--4`}
          aria-labelledby="part-two-heading"
        >
          {/* Soft sunlight halo & peaceful floating blossoms/leaves */}
          <div className="sanctuary__sunlight" aria-hidden="true" />
          <div className="sanctuary__particles" aria-hidden="true">
            <span className="sanctuary__petal sanctuary__petal--1">🌸</span>
            <span className="sanctuary__petal sanctuary__petal--2">🌿</span>
            <span className="sanctuary__petal sanctuary__petal--3">✦</span>
            <span className="sanctuary__petal sanctuary__petal--4">🌼</span>
          </div>

          <div className="sanctuary__header">
            <span className="sanctuary__tag">Hirekerur, Karnataka</span>
            <h2 id="part-two-heading" className="sanctuary__heading">
              {PART_TWO_TEMPLE.heading}
            </h2>
          </div>

          {/* Gallery 1: Durga Devi Temple Memory (1 photo, interactive Polaroid viewer) */}
          <ScrapbookPhotoViewer
            photos={TEMPLE_MEMORY_GALLERY}
            emptyPlaceholderRender={() => (
              <div className="temple-placeholder">
                <div className="temple-placeholder__glow" aria-hidden="true" />
                <svg
                  className="temple-placeholder__botanical"
                  viewBox="0 0 220 120"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="110" cy="48" r="28" fill="#FFFDF9" fillOpacity="0.88" />
                  <circle cx="110" cy="48" r="38" stroke="#F5E2AE" strokeWidth="1.5" strokeDasharray="3 4" />
                  <path
                    d="M44 76C68 58 90 52 110 52C130 52 152 58 176 76"
                    stroke="#A8C5A0"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path d="M58 68C52 56 60 46 72 52C72 62 66 68 58 68Z" fill="#A8C5A0" fillOpacity="0.55" />
                  <path d="M162 68C168 56 160 46 148 52C148 62 154 68 162 68Z" fill="#A8C5A0" fillOpacity="0.55" />
                  <path d="M82 57C78 46 88 38 98 46C96 55 89 58 82 57Z" fill="#A8C5A0" fillOpacity="0.45" />
                  <path d="M138 57C142 46 132 38 122 46C124 55 131 58 138 57Z" fill="#A8C5A0" fillOpacity="0.45" />
                  <circle cx="110" cy="48" r="8" fill="#F2DDE3" />
                  <circle cx="110" cy="48" r="3.2" fill="#FFFDF9" />
                  <circle cx="74" cy="60" r="4.5" fill="#F2DDE3" />
                  <circle cx="146" cy="60" r="4.5" fill="#F2DDE3" />
                  <path
                    d="M110 14L112 20L118 22L112 24L110 30L108 24L102 22L108 20L110 14Z"
                    fill="#CFA659"
                    fillOpacity="0.75"
                  />
                </svg>

                <div className="temple-placeholder__meta">
                  <span className="temple-placeholder__place">
                    {PART_TWO_TEMPLE.placeLabel}
                  </span>
                  <span className="temple-placeholder__hint">
                    {PART_TWO_TEMPLE.placeholderHint}
                  </span>
                </div>
              </div>
            )}
          />

          {/* Interactive Reveal Button */}
          <div className="sanctuary__action">
            <button
              type="button"
              className="sanctuary__reveal-btn"
              onClick={() => setPlaceRevealed((prev) => !prev)}
              aria-expanded={placeRevealed}
            >
              <span>{PART_TWO_TEMPLE.buttonLabel}</span>
            </button>
          </div>

          {/* Smoothly Revealed Peaceful Memory Passage */}
          <div
            className={`sanctuary__memory-wrap ${
              placeRevealed ? 'sanctuary__memory-wrap--open' : ''
            }`}
          >
            <div className="sanctuary__memory-inner">
              <div className="sanctuary__memory-card">
                <div className="sanctuary__memory-glow" aria-hidden="true" />
                {PART_TWO_TEMPLE.paragraphs.map((paragraph, i) => (
                  <p key={i} className="sanctuary__paragraph">
                    {paragraph}
                  </p>
                ))}
                <p className="sanctuary__closing-line">
                  {PART_TWO_TEMPLE.closingLine}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Botanical Divider before Second Photo Gallery */}
        <div className="chapter-three__transition-divider" aria-hidden="true">
          <span className="chapter-three__divider-line" />
          <span className="chapter-three__divider-leaf">📸 ✿ 💚</span>
          <span className="chapter-three__divider-line" />
        </div>

        {/* PART THREE: OUR OTHER FRIENDSHIP MEMORY (1 photo, separate gallery) */}
        <section
          className="sanctuary chapter-three__reveal chapter-three__reveal--4"
          aria-labelledby="part-three-heading"
        >
          <div className="sanctuary__header">
            <span className="sanctuary__tag">Friendship Keepsake</span>
            <h2 id="part-three-heading" className="sanctuary__heading">
              Another Little Memory 💚
            </h2>
          </div>

          <ScrapbookPhotoViewer
            photos={FRIENDSHIP_MEMORY_GALLERY}
            emptyPlaceholderRender={(photo) => (
              <div className="temple-placeholder">
                <div className="temple-placeholder__glow" aria-hidden="true" />
                <div className="temple-placeholder__meta">
                  <span className="temple-placeholder__place">
                    {photo.placeholderTitle}
                  </span>
                  <span className="temple-placeholder__hint">
                    {photo.placeholderHint}
                  </span>
                </div>
              </div>
            )}
          />
        </section>

        {/* Chapter Three Ending */}
        <footer className="chapter-three__footer chapter-three__reveal chapter-three__reveal--5">
          <p className="chapter-three__concluding-line">
            {CHAPTER_THREE_META.closingConcludingLine}
          </p>

          <button
            type="button"
            className="chapter-three__cta"
            onClick={onContinueStory}
          >
            <span className="chapter-three__cta-shimmer" aria-hidden="true" />
            <span className="chapter-three__cta-label">
              {CHAPTER_THREE_META.nextButtonLabel}
            </span>
          </button>
        </footer>
      </div>
    </article>
  );
}
