import { useState } from 'react';
import BirthdayCake from '../components/cake/BirthdayCake';
import CakeCutting from '../components/cake/CakeCutting';
import FriendshipSurprise from '../components/friendship/FriendshipSurprise';
import { audioManager } from '../utils/audioManager';
import './ChapterSixSection.css';

const CONFETTI_PIECES = [
  { id: 'cf1', left: '8%', delay: '0s', duration: '2.9s', tone: 'blush', shape: 'petal' },
  { id: 'cf2', left: '16%', delay: '0.25s', duration: '3.2s', tone: 'sage', shape: 'ribbon' },
  { id: 'cf3', left: '24%', delay: '0.1s', duration: '2.7s', tone: 'gold', shape: 'dot' },
  { id: 'cf4', left: '33%', delay: '0.4s', duration: '3.4s', tone: 'forest', shape: 'petal' },
  { id: 'cf5', left: '42%', delay: '0.15s', duration: '2.8s', tone: 'blush', shape: 'ribbon' },
  { id: 'cf6', left: '51%', delay: '0.3s', duration: '3.1s', tone: 'sage', shape: 'dot' },
  { id: 'cf7', left: '60%', delay: '0.08s', duration: '2.9s', tone: 'gold', shape: 'petal' },
  { id: 'cf8', left: '69%', delay: '0.35s', duration: '3.3s', tone: 'blush', shape: 'ribbon' },
  { id: 'cf9', left: '78%', delay: '0.18s', duration: '2.8s', tone: 'forest', shape: 'dot' },
  { id: 'cf10', left: '87%', delay: '0.42s', duration: '3.1s', tone: 'sage', shape: 'petal' },
  { id: 'cf11', left: '93%', delay: '0.22s', duration: '3s', tone: 'gold', shape: 'ribbon' },
  { id: 'cf12', left: '12%', delay: '0.55s', duration: '3.2s', tone: 'sage', shape: 'dot' },
  { id: 'cf13', left: '48%', delay: '0.5s', duration: '3s', tone: 'blush', shape: 'petal' },
  { id: 'cf14', left: '74%', delay: '0.48s', duration: '3.4s', tone: 'gold', shape: 'dot' },
];

const CELEBRATION_HEARTS = [
  { id: 'ch1', left: '14%', delay: '0.1s', symbol: '💗' },
  { id: 'ch2', left: '28%', delay: '0.45s', symbol: '✨' },
  { id: 'ch3', left: '72%', delay: '0.25s', symbol: '💚' },
  { id: 'ch4', left: '86%', delay: '0.6s', symbol: '💗' },
  { id: 'ch5', left: '50%', delay: '0.35s', symbol: '✦' },
];

export default function ChapterSixSection({
  onBackToChapterFive,
  onBackToCover,
  onContinueStory,
}) {
  const [candleLit, setCandleLit] = useState(false);
  const [cakeCutDone, setCakeCutDone] = useState(false);

  const handleLightCandle = () => {
    if (candleLit) return;
    audioManager.playSfx('chime');
    setCandleLit(true);
  };

  return (
    <article className="chapter-six" aria-labelledby="chapter-six-heading">
      {/* Layered botanical paper backing */}
      <div className="chapter-six__paper-layer chapter-six__paper-layer--sage" aria-hidden="true" />
      <div className="chapter-six__paper-layer chapter-six__paper-layer--blush" aria-hidden="true" />

      <div
        className={`chapter-six__sheet ${
          candleLit ? 'chapter-six__sheet--celebrating' : ''
        }`}
      >
        <div className="chapter-six__inner-frame" aria-hidden="true" />

        {/* Celebration Confetti, Hearts & Sparkles once candle is lit */}
        {candleLit && (
          <div className="celebration-overlay" aria-hidden="true">
            {CONFETTI_PIECES.map((piece) => (
              <span
                key={piece.id}
                className={`confetti-piece confetti-piece--${piece.tone} confetti-piece--${piece.shape}`}
                style={{
                  left: piece.left,
                  animationDelay: piece.delay,
                  animationDuration: piece.duration,
                }}
              />
            ))}
            {CELEBRATION_HEARTS.map((item) => (
              <span
                key={item.id}
                className="celebration-float"
                style={{
                  left: item.left,
                  animationDelay: item.delay,
                }}
              >
                {item.symbol}
              </span>
            ))}
          </div>
        )}

        {/* Top Navigation */}
        <header className="chapter-six__topbar chapter-six__reveal chapter-six__reveal--1">
          <div className="chapter-six__nav-group">
            <button
              type="button"
              className="chapter-six__nav-btn"
              onClick={onBackToChapterFive}
            >
              ← Back to Chapter V
            </button>
            <button
              type="button"
              className="chapter-six__nav-btn chapter-six__nav-btn--subtle"
              onClick={onBackToCover}
            >
              Cover
            </button>
          </div>

          <span className="chapter-six__pill">A Little Birthday Magic 🎂</span>
        </header>

        {/* Headings */}
        <div className="chapter-six__header chapter-six__reveal chapter-six__reveal--2">
          <p className="chapter-six__kicker">Chapter VI · Make a Wish</p>
          <h1 id="chapter-six-heading" className="chapter-six__title">
            Happy Birthday, Lazy Rabbit! 🐰🎂
          </h1>
          <p className="chapter-six__subtitle">
            {candleLit
              ? 'Your birthday candle is glowing bright! ✨'
              : 'One special candle is waiting just for you... ✨'}
          </p>
        </div>

        {/* Interactive Single-Candle Pastel Pink Cake */}
        <div className="chapter-six__cake-stage chapter-six__reveal chapter-six__reveal--3">
          <BirthdayCake isLit={candleLit} onLightCandle={handleLightCandle} />
        </div>

        {/* Birthday Message, Cake Cutting & Best-Friend Question Revealed After Candle Lights */}
        {candleLit && (
          <section
            className="birthday-surprise"
            aria-label="Birthday wish message"
          >
            <div className="birthday-surprise__card">
              <div className="birthday-surprise__glow" aria-hidden="true" />

              <p className="birthday-surprise__line birthday-surprise__line--lead">
                One little candle, a million wishes. ✨
              </p>

              <p className="birthday-surprise__line birthday-surprise__line--closing">
                May this year bring you happiness, beautiful surprises, big dreams
                coming true, and countless reasons to smile. 💚
              </p>
            </div>

            {/* ── Cake Cutting Experience (single-slice round pastel-pink cake) ── */}
            <CakeCutting isDone={cakeCutDone} onDone={() => setCakeCutDone(true)} />

            {/* Interactive Best-Friend-Forever Question (revealed after cake is cut) */}
            {cakeCutDone && <FriendshipSurprise />}

            <div className="chapter-six__footer">
              <button
                type="button"
                className="chapter-six__cta"
                onClick={onContinueStory}
              >
                <span className="chapter-six__cta-shimmer" aria-hidden="true" />
                <span className="chapter-six__cta-label">
                  One more little surprise 💌
                </span>
              </button>
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
