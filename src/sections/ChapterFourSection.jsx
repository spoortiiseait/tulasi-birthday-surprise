import {
  CHAPTER_FOUR_META,
  CHAPTER_FOUR_NOTE,
  CHAOS_PHOTOS,
} from '../data/chapterFourData';
import ScrapbookPhotoViewer from '../components/scrapbook/ScrapbookPhotoViewer';
import './ChapterFourSection.css';

export default function ChapterFourSection({
  onBackToChapterThree,
  onBackToCover,
  onContinueStory,
}) {
  return (
    <article className="chapter-four" aria-labelledby="chapter-four-heading">
      {/* Layered botanical scrapbook backing sheets */}
      <div className="chapter-four__paper-layer chapter-four__paper-layer--sage" aria-hidden="true" />
      <div className="chapter-four__paper-layer chapter-four__paper-layer--blush" aria-hidden="true" />

      <div className="chapter-four__sheet">
        <div className="chapter-four__inner-frame" aria-hidden="true" />

        {/* Subtle ambient stars, hearts & leaves */}
        <div className="chapter-four__ambient" aria-hidden="true">
          <span className="chapter-four__float chapter-four__float--1">✦</span>
          <span className="chapter-four__float chapter-four__float--2">♡</span>
          <span className="chapter-four__float chapter-four__float--3">🌿</span>
        </div>

        {/* Top Navigation */}
        <header className="chapter-four__topbar chapter-four__reveal chapter-four__reveal--1">
          <div className="chapter-four__nav-group">
            <button
              type="button"
              className="chapter-four__nav-btn"
              onClick={onBackToChapterThree}
            >
              ← Back to Chapter III
            </button>
            <button
              type="button"
              className="chapter-four__nav-btn chapter-four__nav-btn--subtle"
              onClick={onBackToCover}
            >
              Cover
            </button>
          </div>

          <span className="chapter-four__pill">{CHAPTER_FOUR_META.pill}</span>
        </header>

        {/* Chapter Title & Intro */}
        <div className="chapter-four__header chapter-four__reveal chapter-four__reveal--2">
          <p className="chapter-four__kicker">
            <span aria-hidden="true">📸</span> Private Chaos Archive{' '}
            <span aria-hidden="true">😂</span>
          </p>
          <h1 id="chapter-four-heading" className="chapter-four__title">
            {CHAPTER_FOUR_META.title}
          </h1>
          <p className="chapter-four__intro">{CHAPTER_FOUR_META.intro}</p>
        </div>

        {/* FUNNY INTERACTIVE PHOTO GALLERY (8 photos, one at a time) */}
        <section
          className="chapter-four__section chapter-four__reveal chapter-four__reveal--3"
          aria-labelledby="photo-chaos-heading"
        >
          <div className="chapter-four__subhead">
            <span className="chapter-four__subpill">Memory Scrapbook</span>
            <h2 id="photo-chaos-heading" className="chapter-four__subheading">
              The Photo Chaos 📸
            </h2>
            <p className="chapter-four__subnote">
              Flip through all 8 memories one Polaroid at a time 😂
            </p>
          </div>

          <ScrapbookPhotoViewer
            photos={CHAOS_PHOTOS}
            endingMessage="And that's another memory with my Lazy Rabbit. 🐰💚"
            variant="chaos"
          />
        </section>

        {/* Botanical Divider */}
        <div className="chapter-four__divider" aria-hidden="true">
          <span className="chapter-four__divider-line" />
          <span className="chapter-four__divider-mark">📸 ✦ 🌿</span>
          <span className="chapter-four__divider-line" />
        </div>

        {/* A LITTLE NOTE 💌 */}
        <section
          className="chapter-four__note-section chapter-four__reveal chapter-four__reveal--4"
          aria-labelledby="ch4-note-heading"
        >
          <div className="ch4-note-back" aria-hidden="true" />
          <div className="ch4-note-card">
            <span className="note-tape note-tape--rose ch4-note-card__tape-l" aria-hidden="true" />
            <span className="note-tape note-tape--sage ch4-note-card__tape-r" aria-hidden="true" />

            <h2 id="ch4-note-heading" className="ch4-note-card__heading">
              {CHAPTER_FOUR_NOTE.heading}
            </h2>
            <p className="ch4-note-card__text">
              {CHAPTER_FOUR_NOTE.paragraph}
            </p>
            <p className="ch4-note-card__closing">
              {CHAPTER_FOUR_NOTE.closing}
            </p>
          </div>
        </section>

        {/* Chapter Four Final Button */}
        <footer className="chapter-four__footer chapter-four__reveal chapter-four__reveal--5">
          <button
            type="button"
            className="chapter-four__cta"
            onClick={onContinueStory}
          >
            <span className="chapter-four__cta-shimmer" aria-hidden="true" />
            <span className="chapter-four__cta-label">
              {CHAPTER_FOUR_NOTE.buttonLabel}
            </span>
          </button>
        </footer>
      </div>
    </article>
  );
}
