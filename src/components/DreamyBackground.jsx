import './DreamyBackground.css';

const STARS = [
  { id: 's1', top: '8%', left: '12%', size: 16, delay: '0s', duration: '4.2s', tone: 'gold' },
  { id: 's2', top: '14%', left: '82%', size: 18, delay: '1.1s', duration: '4.8s', tone: 'rose' },
  { id: 's3', top: '24%', left: '24%', size: 11, delay: '2.3s', duration: '3.9s', tone: 'lavender' },
  { id: 's4', top: '28%', left: '91%', size: 14, delay: '0.6s', duration: '5.1s', tone: 'gold' },
  { id: 's5', top: '52%', left: '8%', size: 15, delay: '1.8s', duration: '4.5s', tone: 'rose' },
  { id: 's6', top: '64%', left: '88%', size: 17, delay: '2.9s', duration: '4.3s', tone: 'lavender' },
  { id: 's7', top: '78%', left: '16%', size: 13, delay: '0.4s', duration: '5.4s', tone: 'gold' },
  { id: 's8', top: '84%', left: '74%', size: 16, delay: '1.5s', duration: '4.6s', tone: 'rose' },
  { id: 's9', top: '18%', left: '54%', size: 10, delay: '3.1s', duration: '3.7s', tone: 'gold' },
  { id: 's10', top: '42%', left: '94%', size: 12, delay: '0.9s', duration: '4.9s', tone: 'rose' },
  { id: 's11', top: '72%', left: '46%', size: 10, delay: '2.6s', duration: '4.1s', tone: 'lavender' },
  { id: 's12', top: '90%', left: '34%', size: 14, delay: '1.9s', duration: '5.2s', tone: 'gold' },
];

const SPARKLE_ORBS = [
  { id: 'o1', top: '16%', left: '36%', size: 6, delay: '0.2s', duration: '6.5s' },
  { id: 'o2', top: '34%', left: '14%', size: 8, delay: '1.7s', duration: '7.2s' },
  { id: 'o3', top: '44%', left: '78%', size: 5, delay: '2.4s', duration: '5.8s' },
  { id: 'o4', top: '62%', left: '22%', size: 7, delay: '0.9s', duration: '6.8s' },
  { id: 'o5', top: '76%', left: '62%', size: 6, delay: '3.2s', duration: '7.5s' },
  { id: 'o6', top: '26%', left: '68%', size: 7, delay: '2.1s', duration: '6.2s' },
  { id: 'o7', top: '86%', left: '84%', size: 5, delay: '1.2s', duration: '6.4s' },
  { id: 'o8', top: '12%', left: '70%', size: 5, delay: '2.8s', duration: '5.9s' },
];

const HEARTS = [
  { id: 'h1', left: '9%', bottom: '10%', size: 14, delay: '0s', duration: '11s', opacity: 0.45 },
  { id: 'h2', left: '24%', bottom: '4%', size: 11, delay: '3.2s', duration: '13s', opacity: 0.35 },
  { id: 'h3', left: '76%', bottom: '6%', size: 15, delay: '1.6s', duration: '12s', opacity: 0.42 },
  { id: 'h4', left: '89%', bottom: '14%', size: 12, delay: '4.8s', duration: '14s', opacity: 0.36 },
  { id: 'h5', left: '52%', bottom: '2%', size: 10, delay: '6.1s', duration: '12.5s', opacity: 0.3 },
];

export default function DreamyBackground({ burst = false }) {
  return (
    <div className={`dreamy-bg ${burst ? 'dreamy-bg--burst' : ''}`} aria-hidden="true">
      {/* Soft pastel aurora glows */}
      <div className="dreamy-bg__aurora dreamy-bg__aurora--pink" />
      <div className="dreamy-bg__aurora dreamy-bg__aurora--lavender" />
      <div className="dreamy-bg__aurora dreamy-bg__aurora--cream" />

      {/* Drifting storybook clouds */}
      <svg
        className="dreamy-bg__cloud dreamy-bg__cloud--top-left"
        viewBox="0 0 260 110"
        fill="none"
      >
        <path
          d="M38 90H216C235 90 248 77 248 61C248 46 236 34 221 33C215 16 198 5 178 5C162 5 148 12 140 24C132 18 122 14 111 14C88 14 70 31 69 53C50 54 35 67 35 84C35 86 36 88 38 90Z"
          fill="url(#cloudGrad1)"
        />
        <defs>
          <linearGradient id="cloudGrad1" x1="35" y1="5" x2="248" y2="90" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0.82" />
            <stop offset="1" stopColor="#FCE7F0" stopOpacity="0.48" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        className="dreamy-bg__cloud dreamy-bg__cloud--top-right"
        viewBox="0 0 260 110"
        fill="none"
      >
        <path
          d="M38 90H216C235 90 248 77 248 61C248 46 236 34 221 33C215 16 198 5 178 5C162 5 148 12 140 24C132 18 122 14 111 14C88 14 70 31 69 53C50 54 35 67 35 84C35 86 36 88 38 90Z"
          fill="url(#cloudGrad2)"
        />
        <defs>
          <linearGradient id="cloudGrad2" x1="35" y1="5" x2="248" y2="90" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0.78" />
            <stop offset="1" stopColor="#EFE6FC" stopOpacity="0.52" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        className="dreamy-bg__cloud dreamy-bg__cloud--bottom"
        viewBox="0 0 320 120"
        fill="none"
      >
        <path
          d="M36 102H278C300 102 315 88 315 69C315 51 301 37 283 36C275 16 254 4 230 4C211 4 194 12 184 26C174 19 162 15 148 15C120 15 98 35 97 61C75 62 58 77 58 96C58 98 59 100 60 102H36Z"
          fill="url(#cloudGrad3)"
        />
        <defs>
          <linearGradient id="cloudGrad3" x1="36" y1="4" x2="315" y2="102" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="1" stopColor="#FDF0F5" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </svg>

      {/* Twinkling 4-point storybook stars */}
      {STARS.map((star) => (
        <svg
          key={star.id}
          className={`dreamy-bg__star dreamy-bg__star--${star.tone}`}
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 1.5C12.7 7.2 16.8 11.3 22.5 12C16.8 12.7 12.7 16.8 12 22.5C11.3 16.8 7.2 12.7 1.5 12C7.2 11.3 11.3 7.2 12 1.5Z" />
        </svg>
      ))}

      {/* Soft glowing dust motes */}
      {SPARKLE_ORBS.map((orb) => (
        <span
          key={orb.id}
          className="dreamy-bg__orb"
          style={{
            top: orb.top,
            left: orb.left,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            animationDelay: orb.delay,
            animationDuration: orb.duration,
          }}
        />
      ))}

      {/* Floating translucent pastel hearts */}
      {HEARTS.map((heart) => (
        <svg
          key={heart.id}
          className="dreamy-bg__heart"
          style={{
            left: heart.left,
            bottom: heart.bottom,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            '--heart-opacity': heart.opacity,
          }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 20.6C11.6 20.6 11.2 20.4 10.9 20.1C6.1 15.8 3 12.9 3 8.9C3 5.8 5.4 3.5 8.4 3.5C10.1 3.5 11.5 4.3 12 5.3C12.5 4.3 13.9 3.5 15.6 3.5C18.6 3.5 21 5.8 21 8.9C21 12.9 17.9 15.8 13.1 20.1C12.8 20.4 12.4 20.6 12 20.6Z" />
        </svg>
      ))}
    </div>
  );
}
