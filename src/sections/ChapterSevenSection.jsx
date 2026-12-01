import { useState } from 'react';
import TortoiseAndRabbitGardenPath from '../components/illustrations/TortoiseAndRabbitGardenPath';
import { audioManager } from '../utils/audioManager';
import { resolveAssetUrl } from '../utils/assetUrl';
import './ChapterSevenSection.css';

/**
 * Easy Photo Replacement:
 * To add your real photo later, place the image in `public/images/our-memory.jpg`
 * (or import it) and set `FAVOURITE_MEMORY_PHOTO = '/images/our-memory.jpg'`.
 */
const FAVOURITE_MEMORY_PHOTO = '/photos/T14.jpeg';

const FLOATING_PARTICLES = [
  { id: 'fp1', left: '9%',  delay: '0s',    dur: '5.4s', symbol: '✦' },
  { id: 'fp2', left: '22%', delay: '0.9s',  dur: '6.1s', symbol: '💗' },
  { id: 'fp3', left: '38%', delay: '0.4s',  dur: '5.8s', symbol: '✧' },
  { id: 'fp4', left: '54%', delay: '1.2s',  dur: '6.4s', symbol: '💚' },
  { id: 'fp5', left: '70%', delay: '0.6s',  dur: '5.6s', symbol: '🌸' },
  { id: 'fp6', left: '84%', delay: '1.5s',  dur: '6.0s', symbol: '✦' },
  { id: 'fp7', left: '92%', delay: '0.3s',  dur: '5.5s', symbol: '💗' },
];

const STAY_LONGER_HEARTS = [
  { id: 'sl1', left: '12%', delay: '0s',    symbol: '💗' },
  { id: 'sl2', left: '25%', delay: '0.3s',  symbol: '✨' },
  { id: 'sl3', left: '38%', delay: '0.15s', symbol: '💚' },
  { id: 'sl4', left: '52%', delay: '0.45s', symbol: '⭐' },
  { id: 'sl5', left: '66%', delay: '0.2s',  symbol: '💗' },
  { id: 'sl6', left: '79%', delay: '0.5s',  symbol: '✨' },
  { id: 'sl7', left: '90%', delay: '0.35s', symbol: '💚' },
];

export default function ChapterSevenSection({
  onBackToChapterSix,
  onBackToCover,
}) {
  const [endingRevealed, setEndingRevealed] = useState(false);
  const [stayingLonger, setStayingLonger] = useState(false);

  const handleRevealEnding = () => {
    audioManager.playSfx('chime');
    setEndingRevealed(true);
  };

  const handleStayLonger = () => {
    audioManager.playSfx('pop');
    setStayingLonger(true);
  };

  return (
    <article className="chapter-seven" aria-labelledby="chapter-seven-heading">
      {/* Layered botanical paper backing */}
      <div className="chapter-seven__paper-layer chapter-seven__paper-layer--sage" aria-hidden="true" />
      <div className="chapter-seven__paper-layer chapter-seven__paper-layer--blush" aria-hidden="true" />

      <div className="chapter-seven__sheet">
        <div className="chapter-seven__inner-frame" aria-hidden="true" />

        {/* Subtle ambient glowing stars, flowers & floating hearts */}
        <div className="chapter-seven__ambient" aria-hidden="true">
          {FLOATING_PARTICLES.map((p) => (
            <span
              key={p.id}
              className="ch7-particle"
              style={{
                left: p.left,
                animationDelay: p.delay,
                animationDuration: p.dur,
              }}
            >
              {p.symbol}
            </span>
          ))}
        </div>

        {/* Top Navigation */}
        <header className="chapter-seven__topbar ch7-reveal ch7-reveal--1">
          <div className="chapter-seven__nav-group">
            <button
              type="button"
              className="chapter-seven__nav-btn"
              onClick={onBackToChapterSix}
            >
              ← Back to Chapter VI
            </button>
            <button
              type="button"
              className="chapter-seven__nav-btn chapter-seven__nav-btn--subtle"
              onClick={onBackToCover}
            >
              Cover
            </button>
          </div>

          <span className="chapter-seven__pill">Final Chapter · Forever 🐰🐢</span>
        </header>

        {/* Chapter Title & Subtitle */}
        <div className="chapter-seven__header ch7-reveal ch7-reveal--2">
          <p className="chapter-seven__kicker">Chapter VII · The Final Page</p>
          <h1 id="chapter-seven-heading" className="chapter-seven__title">
            The Story That Never Ends 🐰🐢
          </h1>
          <p className="chapter-seven__subtitle">
            Some stories don&apos;t need an ending. They just keep growing.
          </p>
        </div>

        {/* Rabbit & Tortoise Walking Together Illustration */}
        <div className="ch7-reveal ch7-reveal--3">
          <TortoiseAndRabbitGardenPath />
        </div>

        {/* Elegant Polaroid Photo Placeholder */}
        <section className="ch7-polaroid-section ch7-reveal ch7-reveal--3" aria-label="Favourite memory photo">
          <figure className="ch7-polaroid">
            <div className="ch7-polaroid__tape" aria-hidden="true" />
            <div className="ch7-polaroid__frame">
              {FAVOURITE_MEMORY_PHOTO ? (
                <img
                  src={resolveAssetUrl(FAVOURITE_MEMORY_PHOTO)}
                  alt="Our favourite memory together"
                  className="ch7-polaroid__img"
                />
              ) : (
                <div className="ch7-polaroid__placeholder">
                  <span className="ch7-polaroid__icon" aria-hidden="true">📷✨</span>
                  <p className="ch7-polaroid__placeholder-text">
                    Our favourite memory goes here 💚
                  </p>
                </div>
              )}
            </div>
            <figcaption className="ch7-polaroid__caption">
              Us, always · Tulasi &amp; Me 🐰💚🐢
            </figcaption>
          </figure>
        </section>

        {/* Final Storybook Letter */}
        <section className="ch7-letter ch7-reveal ch7-reveal--4" aria-label="Final birthday message">
          <div className="ch7-letter__glow" aria-hidden="true" />

          <p className="ch7-letter__para">
            Some friendships begin when we&apos;re little and somehow become a part of who we are.
          </p>
          <p className="ch7-letter__para">
            The tortoise and the rabbit may have started with a silly story, but ours became a story I never want to end.
          </p>
          <p className="ch7-letter__para">
            From stupid jokes, endless talking, little fights, secrets, temple visits, and all the memories we keep making, I wouldn&apos;t trade our friendship for anything.
          </p>
          <p className="ch7-letter__para">
            No matter where life takes us, no matter how busy we become, you will always be my Lazy Rabbit. 🐰💚
          </p>
          <p className="ch7-letter__para">
            And I will always be your slow tortoise. 🐢
          </p>
          <p className="ch7-letter__para">
            This is not the end of our story. It&apos;s just another page waiting to be written.
          </p>
          <p className="ch7-letter__para ch7-letter__para--closing">
            Happy birthday, Tulasi. 💗
          </p>
        </section>

        {/* Ending Interaction */}
        <section className="ch7-ending" aria-label="Storybook ending interaction">
          {!endingRevealed ? (
            <button
              type="button"
              className="ch7-ending__trigger"
              onClick={handleRevealEnding}
            >
              <span className="ch7-ending__shimmer" aria-hidden="true" />
              <span className="ch7-ending__label">Our story isn&apos;t over… ✨</span>
            </button>
          ) : (
            <div className="ch7-ending__panel" role="status" aria-live="polite">
              <p className="ch7-ending__message">
                Then let&apos;s keep making memories. 💚
              </p>

              <div className="ch7-ending__actions">
                <button
                  type="button"
                  className="ch7-ending__btn ch7-ending__btn--primary"
                  onClick={onBackToCover}
                >
                  Read our story again 📖
                </button>

                <button
                  type="button"
                  className="ch7-ending__btn ch7-ending__btn--secondary"
                  onClick={handleStayLonger}
                >
                  Stay here a little longer 💗
                </button>
              </div>

              {stayingLonger && (
                <div className="ch7-stay-longer">
                  <div className="ch7-stay-longer__burst" aria-hidden="true">
                    {STAY_LONGER_HEARTS.map((item) => (
                      <span
                        key={item.id}
                        className="ch7-stay-longer__float"
                        style={{
                          left: item.left,
                          animationDelay: item.delay,
                        }}
                      >
                        {item.symbol}
                      </span>
                    ))}
                  </div>
                  <p className="ch7-stay-longer__note">
                    Take all the time you want, Lazy Rabbit. This little page — and our friendship — will always be right here. 🐰💚🐢✨
                  </p>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </article>
  );
}
