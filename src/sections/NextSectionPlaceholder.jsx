import './NextSectionPlaceholder.css';

export default function NextSectionPlaceholder({
  chapterLabel = 'Chapter II · Coming Next',
  title = 'The next chapter is waiting to be written',
  description = "You've reached the end of Chapter 1 of Tulasi's birthday storybook. Whenever you're ready, we'll build the next chapter right here.",
  backLabel = '← Back to Chapter I',
  onBackToPrevious,
  onBackToCover,
}) {
  return (
    <section
      className="placeholder-card"
      aria-labelledby="placeholder-heading"
    >
      <div className="placeholder-card__inner-frame" aria-hidden="true" />

      <div className="placeholder-card__seal" aria-hidden="true">
        <span className="placeholder-card__seal-glow" />
        <span className="placeholder-card__seal-icon">✨</span>
      </div>

      <p className="placeholder-card__eyebrow">{chapterLabel}</p>

      <h2 id="placeholder-heading" className="placeholder-card__title">
        {title}
      </h2>

      <p className="placeholder-card__copy">{description}</p>

      <div className="placeholder-card__characters" aria-hidden="true">
        <span>🐰</span>
        <span className="placeholder-card__dots">· · ·</span>
        <span>🐢</span>
      </div>

      <div className="placeholder-card__actions">
        <button
          type="button"
          className="placeholder-card__back-btn"
          onClick={onBackToPrevious || onBackToCover}
        >
          {backLabel}
        </button>

        {onBackToPrevious && onBackToCover && (
          <button
            type="button"
            className="placeholder-card__back-btn placeholder-card__back-btn--subtle"
            onClick={onBackToCover}
          >
            Back to cover
          </button>
        )}
      </div>
    </section>
  );
}
