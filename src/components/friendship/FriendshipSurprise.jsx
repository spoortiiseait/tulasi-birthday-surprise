import { useRef, useState } from 'react';
import { audioManager } from '../../utils/audioManager';
import { computeSafeDodgePosition } from '../../utils/dodgePosition';
import TortoiseAndRabbitTogether from '../illustrations/TortoiseAndRabbitTogether';
import './FriendshipSurprise.css';

const YES_CONFETTI = [
  { id: 'yc1', left: '10%', delay: '0s', symbol: '💗' },
  { id: 'yc2', left: '22%', delay: '0.2s', symbol: '💚' },
  { id: 'yc3', left: '36%', delay: '0.1s', symbol: '✨' },
  { id: 'yc4', left: '52%', delay: '0.3s', symbol: '💗' },
  { id: 'yc5', left: '68%', delay: '0.15s', symbol: '🌸' },
  { id: 'yc6', left: '82%', delay: '0.25s', symbol: '💚' },
  { id: 'yc7', left: '91%', delay: '0.4s', symbol: '💗' },
];

const DODGE_QUIPS = [
  '',
  'Oops, that button slipped away! 😂',
  'Nice try, Lazy Rabbit... 🐰💨',
  'Nope! That button is allergic to clicks 💚',
];

export default function FriendshipSurprise() {
  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState(null);
  const [dodgeCount, setDodgeCount] = useState(0);

  const arenaRef = useRef(null);
  const yesBtnRef = useRef(null);
  const noBtnRef = useRef(null);
  const lastEscapeRef = useRef(0);

  const escapeNoButton = (event) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    const now = Date.now();
    if (now - lastEscapeRef.current < 120) {
      return;
    }
    lastEscapeRef.current = now;

    if (accepted || !arenaRef.current || !noBtnRef.current) {
      return;
    }

    const arenaRect = arenaRef.current.getBoundingClientRect();
    const noRect = noBtnRef.current.getBoundingClientRect();
    let avoidRect = null;

    if (yesBtnRef.current) {
      const yesRect = yesBtnRef.current.getBoundingClientRect();
      avoidRect = {
        left: yesRect.left - arenaRect.left,
        top: yesRect.top - arenaRect.top,
        right: yesRect.right - arenaRect.left,
        bottom: yesRect.bottom - arenaRect.top,
      };
    }

    const nextPos = computeSafeDodgePosition({
      arenaWidth: arenaRect.width,
      arenaHeight: arenaRect.height,
      buttonWidth: noRect.width,
      buttonHeight: noRect.height,
      avoidRect,
      currentPos: noPos,
      padding: 10,
    });

    setNoPos(nextPos);
    setDodgeCount((prev) => prev + 1);
  };

  const quipIndex = Math.min(dodgeCount, DODGE_QUIPS.length - 1);

  return (
    <section
      className={`friendship-card ${accepted ? 'friendship-card--accepted' : ''}`}
      aria-labelledby="friendship-question-heading"
    >
      {/* Botanical corner accents */}
      <div className="friendship-card__glow" aria-hidden="true" />

      {!accepted ? (
        <>
          <p className="friendship-card__preface">
            Okay, one last important question... 🥹💗
          </p>

          <h2 id="friendship-question-heading" className="friendship-card__question">
            Will you stay my best friend forever? 🐰💚🐢
          </h2>

          {/* Bounded playground keeping both buttons safe on desktop & mobile */}
          <div ref={arenaRef} className="friendship-arena">
            <button
              ref={yesBtnRef}
              type="button"
              className="friendship-btn friendship-btn--yes"
              onClick={() => {
                audioManager.playSfx('chime');
                setAccepted(true);
              }}
            >
              YES! 💗
            </button>

            <button
              ref={noBtnRef}
              type="button"
              className={`friendship-btn friendship-btn--no ${
                noPos ? 'friendship-btn--escaping' : ''
              }`}
              style={
                noPos
                  ? {
                      transform: `translate3d(${noPos.x}px, ${noPos.y}px, 0)`,
                    }
                  : undefined
              }
              onMouseEnter={escapeNoButton}
              onPointerDown={escapeNoButton}
              onFocus={escapeNoButton}
              onClick={escapeNoButton}
              tabIndex={-1}
            >
              NO 😂
            </button>
          </div>

          <p className="friendship-card__quip" aria-live="polite">
            {DODGE_QUIPS[quipIndex]}
          </p>
        </>
      ) : (
        <div className="friendship-yes" role="status" aria-live="polite">
          {/* Lovely heart & confetti animation */}
          <div className="friendship-yes__celebration" aria-hidden="true">
            {YES_CONFETTI.map((item) => (
              <span
                key={item.id}
                className="friendship-yes__float"
                style={{
                  left: item.left,
                  animationDelay: item.delay,
                }}
              >
                {item.symbol}
              </span>
            ))}
          </div>

          <p className="friendship-yes__headline">
            Yayyy! I knew you wouldn&apos;t say no. 😂💗
          </p>

          <p className="friendship-yes__line">
            You&apos;re stuck with me. No refunds, no replacements, and absolutely
            no escape.
          </p>

          <p className="friendship-yes__line friendship-yes__line--closing">
            Best friends today, tomorrow, and even when we&apos;re old ladies
            complaining about everything. 🐰💚🐢
          </p>

          <TortoiseAndRabbitTogether />
        </div>
      )}
    </section>
  );
}
