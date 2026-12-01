import {
  CHAPTER_ONE_STORY,
  FRIENDSHIP_TIMELINE,
} from '../data/chapterOneMemories';
import {
  PolaroidArtwork,
  StickerBadge,
} from '../components/scrapbook/ScrapbookDecor';
import { resolveAssetUrl } from '../utils/assetUrl';
import './ChapterOneSection.css';

export default function ChapterOneSection({ onBackToCover, onContinueStory }) {
  return (
    <article className="chapter-one" aria-labelledby="chapter-one-heading">
      {/* Subtle layered scrapbook paper backing sheets */}
      <div className="chapter-one__paper-layer chapter-one__paper-layer--lavender" aria-hidden="true" />
      <div className="chapter-one__paper-layer chapter-one__paper-layer--rose" aria-hidden="true" />

      {/* Main scrapbook container */}
      <div className="chapter-one__sheet">
        <div className="chapter-one__inner-frame" aria-hidden="true" />

        {/* Ambient floating sparkles & hearts inside the scrapbook margin */}
        <div className="chapter-one__ambient" aria-hidden="true">
          <span className="chapter-one__float-heart chapter-one__float-heart--1">♡</span>
          <span className="chapter-one__float-heart chapter-one__float-heart--2">♡</span>
          <span className="chapter-one__float-sparkle chapter-one__float-sparkle--1">✦</span>
          <span className="chapter-one__float-sparkle chapter-one__float-sparkle--2">✦</span>
        </div>

        {/* Top navigation row */}
        <header className="chapter-one__topbar chapter-one__reveal chapter-one__reveal--1">
          <button
            type="button"
            className="chapter-one__back-link"
            onClick={onBackToCover}
          >
            ← Back to cover
          </button>

          <span className="chapter-one__chapter-pill">
            {CHAPTER_ONE_STORY.chapterTag}
          </span>
        </header>

        {/* Chapter Theme Header */}
        <div className="chapter-one__header chapter-one__reveal chapter-one__reveal--2">
          <p className="chapter-one__kicker">
            <span aria-hidden="true">🐰</span> Our Friendship Scrapbook{' '}
            <span aria-hidden="true">🐢</span>
          </p>
          <h1 id="chapter-one-heading" className="chapter-one__theme-quote">
            {CHAPTER_ONE_STORY.themeQuote}
          </h1>
          <p className="chapter-one__lead">{CHAPTER_ONE_STORY.leadNote}</p>
        </div>

        {/* Highlighted Heartfelt Note — Layered Paper Card */}
        <div className="chapter-one__letter-wrap chapter-one__reveal chapter-one__reveal--3">
          <div className="chapter-one__letter-back" aria-hidden="true" />
          <div className="chapter-one__letter-card">
            <span className="washi-tape washi-tape--top-left washi-tape--rose" aria-hidden="true" />
            <span className="washi-tape washi-tape--top-right washi-tape--lavender" aria-hidden="true" />

            <p className="chapter-one__passage-text">
              {CHAPTER_ONE_STORY.highlightedPassage[0]}
            </p>
            <p className="chapter-one__passage-closing">
              {CHAPTER_ONE_STORY.highlightedPassage[1]}
            </p>
          </div>
        </div>

        {/* Visual Friendship Timeline (3 Stages) */}
        <div
          className="chapter-one__timeline"
          aria-label="Friendship timeline from 6th standard to today"
        >
          <div className="chapter-one__timeline-spine" aria-hidden="true" />

          {FRIENDSHIP_TIMELINE.map((stage, index) => (
            <section
              key={stage.id}
              className={`timeline-stage timeline-stage--${
                index % 2 === 0 ? 'left' : 'right'
              } chapter-one__reveal chapter-one__reveal--${index + 4}`}
              aria-labelledby={`${stage.id}-title`}
            >
              {/* Timeline center node */}
              <div className="timeline-stage__node" aria-hidden="true">
                <span>{stage.stepNumber}</span>
              </div>

              {/* Story Note Paper Card */}
              <div className="timeline-stage__story-card">
                <div className="timeline-stage__card-head">
                  <span className="timeline-stage__badge">{stage.badge}</span>
                  <StickerBadge type={stage.sticker} />
                </div>

                <h2 id={`${stage.id}-title`} className="timeline-stage__title">
                  {stage.title}
                </h2>
                <p className="timeline-stage__note">{stage.note}</p>
              </div>

              {/* Polaroid Photo Frame */}
              <figure
                className="polaroid-frame"
                style={{ '--polaroid-tilt': stage.tilt }}
              >
                <span
                  className={`washi-tape washi-tape--center washi-tape--${stage.tapeTone}`}
                  aria-hidden="true"
                />

                <div className="polaroid-frame__window">
                  {stage.photoSrc ? (
                    <img
                      src={resolveAssetUrl(stage.photoSrc)}
                      alt={stage.photoAlt}
                      className="polaroid-frame__img"
                      loading="lazy"
                    />
                  ) : (
                    <PolaroidArtwork
                      stageId={stage.id}
                      label={stage.photoLabel}
                      hint={stage.placeholderHint}
                    />
                  )}
                </div>

                <figcaption className="polaroid-frame__caption">
                  {stage.photoCaption}
                </figcaption>
              </figure>
            </section>
          ))}
        </div>

        {/* Chapter 1 Footer CTA */}
        <footer className="chapter-one__footer chapter-one__reveal chapter-one__reveal--7">
          <p className="chapter-one__footer-note">
            Every page with you has been my favorite one so far.
          </p>

          <button
            type="button"
            className="chapter-one__cta"
            onClick={onContinueStory}
          >
            <span className="chapter-one__cta-shimmer" aria-hidden="true" />
            <span className="chapter-one__cta-label">Continue our story →</span>
          </button>
        </footer>
      </div>
    </article>
  );
}
