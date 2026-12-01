import { useState } from 'react';
import { ChaosPhotoPlaceholder } from './ChaosMediaDecor';
import { resolveAssetUrl } from '../../utils/assetUrl';
import './ScrapbookPhotoViewer.css';

const TRANSITION_SPARKLES = [
  { id: 'sp1', left: '16%', delay: '0s', symbol: '💗' },
  { id: 'sp2', left: '38%', delay: '0.12s', symbol: '✦' },
  { id: 'sp3', left: '64%', delay: '0.06s', symbol: '💚' },
  { id: 'sp4', left: '84%', delay: '0.18s', symbol: '✨' },
];

/**
 * Interactive single-photo Polaroid scrapbook viewer.
 * Displays one photo at a time with smooth fade/zoom/slide/rotate transitions,
 * floating heart/sparkle accents, Previous/Next navigation, and a counter.
 */
export default function ScrapbookPhotoViewer({
  photos,
  endingMessage = null,
  variant = 'default',
  emptyPlaceholderRender = null,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState('next');
  const [transitionKey, setTransitionKey] = useState(0);

  const safeIndex = Math.min(currentIndex, Math.max(0, photos.length - 1));
  const currentPhoto = photos[safeIndex];
  const total = photos.length;
  const isFirst = safeIndex === 0;
  const isLast = safeIndex === total - 1;

  const handlePrev = () => {
    if (isFirst || total <= 1) return;
    setDirection('prev');
    setCurrentIndex((prev) => Math.max(0, prev - 1));
    setTransitionKey((k) => k + 1);
  };

  const handleNext = () => {
    if (isLast || total <= 1) return;
    setDirection('next');
    setCurrentIndex((prev) => Math.min(total - 1, prev + 1));
    setTransitionKey((k) => k + 1);
  };

  if (!currentPhoto) return null;

  return (
    <div className={`scrapbook-viewer scrapbook-viewer--${variant}`}>
      <div className="scrapbook-viewer__stage">
        {/* Subtle floating hearts & sparkles on photo change */}
        {transitionKey > 0 && (
          <div key={`burst-${transitionKey}`} className="scrapbook-viewer__sparkles" aria-hidden="true">
            {TRANSITION_SPARKLES.map((item) => (
              <span
                key={item.id}
                className="scrapbook-viewer__sparkle"
                style={{ left: item.left, animationDelay: item.delay }}
              >
                {item.symbol}
              </span>
            ))}
          </div>
        )}

        {/* Single Polaroid Frame */}
        <figure
          key={`${currentPhoto.id}-${transitionKey}`}
          className={`scrapbook-polaroid ${
            transitionKey > 0 ? `scrapbook-polaroid--enter-${direction}` : ''
          }`}
          style={{ '--polaroid-tilt': currentPhoto.tilt || '-1deg' }}
        >
          <span
            className={`note-tape note-tape--${currentPhoto.tapeTone || 'cream'} scrapbook-polaroid__tape`}
            aria-hidden="true"
          />

          <div className="scrapbook-polaroid__window">
            {currentPhoto.photoSrc ? (
              <img
                src={resolveAssetUrl(currentPhoto.photoSrc)}
                alt={currentPhoto.photoAlt || currentPhoto.caption}
                className="scrapbook-polaroid__img"
              />
            ) : emptyPlaceholderRender ? (
              emptyPlaceholderRender(currentPhoto)
            ) : (
              <ChaosPhotoPlaceholder
                motif={currentPhoto.motif || 'heart-leaf'}
                number={currentPhoto.number || '01'}
                large
              />
            )}
          </div>

          <figcaption className="scrapbook-polaroid__caption">
            {currentPhoto.caption}
          </figcaption>
        </figure>
      </div>

      {/* Navigation Controls & Counter */}
      <div className="scrapbook-viewer__controls">
        <button
          type="button"
          className="scrapbook-viewer__nav-btn"
          onClick={handlePrev}
          disabled={isFirst || total <= 1}
          aria-label="Previous photo"
        >
          ← Previous
        </button>

        <span className="scrapbook-viewer__counter" aria-live="polite">
          {safeIndex + 1} / {total}
        </span>

        <button
          type="button"
          className="scrapbook-viewer__nav-btn"
          onClick={handleNext}
          disabled={isLast || total <= 1}
          aria-label="Next photo"
        >
          Next →
        </button>
      </div>

      {/* Cute ending message on last photo (when provided) */}
      {endingMessage && isLast && (
        <p className="scrapbook-viewer__ending" role="status" aria-live="polite">
          {endingMessage}
        </p>
      )}
    </div>
  );
}
