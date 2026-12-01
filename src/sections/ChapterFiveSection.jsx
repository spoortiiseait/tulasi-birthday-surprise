import { useEffect, useRef, useState } from 'react';
import {
  CHAPTER_FIVE_META,
  LETTER_PARAGRAPHS,
  LETTER_SIGNATURE,
} from '../data/chapterFiveData';
import './ChapterFiveSection.css';

export default function ChapterFiveSection({
  onBackToChapterFour,
  onBackToCover,
  onContinueStory,
}) {
  const [envelopeState, setEnvelopeState] = useState('closed');
  const [keptClose, setKeptClose] = useState(false);
  const openTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) {
        clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleOpenLetter = () => {
    if (envelopeState !== 'closed') {
      return;
    }
    setEnvelopeState('opening');
    openTimerRef.current = setTimeout(() => {
      setEnvelopeState('opened');
    }, 620);
  };

  const handleKeepClose = () => {
    setKeptClose((prev) => !prev);
  };

  const isLetterVisible = envelopeState === 'opened';

  return (
    <article className="chapter-five" aria-labelledby="chapter-five-heading">
      {/* Layered botanical paper backing */}
      <div className="chapter-five__paper-layer chapter-five__paper-layer--sage" aria-hidden="true" />
      <div className="chapter-five__paper-layer chapter-five__paper-layer--blush" aria-hidden="true" />

      <div className="chapter-five__sheet">
        <div className="chapter-five__inner-frame" aria-hidden="true" />

        {/* Subtle ambient sparkles & hearts */}
        <div className="chapter-five__ambient" aria-hidden="true">
          <span className="chapter-five__float chapter-five__float--1">✦</span>
          <span className="chapter-five__float chapter-five__float--2">♡</span>
          <span className="chapter-five__float chapter-five__float--3">🌿</span>
        </div>

        {/* Top Navigation */}
        <header className="chapter-five__topbar chapter-five__reveal chapter-five__reveal--1">
          <div className="chapter-five__nav-group">
            <button
              type="button"
              className="chapter-five__nav-btn"
              onClick={onBackToChapterFour}
            >
              ← Back to Chapter IV
            </button>
            <button
              type="button"
              className="chapter-five__nav-btn chapter-five__nav-btn--subtle"
              onClick={onBackToCover}
            >
              Cover
            </button>
          </div>

          <span className="chapter-five__pill">{CHAPTER_FIVE_META.pill}</span>
        </header>

        {/* Chapter Title */}
        <div className="chapter-five__header chapter-five__reveal chapter-five__reveal--2">
          <p className="chapter-five__kicker">From Your Tortoise</p>
          <h1 id="chapter-five-heading" className="chapter-five__title">
            {CHAPTER_FIVE_META.title}
          </h1>
        </div>

        {/* Interactive Envelope OR Revealed Cream Letter */}
        {!isLetterVisible ? (
          <div className="envelope-stage chapter-five__reveal chapter-five__reveal--3">
            <p className="envelope-stage__preface">
              {CHAPTER_FIVE_META.preOpenMessage}
            </p>

            <div
              className={`envelope ${
                envelopeState === 'opening' ? 'envelope--opening' : ''
              }`}
              onClick={handleOpenLetter}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenLetter();
                }
              }}
              aria-label="Open sealed birthday letter envelope"
            >
              {/* Soft glow behind envelope */}
              <div className="envelope__glow" aria-hidden="true" />

              {/* Envelope Back Body */}
              <div className="envelope__pocket">
                {/* Peeking Letter Sheet */}
                <div className="envelope__peeking-sheet" aria-hidden="true">
                  <span className="envelope__peeking-line" />
                  <span className="envelope__peeking-line envelope__peeking-line--short" />
                </div>

                {/* Envelope Front Folds */}
                <div className="envelope__front-left" aria-hidden="true" />
                <div className="envelope__front-right" aria-hidden="true" />
                <div className="envelope__front-bottom" aria-hidden="true" />

                {/* Corner Address & Stamp */}
                <div className="envelope__meta" aria-hidden="true">
                  <span className="envelope__to">For: Lazy Rabbit 🐰</span>
                  <span className="envelope__stamp">Dec 6 · 🐢</span>
                </div>
              </div>

              {/* Envelope Top Flap */}
              <div className="envelope__flap" aria-hidden="true" />

              {/* Cute Heart Wax Seal */}
              <div className="envelope__wax-seal" aria-hidden="true">
                <span className="envelope__wax-heart">💗</span>
              </div>
            </div>

            <button
              type="button"
              className="envelope-stage__open-btn"
              onClick={handleOpenLetter}
              disabled={envelopeState === 'opening'}
            >
              <span>{CHAPTER_FIVE_META.openButtonLabel}</span>
            </button>
          </div>
        ) : (
          <div className="letter-stage">
            {/* Beautiful Cream Paper Letter */}
            <div className="letter-paper">
              <div className="letter-paper__corner letter-paper__corner--tl" aria-hidden="true" />
              <div className="letter-paper__corner letter-paper__corner--br" aria-hidden="true" />

              <div className="letter-paper__top-ornament" aria-hidden="true">
                <span>🌿</span>
                <span className="letter-paper__ornament-line" />
                <span>💌</span>
                <span className="letter-paper__ornament-line" />
                <span>🌿</span>
              </div>

              <div className="letter-paper__body">
                {LETTER_PARAGRAPHS.map((paragraph, index) => (
                  <p
                    key={index}
                    className={`letter-paper__paragraph ${
                      index === 0 ? 'letter-paper__paragraph--greeting' : ''
                    } ${
                      index === LETTER_PARAGRAPHS.length - 1
                        ? 'letter-paper__paragraph--closing'
                        : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <p className="letter-paper__signature">{LETTER_SIGNATURE}</p>
            </div>

            {/* Keep This Letter Close Interaction */}
            <div className="letter-keepsake">
              <button
                type="button"
                className={`letter-keepsake__btn ${
                  keptClose ? 'letter-keepsake__btn--active' : ''
                }`}
                onClick={handleKeepClose}
                aria-pressed={keptClose}
              >
                <span>{CHAPTER_FIVE_META.keepButtonLabel}</span>
              </button>

              {keptClose && (
                <div className="letter-keepsake__reveal" role="status" aria-live="polite">
                  <div className="letter-keepsake__hearts" aria-hidden="true">
                    <span className="letter-keepsake__heart letter-keepsake__heart--1">💗</span>
                    <span className="letter-keepsake__heart letter-keepsake__heart--2">💚</span>
                    <span className="letter-keepsake__heart letter-keepsake__heart--3">💗</span>
                  </div>
                  <p className="letter-keepsake__message">
                    {CHAPTER_FIVE_META.keptMessage}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Next Chapter Navigation */}
        <footer className="chapter-five__footer chapter-five__reveal chapter-five__reveal--4">
          <button
            type="button"
            className="chapter-five__cta"
            onClick={onContinueStory}
          >
            <span className="chapter-five__cta-shimmer" aria-hidden="true" />
            <span className="chapter-five__cta-label">
              {CHAPTER_FIVE_META.nextButtonLabel}
            </span>
          </button>
        </footer>
      </div>
    </article>
  );
}
