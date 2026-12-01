import LazyRabbitIllustration from '../components/illustrations/LazyRabbitIllustration';
import './LandingSection.css';

export default function LandingSection({ onOpenSurprise }) {
  return (
    <section className="landing-card" aria-labelledby="landing-heading">
      {/* Subtle inner storybook frame */}
      <div className="landing-card__inner-frame" aria-hidden="true" />

      {/* Subtle Tortoise & Birthday Keepsake Pill */}
      <div className="landing-card__badge landing-card__reveal landing-card__reveal--1">
        <span className="landing-card__badge-icon" aria-hidden="true">
          🐢
        </span>
        <span>From your Tortoise · December 6</span>
      </div>

      {/* Main Text */}
      <p className="landing-card__eyebrow landing-card__reveal landing-card__reveal--2">
        A little surprise for you...
      </p>

      {/* Main Character Illustration (Lazy Rabbit + Subtle Tortoise) */}
      <div className="landing-card__illustration landing-card__reveal landing-card__reveal--3">
        <LazyRabbitIllustration />
      </div>

      {/* Main Heading */}
      <h1
        id="landing-heading"
        className="landing-card__title landing-card__reveal landing-card__reveal--4"
      >
        For my Lazy Rabbit <span className="landing-card__emoji" aria-hidden="true">🐰</span>
      </h1>

      {/* Subtitle */}
      <p className="landing-card__subtitle landing-card__reveal landing-card__reveal--5">
        A little world made just for you, Tulasi.
      </p>

      {/* Primary CTA Button */}
      <div className="landing-card__actions landing-card__reveal landing-card__reveal--6">
        <button
          type="button"
          className="landing-card__cta"
          onClick={onOpenSurprise}
        >
          <span className="landing-card__cta-shimmer" aria-hidden="true" />
          <span className="landing-card__cta-label">
            Open your birthday surprise ✨
          </span>
        </button>
      </div>
    </section>
  );
}
