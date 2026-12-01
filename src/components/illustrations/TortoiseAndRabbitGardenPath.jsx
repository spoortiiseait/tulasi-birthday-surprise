/**
 * Cute storybook illustration of a little tortoise and a little rabbit
 * walking together along a peaceful garden path toward a warm sunset.
 */
export default function TortoiseAndRabbitGardenPath() {
  return (
    <div className="ch7-illustration">
      <svg
        className="ch7-illustration__svg"
        viewBox="0 0 360 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Cute illustration of a rabbit and a tortoise walking together along a peaceful garden path toward a warm sunset"
      >
        <defs>
          <linearGradient id="ch7Sky" x1="180" y1="8" x2="180" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FAF7EF" />
            <stop offset="48%" stopColor="#F8E2E7" />
            <stop offset="100%" stopColor="#FCE7C8" />
          </linearGradient>
          <radialGradient id="ch7SunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF5CC" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#FAD29B" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FAD29B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ch7Meadow" x1="180" y1="120" x2="180" y2="196" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D7E7D0" />
            <stop offset="100%" stopColor="#BBD4B3" />
          </linearGradient>
          <linearGradient id="ch7Path" x1="180" y1="124" x2="180" y2="196" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF9EC" />
            <stop offset="100%" stopColor="#F2E4CE" />
          </linearGradient>
          <clipPath id="ch7FrameClip">
            <rect x="8" y="8" width="344" height="184" rx="24" />
          </clipPath>
        </defs>

        <g clipPath="url(#ch7FrameClip)">
          {/* Dreamy sunset sky */}
          <rect x="8" y="8" width="344" height="130" fill="url(#ch7Sky)" />

          {/* Warm glowing sunset */}
          <circle cx="180" cy="112" r="56" fill="url(#ch7SunGlow)" className="ch7-sun-glow" />
          <circle cx="180" cy="114" r="26" fill="#FFE8A8" opacity="0.92" />

          {/* Soft clouds */}
          <ellipse cx="78" cy="48" rx="28" ry="9" fill="#FFFDF9" opacity="0.72" />
          <ellipse cx="96" cy="45" rx="20" ry="8" fill="#FFFDF9" opacity="0.72" />
          <ellipse cx="276" cy="54" rx="30" ry="9" fill="#FFFDF9" opacity="0.68" />
          <ellipse cx="258" cy="51" rx="18" ry="7" fill="#FFFDF9" opacity="0.68" />

          {/* Twinkling stars */}
          <path d="M52 34L53.5 38L57.5 39.5L53.5 41L52 45L50.5 41L46.5 39.5L50.5 38L52 34Z" fill="#E4BF74" opacity="0.85" />
          <path d="M308 32L309.5 35.5L313 37L309.5 38.5L308 42L306.5 38.5L303 37L306.5 35.5L308 32Z" fill="#E4BF74" opacity="0.85" />
          <circle cx="132" cy="30" r="2" fill="#DCA4B5" opacity="0.8" />
          <circle cx="232" cy="28" r="2" fill="#A8C5A0" opacity="0.8" />

          {/* Distant sage hills */}
          <path d="M8 124 Q90 96 180 118 Q270 96 352 124 V140 H8 Z" fill="#C9DEC2" opacity="0.75" />

          {/* Peaceful garden meadow */}
          <rect x="8" y="122" width="344" height="72" fill="url(#ch7Meadow)" />

          {/* Winding garden path toward the sunset */}
          <path
            d="M 164 122 Q 178 148, 128 194 H 236 Q 196 148, 196 122 Z"
            fill="url(#ch7Path)"
            stroke="#E6D6BC"
            strokeWidth="1.2"
          />

          {/* Garden flowers along the path */}
          <g>
            <path d="M56 156 Q62 146 68 156" stroke="#7FA886" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="56" cy="152" r="4.5" fill="#F2DDE3" />
            <circle cx="56" cy="152" r="1.8" fill="#FFFDF9" />
            <circle cx="72" cy="166" r="4" fill="#FFFDF9" />
            <circle cx="72" cy="166" r="1.6" fill="#E4BF74" />

            <circle cx="104" cy="144" r="3.5" fill="#F2DDE3" />
            <circle cx="104" cy="144" r="1.4" fill="#FFFDF9" />

            <path d="M292 158 Q298 148 304 158" stroke="#7FA886" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="292" cy="154" r="4.5" fill="#F2DDE3" />
            <circle cx="292" cy="154" r="1.8" fill="#FFFDF9" />
            <circle cx="272" cy="168" r="4" fill="#FFFDF9" />
            <circle cx="272" cy="168" r="1.6" fill="#E4BF74" />

            <circle cx="252" cy="144" r="3.5" fill="#F2DDE3" />
            <circle cx="252" cy="144" r="1.4" fill="#FFFDF9" />
          </g>

          {/* Floating heart above them */}
          <path
            className="ch7-walk-heart"
            d="M180 96 C179.4 96 178.9 95.7 178.5 95.3 C172.5 90 169.5 86.8 169.5 82.4 C169.5 79.1 172 76.6 175.3 76.6 C177.2 76.6 179 77.6 180 79 C181 77.6 182.8 76.6 184.7 76.6 C188 76.6 190.5 79.1 190.5 82.4 C190.5 86.8 187.5 90 181.5 95.3 C181.1 95.7 180.6 96 180 96 Z"
            fill="#DCA4B5"
          />

          {/* LITTLE TORTOISE (left, walking side-by-side) */}
          <g className="ch7-walk-tortoise">
            <ellipse cx="144" cy="162" rx="18" ry="4" fill="#7FA886" opacity="0.22" />
            <ellipse cx="134" cy="157" rx="5.5" ry="4" fill="#F4DAB9" stroke="#C6A47E" strokeWidth="1.3" />
            <ellipse cx="152" cy="157" rx="5.5" ry="4" fill="#F4DAB9" stroke="#C6A47E" strokeWidth="1.3" />
            {/* Head */}
            <path
              d="M156 148 C164 148 169 143 169 138 C169 132 163 129 157 132 C154 134 153 140 153 146 Z"
              fill="#F7E1C4"
              stroke="#C6A47E"
              strokeWidth="1.4"
            />
            <circle cx="163" cy="137" r="1.6" fill="#2F4632" />
            <ellipse cx="161" cy="140.5" rx="2.5" ry="1.3" fill="#F2B8C8" opacity="0.75" />
            {/* Shell */}
            <path
              d="M124 152 C124 132 135 123 146 123 C157 123 163 132 163 152 Z"
              fill="#B7D1B0"
              stroke="#7FA886"
              strokeWidth="1.5"
            />
            <path
              d="M133 133 C139 130 149 130 154 134 M129 143 H158 M144 124 V151"
              stroke="#FAF7EF"
              strokeWidth="1.3"
              strokeLinecap="round"
              opacity="0.75"
            />
            <path d="M123 152 H164" stroke="#E9D2A4" strokeWidth="3.2" strokeLinecap="round" />
          </g>

          {/* LITTLE RABBIT (right, walking side-by-side) */}
          <g className="ch7-walk-rabbit">
            <ellipse cx="212" cy="162" rx="18" ry="4" fill="#7FA886" opacity="0.22" />
            {/* Fluffy tail */}
            <circle cx="228" cy="149" r="6" fill="#FFFDF9" stroke="#DCE5D6" strokeWidth="1.3" />
            {/* Ears */}
            <ellipse cx="204" cy="105" rx="6" ry="15" transform="rotate(-10 204 105)" fill="#FFFDF9" stroke="#D8DFD2" strokeWidth="1.4" />
            <ellipse cx="204" cy="107" rx="3" ry="10" transform="rotate(-10 204 107)" fill="#F2DDE3" />
            <ellipse cx="218" cy="105" rx="6" ry="15" transform="rotate(10 218 105)" fill="#FFFDF9" stroke="#D8DFD2" strokeWidth="1.4" />
            <ellipse cx="218" cy="107" rx="3" ry="10" transform="rotate(10 218 107)" fill="#F2DDE3" />
            {/* Blush bow */}
            <g transform="translate(215 113) rotate(10)">
              <path d="M0 0 C-5 -4 -7 -1 -5 2 C-3 5 -1 2 0 0 Z" fill="#DCA4B5" />
              <path d="M0 0 C5 -4 7 -1 5 2 C3 5 1 2 0 0 Z" fill="#DCA4B5" />
              <circle cx="0" cy="0.5" r="1.8" fill="#FFFDF9" stroke="#C97D93" strokeWidth="0.9" />
            </g>
            {/* Body & feet */}
            <ellipse cx="211" cy="145" rx="16" ry="14" fill="#FFFDF9" stroke="#D8DFD2" strokeWidth="1.4" />
            <ellipse cx="203" cy="157" rx="6.5" ry="3.8" fill="#FFFDF9" stroke="#D8DFD2" strokeWidth="1.3" />
            <ellipse cx="219" cy="157" rx="6.5" ry="3.8" fill="#FFFDF9" stroke="#D8DFD2" strokeWidth="1.3" />
            {/* Head */}
            <circle cx="211" cy="124" r="16" fill="#FFFDF9" stroke="#D8DFD2" strokeWidth="1.4" />
            <path d="M202 122 C203 120 206 120 207 122" stroke="#2F4632" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M214 122 C215 120 218 120 219 122" stroke="#2F4632" strokeWidth="1.6" strokeLinecap="round" />
            <ellipse cx="201" cy="126.5" rx="3.2" ry="1.8" fill="#F2B8C8" opacity="0.78" />
            <ellipse cx="220" cy="126.5" rx="3.2" ry="1.8" fill="#F2B8C8" opacity="0.78" />
            <ellipse cx="210.5" cy="125.5" rx="1.8" ry="1.2" fill="#C97D93" />
            <path d="M208 128 C209.5 129.5 211.5 129.5 213 128" stroke="#456348" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        </g>

        {/* Storybook frame border */}
        <rect
          x="8"
          y="8"
          width="344"
          height="184"
          rx="24"
          fill="none"
          stroke="#A8C5A0"
          strokeWidth="1.6"
          opacity="0.75"
        />
      </svg>
    </div>
  );
}
