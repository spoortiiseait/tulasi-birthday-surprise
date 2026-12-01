import { useState } from 'react';
import './ChapterTwoDuo.css';

const TORTOISE_QUIPS = [
  'I am not slow. I am just taking the scenic route. 🐢',
  'Hold on... moving 2 millimeters forward...',
  'Still faster than your morning replies tbh 😌',
  'Okay, I walked 3 steps. Time for a snack break.',
];

const RABBIT_SLEEP_QUIPS = [
  'Zzz... wake me up when there’s cake 🐰💤',
  'Too comfy to run any race right now...',
];

const RABBIT_AWAKE_QUIPS = [
  'Huh?! Who poked me?! Five more minutes! 👀',
  'Okay I’m awake!! Wait... no I’m not. 🐰✨',
];

export default function ChapterTwoDuo() {
  const [tortoiseStep, setTortoiseStep] = useState(0);
  const [rabbitAwake, setRabbitAwake] = useState(false);
  const [rabbitClicks, setRabbitClicks] = useState(0);

  const handleTortoiseClick = () => {
    setTortoiseStep((prev) => (prev + 1) % 4);
  };

  const handleRabbitClick = () => {
    setRabbitAwake((prev) => !prev);
    setRabbitClicks((prev) => prev + 1);
  };

  const tortoiseOffset = tortoiseStep * 22;
  const tortoiseSpeech = TORTOISE_QUIPS[tortoiseStep];
  const rabbitSpeech = rabbitAwake
    ? RABBIT_AWAKE_QUIPS[rabbitClicks % RABBIT_AWAKE_QUIPS.length]
    : RABBIT_SLEEP_QUIPS[rabbitClicks % RABBIT_SLEEP_QUIPS.length];

  return (
    <div className="duo-stage">
      {/* Floating stars and subtle sparkles */}
      <div className="duo-stage__sparkles" aria-hidden="true">
        <span className="duo-stage__star duo-stage__star--1">✦</span>
        <span className="duo-stage__star duo-stage__star--2">✧</span>
        <span className="duo-stage__star duo-stage__star--3">✦</span>
        <span className="duo-stage__star duo-stage__star--4">★</span>
      </div>

      <div className="duo-stage__track-label">
        <span>Official Slowest Race Track</span>
        <span aria-hidden="true">·</span>
        <span>Tap the characters</span>
      </div>

      {/* Speech Bubbles Row */}
      <div className="duo-stage__bubbles">
        <div
          className="duo-bubble duo-bubble--tortoise"
          role="status"
          aria-live="polite"
        >
          <span className="duo-bubble__tag">🐢 Tortoise</span>
          <p className="duo-bubble__text">{tortoiseSpeech}</p>
        </div>

        <div
          className="duo-bubble duo-bubble--rabbit"
          role="status"
          aria-live="polite"
        >
          <span className="duo-bubble__tag">🐰 Lazy Rabbit</span>
          <p className="duo-bubble__text">{rabbitSpeech}</p>
        </div>
      </div>

      {/* Interactive Meadow & Track */}
      <div className="duo-stage__meadow">
        {/* Dotted pastel track */}
        <div className="duo-stage__track" aria-hidden="true">
          <span className="duo-stage__flag">🏁</span>
        </div>

        <div className="duo-stage__characters">
          {/* Interactive Little Tortoise */}
          <button
            type="button"
            className="duo-char duo-char--tortoise"
            style={{ transform: `translateX(${tortoiseOffset}px)` }}
            onClick={handleTortoiseClick}
            aria-label="Tap the little tortoise to make it move slowly"
          >
            <svg
              className="duo-char__svg duo-char__svg--tortoise"
              viewBox="0 0 130 96"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Soft ground shadow */}
              <ellipse cx="64" cy="83" rx="42" ry="7" fill="#E3D2EB" opacity="0.55" />
              {/* Little legs */}
              <ellipse cx="38" cy="76" rx="8" ry="6.5" fill="#F4DAB9" stroke="#C6A47E" strokeWidth="1.6" />
              <ellipse cx="74" cy="76" rx="8" ry="6.5" fill="#F4DAB9" stroke="#C6A47E" strokeWidth="1.6" />
              {/* Tail */}
              <path d="M22 66C16 65 14 61 19 59" stroke="#C6A47E" strokeWidth="2.4" strokeLinecap="round" />
              {/* Head */}
              <path
                d="M84 65C97 65 106 58 106 49C106 40 97 35 88 39C83 41 81 51 81 60Z"
                fill="#F7E1C4"
                stroke="#C6A47E"
                strokeWidth="1.7"
              />
              {/* Cute eye & rosy cheek */}
              <circle cx="96" cy="48" r="2.2" fill="#4D354B" />
              <ellipse cx="93" cy="53" rx="3.8" ry="2.2" fill="#F4A5C0" opacity="0.7" />
              <path d="M97 54.5C99 56 101.5 55.5 102.5 54" stroke="#6E4E6B" strokeWidth="1.4" strokeLinecap="round" />
              {/* Pastel Sage Shell */}
              <path
                d="M25 68C25 39 43 24 62 24C81 24 91 39 91 68Z"
                fill="url(#ch2TortoiseShell)"
                stroke="#7FA886"
                strokeWidth="1.8"
              />
              {/* Shell pattern */}
              <path
                d="M41 40C50 35 68 35 76 41M35 55H82M58 25V67"
                stroke="#ECF7EC"
                strokeWidth="1.7"
                strokeLinecap="round"
                opacity="0.72"
              />
              {/* Rim */}
              <path d="M22 68H93" stroke="#E9D2A4" strokeWidth="4.2" strokeLinecap="round" />
              {/* Tiny golden star on top */}
              <path
                d="M58 12L60.2 17.4L66 18.2L61.8 22.1L62.8 27.8L58 25L53.2 27.8L54.2 22.1L50 18.2L55.8 17.4L58 12Z"
                fill="#F6D482"
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
              <defs>
                <linearGradient id="ch2TortoiseShell" x1="25" y1="24" x2="91" y2="68" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#CBE4C8" />
                  <stop offset="1" stopColor="#8FBC97" />
                </linearGradient>
              </defs>
            </svg>
            <span className="duo-char__pill">
              {tortoiseStep === 0 ? 'Tap to move slowly 🐢' : `Step ${tortoiseStep}/3 · Keep going!`}
            </span>
          </button>

          {/* Interactive Sleeping / Wakeable Lazy Rabbit */}
          <button
            type="button"
            className={`duo-char duo-char--rabbit ${rabbitAwake ? 'duo-char--awake' : ''}`}
            onClick={handleRabbitClick}
            aria-label={
              rabbitAwake
                ? 'Tap the rabbit to let it go back to sleep'
                : 'Tap the sleeping rabbit to wake it up'
            }
          >
            <svg
              className="duo-char__svg duo-char__svg--rabbit"
              viewBox="0 0 150 112"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Soft nap cloud mat */}
              <ellipse cx="75" cy="96" rx="54" ry="10" fill="#F2E7FA" stroke="#FFFFFF" strokeWidth="2" />

              {/* Zzz when sleeping, sparkles when awake */}
              {!rabbitAwake ? (
                <g className="duo-char__zzz" stroke="#AC8CD8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M108 32H116L108 41H116" />
                  <path d="M120 18H130L120 29H130" />
                </g>
              ) : (
                <g className="duo-char__wake-stars">
                  <path d="M26 30L28 35L33 37L28 39L26 44L24 39L19 37L24 35L26 30Z" fill="#F6CF7D" />
                  <path d="M124 26L126 31L131 33L126 35L124 40L122 35L117 33L122 31L124 26Z" fill="#EE8EB2" />
                </g>
              )}

              {/* Fluffy tail */}
              <circle cx="38" cy="79" r="10" fill="#FFFFFF" stroke="#EED6DF" strokeWidth="1.6" />

              {/* Curled cozy body */}
              <path
                d="M40 80C40 58 57 46 80 46C102 46 116 60 116 79C116 90 104 95 79 95C55 95 40 90 40 80Z"
                fill="url(#ch2BunnyFur)"
                stroke="#ECD2DC"
                strokeWidth="1.8"
              />

              {/* Left Ear (perks up slightly when awake!) */}
              <g transform={rabbitAwake ? 'rotate(-10 64 38)' : 'rotate(-30 64 38)'}>
                <ellipse cx="64" cy="24" rx="10" ry="23" fill="url(#ch2BunnyFur)" stroke="#ECD2DC" strokeWidth="1.7" />
                <ellipse cx="64" cy="25" rx="5" ry="15" fill="#F7BED3" opacity="0.85" />
              </g>

              {/* Head */}
              <ellipse cx="82" cy="48" rx="26" ry="23" fill="url(#ch2BunnyFur)" stroke="#ECD2DC" strokeWidth="1.8" />

              {/* Right Floppy Ear */}
              <g transform={rabbitAwake ? 'rotate(16 96 36)' : 'rotate(32 96 36)'}>
                <ellipse cx="98" cy="24" rx="10" ry="22" fill="url(#ch2BunnyFur)" stroke="#ECD2DC" strokeWidth="1.7" />
                <ellipse cx="98" cy="26" rx="5" ry="14" fill="#F7BED3" opacity="0.85" />
              </g>

              {/* Cute pink bow */}
              <g transform="translate(92 31) rotate(10)">
                <path d="M0 0C-7 -6 -10 -1 -8 3C-5 7 -2 4 0 0Z" fill="#EC86AB" />
                <path d="M0 0C7 -6 10 -1 8 3C5 7 2 4 0 0Z" fill="#EC86AB" />
                <circle cx="0" cy="0.5" r="2.6" fill="#FCE2EC" stroke="#D2658E" strokeWidth="1" />
              </g>

              {/* Rosy Cheeks */}
              <ellipse cx="66" cy="54" rx="5.5" ry="3.2" fill="#F9B5CD" opacity="0.7" />
              <ellipse cx="97" cy="54" rx="5.5" ry="3.2" fill="#F9B5CD" opacity="0.7" />

              {/* Eyes: sleepy curves vs wide awake */}
              {!rabbitAwake ? (
                <>
                  <path d="M68 48C70.5 51 74.5 51 77 48" stroke="#593C56" strokeWidth="2" strokeLinecap="round" />
                  <path d="M86 48C88.5 51 92.5 51 95 48" stroke="#593C56" strokeWidth="2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="72.5" cy="47.5" r="3" fill="#4E334B" />
                  <circle cx="71.6" cy="46.4" r="1" fill="#FFFFFF" />
                  <circle cx="90.5" cy="47.5" r="3" fill="#4E334B" />
                  <circle cx="89.6" cy="46.4" r="1" fill="#FFFFFF" />
                </>
              )}

              {/* Nose & Smile */}
              <ellipse cx="81.5" cy="52.5" rx="2.2" ry="1.5" fill="#EA86AA" />
              {!rabbitAwake ? (
                <path d="M78.5 55.5C80 57.5 83 57.5 84.5 55.5" stroke="#6D4B69" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <circle cx="81.5" cy="56.5" r="2" fill="#E886AA" opacity="0.75" />
              )}

              <defs>
                <linearGradient id="ch2BunnyFur" x1="50" y1="20" x2="110" y2="90" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFFDFB" />
                  <stop offset="1" stopColor="#F9E9EF" />
                </linearGradient>
              </defs>
            </svg>
            <span className="duo-char__pill">
              {rabbitAwake ? 'Tap to let her nap 💤' : 'Tap to wake her up 🐰'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
