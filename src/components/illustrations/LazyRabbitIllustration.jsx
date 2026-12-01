import { useState } from 'react';
import './LazyRabbitIllustration.css';

const WHISPERS = {
  bunny: 'Shhh... our Lazy Rabbit is dreaming of December 6 ✨',
  tortoise: 'Slow & steady tortoise, always cheering for you 🐢💛',
};

export default function LazyRabbitIllustration() {
  const [activeWhisper, setActiveWhisper] = useState(null);

  const toggleWhisper = (key) => {
    setActiveWhisper((prev) => (prev === key ? null : key));
  };

  return (
    <div className="hero-illustration">
      {/* Soft luminous halo behind the characters */}
      <div className="hero-illustration__halo" aria-hidden="true" />
      <div className="hero-illustration__ring" aria-hidden="true" />

      {/* Gentle whisper bubble when interacting with the bunny or tortoise */}
      <div
        className={`hero-illustration__whisper ${
          activeWhisper ? 'hero-illustration__whisper--visible' : ''
        }`}
        role="status"
        aria-live="polite"
      >
        {activeWhisper ? WHISPERS[activeWhisper] : ''}
      </div>

      {/* Main storybook SVG scene */}
      <svg
        className="hero-illustration__svg"
        viewBox="0 0 420 330"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Illustration of a cute sleepy cream rabbit resting on a pastel cloud hugging a glowing star, with a tiny tortoise resting nearby"
      >
        <defs>
          <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#FCE2AE" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FCE2AE" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="crescentGrad" x1="276" y1="36" x2="340" y2="112" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFF3C4" />
            <stop offset="1" stopColor="#F5C77B" />
          </linearGradient>

          <linearGradient id="cloudPillowGrad" x1="65" y1="215" x2="355" y2="295" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="0.55" stopColor="#FDF0F6" />
            <stop offset="1" stopColor="#EFE4FB" />
          </linearGradient>

          <linearGradient id="bunnyFur" x1="150" y1="90" x2="265" y2="245" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFDFB" />
            <stop offset="0.65" stopColor="#FFF6F3" />
            <stop offset="1" stopColor="#F7E6EC" />
          </linearGradient>

          <linearGradient id="earInner" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#FAD0DF" />
            <stop offset="1" stopColor="#F4AFC8" />
          </linearGradient>

          <linearGradient id="ribbonGrad" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#EE8BAE" />
            <stop offset="1" stopColor="#CE638B" />
          </linearGradient>

          <linearGradient id="starPillow" x1="185" y1="180" x2="245" y2="245" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFF3BD" />
            <stop offset="1" stopColor="#F4C76E" />
          </linearGradient>

          <linearGradient id="tortoiseShell" x1="290" y1="226" x2="345" y2="262" gradientUnits="userSpaceOnUse">
            <stop stopColor="#C8E2C6" />
            <stop offset="1" stopColor="#93BE9B" />
          </linearGradient>

          <filter id="softShadow" x="-15%" y="-15%" width="130%" height="135%">
            <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#B57BA6" floodOpacity="0.18" />
          </filter>

          <filter id="starAura" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft glow behind moon */}
        <circle cx="315" cy="76" r="56" fill="url(#moonGlow)" />

        {/* Storybook crescent moon */}
        <path
          className="hero-illustration__moon"
          d="M326 42C308 44 295 59 295 77C295 97 311 113 331 113C340 113 349 109 355 103C349 106 342 107 335 106C317 103 306 87 309 69C311 58 317 48 326 42Z"
          fill="url(#crescentGrad)"
        />

        {/* Decorative twinkling stars around the scene */}
        <path
          className="hero-illustration__sparkle hero-illustration__sparkle--1"
          d="M84 88C85.5 96 89 99.5 97 101C89 102.5 85.5 106 84 114C82.5 106 79 102.5 71 101C79 99.5 82.5 96 84 88Z"
          fill="#F5C97B"
        />
        <path
          className="hero-illustration__sparkle hero-illustration__sparkle--2"
          d="M348 136C349 141.5 351.5 144 357 145C351.5 146 349 148.5 348 154C347 148.5 344.5 146 339 145C344.5 144 347 141.5 348 136Z"
          fill="#EEA0BE"
        />
        <path
          className="hero-illustration__sparkle hero-illustration__sparkle--3"
          d="M112 162C113 166.5 115 168.5 119.5 169.5C115 170.5 113 172.5 112 177C111 172.5 109 170.5 104.5 169.5C109 168.5 111 166.5 112 162Z"
          fill="#C5AAE9"
        />
        <circle cx="136" cy="70" r="3.5" fill="#F6D58E" opacity="0.85" />
        <circle cx="272" cy="54" r="3" fill="#F29FBE" opacity="0.8" />

        {/* Sleepy "z z" floating gently */}
        <g className="hero-illustration__zzz" fill="#B593DC" opacity="0.85">
          <path d="M254 96H264L254 107H264" stroke="#B593DC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M270 78H283L270 92H283" stroke="#C895C4" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Fluffy Pastel Cloud Pillow */}
        <g filter="url(#softShadow)">
          <path
            d="M78 274H342C364 274 379 258 379 238C379 219 365 204 346 202C338 179 314 164 287 166C273 149 250 140 224 142C196 132 163 141 146 163C121 163 99 179 94 202C72 204 54 221 54 242C54 260 64 274 78 274Z"
            fill="url(#cloudPillowGrad)"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
        </g>

        {/* Cloud soft inner highlight curve */}
        <path
          d="M98 258C136 266 286 266 330 256"
          stroke="#EFE2F7"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* MAIN CHARACTER: LAZY RABBIT */}
        <g
          className="hero-illustration__bunny"
          onClick={() => toggleWhisper('bunny')}
          style={{ cursor: 'pointer' }}
        >
          {/* Fluffy Bunny Tail */}
          <circle cx="132" cy="214" r="17" fill="#FFFFFF" stroke="#F2DCE4" strokeWidth="1.8" />
          <circle cx="129" cy="211" r="9" fill="#FFF8FA" />

          {/* Back / Left Floppy Ear (resting softly behind) */}
          <g transform="rotate(-24 166 108)">
            <ellipse cx="164" cy="84" rx="18" ry="44" fill="url(#bunnyFur)" stroke="#EED6DF" strokeWidth="2" />
            <ellipse cx="164" cy="86" rx="9.5" ry="30" fill="url(#earInner)" opacity="0.88" />
          </g>

          {/* Bunny Body (cozy curled loaf) */}
          <path
            d="M135 215C135 178 164 156 203 156C241 156 265 179 265 212C265 234 246 245 204 245C162 245 135 236 135 215Z"
            fill="url(#bunnyFur)"
            stroke="#ECD3DD"
            strokeWidth="2"
          />

          {/* Cozy little feet tucked on the cloud */}
          <ellipse cx="159" cy="236" rx="17" ry="10" fill="#FFFDFC" stroke="#ECD3DD" strokeWidth="1.8" />
          <ellipse cx="159" cy="237" rx="8" ry="4.5" fill="#FAD2E0" opacity="0.75" />

          {/* Glowing Star Pillow held by the Bunny */}
          <g filter="url(#starAura)">
            <path
              d="M226 177L234 193L251 196L239 208L242 225L226 217L210 225L213 208L201 196L218 193L226 177Z"
              fill="url(#starPillow)"
              stroke="#FFF8DE"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>

          {/* Cute Little Paws hugging the star */}
          <ellipse
            cx="204"
            cy="206"
            rx="14"
            ry="10"
            transform="rotate(-14 204 206)"
            fill="#FFFDFC"
            stroke="#ECD3DD"
            strokeWidth="1.8"
          />
          <ellipse
            cx="244"
            cy="212"
            rx="13"
            ry="9.5"
            transform="rotate(16 244 212)"
            fill="#FFFDFC"
            stroke="#ECD3DD"
            strokeWidth="1.8"
          />

          {/* Bunny Head */}
          <ellipse
            cx="198"
            cy="140"
            rx="46"
            ry="41"
            fill="url(#bunnyFur)"
            stroke="#ECD3DD"
            strokeWidth="2"
          />

          {/* Right Floppy Ear (curled forward gently) */}
          <g transform="rotate(26 226 106)">
            <ellipse cx="229" cy="84" rx="18" ry="43" fill="url(#bunnyFur)" stroke="#EED6DF" strokeWidth="2" />
            <ellipse cx="229" cy="87" rx="9" ry="28" fill="url(#earInner)" opacity="0.88" />
          </g>

          {/* Silk Dusty-Rose Ribbon Bow on Ear */}
          <g transform="translate(216 104) rotate(12)">
            <path d="M0 0C-12 -10 -18 -3 -14 5C-10 11 -3 7 0 0Z" fill="url(#ribbonGrad)" />
            <path d="M0 0C12 -10 18 -3 14 5C10 11 3 7 0 0Z" fill="url(#ribbonGrad)" />
            <circle cx="0" cy="1" r="4.2" fill="#F8C2D5" stroke="#CE638B" strokeWidth="1.2" />
          </g>

          {/* Rosy Cheeks */}
          <ellipse cx="169" cy="148" rx="9.5" ry="5.5" fill="#F9B5CD" opacity="0.65" />
          <ellipse cx="224" cy="148" rx="9.5" ry="5.5" fill="#F9B5CD" opacity="0.65" />

          {/* Peaceful Sleepy Eyelashes */}
          <path
            d="M172 138C176 143 183 143 187 138"
            stroke="#593C56"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M207 138C211 143 218 143 222 138"
            stroke="#593C56"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Tiny Pink Nose & Sweet Smile */}
          <ellipse cx="196.5" cy="145" rx="3.4" ry="2.4" fill="#EA86AA" />
          <path
            d="M191 150C193 153 196.5 153 196.5 149.5C196.5 153 200 153 202 150"
            stroke="#6D4B69"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Tiny Blush Heart Floating Above Head */}
          <path
            className="hero-illustration__mini-heart"
            d="M196 92C195.6 92 195.2 91.8 194.9 91.5C190.4 87.5 188 85 188 81.8C188 79.3 189.9 77.5 192.4 77.5C193.8 77.5 195 78.2 196 79.3C197 78.2 198.2 77.5 199.6 77.5C202.1 77.5 204 79.3 204 81.8C204 85 201.6 87.5 197.1 91.5C196.8 91.8 196.4 92 196 92Z"
            fill="#F18FB3"
          />
        </g>

        {/* SUBTLE TORTOISE COMPANION (peeking warmly on the right side of the cloud) */}
        <g
          className="hero-illustration__tortoise"
          onClick={() => toggleWhisper('tortoise')}
          style={{ cursor: 'pointer' }}
        >
          {/* Tiny shadow under tortoise */}
          <ellipse cx="316" cy="264" rx="28" ry="6" fill="#DEC8E8" opacity="0.5" />

          {/* Little Tortoise Legs */}
          <ellipse cx="298" cy="259" rx="6" ry="5" fill="#F2D7B6" stroke="#C9A882" strokeWidth="1.4" />
          <ellipse cx="326" cy="259" rx="6" ry="5" fill="#F2D7B6" stroke="#C9A882" strokeWidth="1.4" />

          {/* Tortoise Head looking fondly toward the Lazy Rabbit */}
          <path
            d="M294 247C284 246 277 240 278 232C279 224 287 220 294 224C298 227 299 235 299 243Z"
            fill="#F6DFC2"
            stroke="#C9A882"
            strokeWidth="1.5"
          />
          {/* Tortoise cute eye & tiny blush */}
          <circle cx="285.5" cy="232" r="1.8" fill="#593C56" />
          <ellipse cx="288" cy="236.5" rx="3" ry="1.8" fill="#F5A9C2" opacity="0.7" />

          {/* Tortoise Pastel Shell */}
          <path
            d="M294 254C294 233 308 221 322 221C336 221 347 233 347 254Z"
            fill="url(#tortoiseShell)"
            stroke="#83AD8B"
            strokeWidth="1.6"
          />
          {/* Gentle shell pattern */}
          <path
            d="M308 232C314 229 327 229 333 233M303 244H339M321 222V253"
            stroke="#EAF5E9"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Rim of shell */}
          <path
            d="M292 254H349"
            stroke="#E8D2A6"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Tiny Golden Star on the Tortoise's Shell */}
          <path
            d="M321 210L323 215L328 216L324.5 219.5L325.5 224.5L321 222L316.5 224.5L317.5 219.5L314 216L319 215L321 210Z"
            fill="#F6D585"
            stroke="#FFFFFF"
            strokeWidth="1"
          />
        </g>
      </svg>

      {/* Subtle interactive hint */}
      <p className="hero-illustration__hint">
        Tap the sleepy bunny or tiny tortoise
      </p>
    </div>
  );
}
