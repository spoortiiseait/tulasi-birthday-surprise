export default function TortoiseAndRabbitTogether() {
  return (
    <div className="besties-together">
      <svg
        className="besties-together__svg"
        viewBox="0 0 260 148"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Cute illustration of a little tortoise and a little rabbit sitting happily together"
      >
        {/* Soft meadow ground shadow */}
        <ellipse cx="130" cy="126" rx="96" ry="12" fill="#E6EFE2" />
        <path
          d="M50 124C84 128 176 128 210 124"
          stroke="#A8C5A0"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Decorative little flowers & leaves */}
        <path d="M46 119C40 110 47 103 54 110C54 116 50 120 46 119Z" fill="#A8C5A0" opacity="0.7" />
        <circle cx="56" cy="117" r="4" fill="#F2DDE3" />
        <circle cx="56" cy="117" r="1.5" fill="#FFFDF9" />

        <path d="M214 119C220 110 213 103 206 110C206 116 210 120 214 119Z" fill="#A8C5A0" opacity="0.7" />
        <circle cx="204" cy="117" r="4" fill="#F2DDE3" />
        <circle cx="204" cy="117" r="1.5" fill="#FFFDF9" />

        {/* Floating Heart Between Them */}
        <path
          className="besties-together__heart"
          d="M130 42C129.3 42 128.7 41.7 128.2 41.2C120.7 34.5 117 30.5 117 24.8C117 20.6 120.2 17.5 124.3 17.5C126.7 17.5 128.9 18.7 130 20.5C131.1 18.7 133.3 17.5 135.7 17.5C139.8 17.5 143 20.6 143 24.8C143 30.5 139.3 34.5 131.8 41.2C131.3 41.7 130.7 42 130 42Z"
          fill="#DCA4B5"
        />
        <path
          d="M96 34L97.5 38L101.5 39.5L97.5 41L96 45L94.5 41L90.5 39.5L94.5 38L96 34Z"
          fill="#CFA659"
          opacity="0.85"
        />
        <path
          d="M164 32L165.5 36L169.5 37.5L165.5 39L164 43L162.5 39L158.5 37.5L162.5 36L164 32Z"
          fill="#A8C5A0"
        />

        {/* LITTLE TORTOISE (left, leaning warmly toward Rabbit) */}
        <g className="besties-together__tortoise">
          {/* Legs */}
          <ellipse cx="76" cy="118" rx="7" ry="5.5" fill="#F4DAB9" stroke="#C6A47E" strokeWidth="1.5" />
          <ellipse cx="106" cy="118" rx="7" ry="5.5" fill="#F4DAB9" stroke="#C6A47E" strokeWidth="1.5" />
          {/* Head */}
          <path
            d="M111 106C122 106 130 100 130 92C130 84 122 80 114 84C110 86 108 94 108 102Z"
            fill="#F7E1C4"
            stroke="#C6A47E"
            strokeWidth="1.6"
          />
          <circle cx="121" cy="91" r="2" fill="#2F4632" />
          <ellipse cx="118.5" cy="95.5" rx="3.2" ry="1.8" fill="#F2B8C8" opacity="0.75" />
          <path d="M121 97C123 98.3 125 98 126 96.8" stroke="#456348" strokeWidth="1.3" strokeLinecap="round" />

          {/* Shell */}
          <path
            d="M62 111C62 85 77 72 93 72C109 72 118 85 118 111Z"
            fill="#B7D1B0"
            stroke="#7FA886"
            strokeWidth="1.7"
          />
          <path
            d="M75 86C82 82 97 82 104 87M70 99H110M90 73V110"
            stroke="#FAF7EF"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.75"
          />
          <path d="M60 111H120" stroke="#E9D2A4" strokeWidth="3.8" strokeLinecap="round" />
        </g>

        {/* LITTLE RABBIT (right, sitting cozily beside Tortoise) */}
        <g className="besties-together__rabbit">
          {/* Fluffy tail */}
          <circle cx="195" cy="109" r="8" fill="#FFFDF9" stroke="#DCE5D6" strokeWidth="1.5" />
          {/* Left & Right Ears */}
          <ellipse cx="160" cy="48" rx="8" ry="20" transform="rotate(-10 160 48)" fill="#FFFDF9" stroke="#D8DFD2" strokeWidth="1.6" />
          <ellipse cx="160" cy="50" rx="4" ry="13" transform="rotate(-10 160 50)" fill="#F2DDE3" />

          <ellipse cx="178" cy="48" rx="8" ry="20" transform="rotate(10 178 48)" fill="#FFFDF9" stroke="#D8DFD2" strokeWidth="1.6" />
          <ellipse cx="178" cy="50" rx="4" ry="13" transform="rotate(10 178 50)" fill="#F2DDE3" />

          {/* Tiny Blush Ribbon Bow */}
          <g transform="translate(174 58) rotate(12)">
            <path d="M0 0C-6 -5 -9 -1 -7 3C-5 6 -2 3 0 0Z" fill="#DCA4B5" />
            <path d="M0 0C6 -5 9 -1 7 3C5 6 2 3 0 0Z" fill="#DCA4B5" />
            <circle cx="0" cy="0.5" r="2.2" fill="#FFFDF9" stroke="#C97D93" strokeWidth="1" />
          </g>

          {/* Sitting Body */}
          <ellipse cx="169" cy="103" rx="22" ry="18" fill="#FFFDF9" stroke="#D8DFD2" strokeWidth="1.6" />
          {/* Little Feet */}
          <ellipse cx="157" cy="118" rx="8" ry="4.5" fill="#FFFDF9" stroke="#D8DFD2" strokeWidth="1.5" />
          <ellipse cx="179" cy="118" rx="8" ry="4.5" fill="#FFFDF9" stroke="#D8DFD2" strokeWidth="1.5" />

          {/* Head */}
          <circle cx="168" cy="74" r="22" fill="#FFFDF9" stroke="#D8DFD2" strokeWidth="1.6" />
          {/* Happy Eyes & Cheeks */}
          <path d="M156 72C157.5 69.5 161 69.5 162.5 72" stroke="#2F4632" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M172 72C173.5 69.5 177 69.5 178.5 72" stroke="#2F4632" strokeWidth="1.9" strokeLinecap="round" />
          <ellipse cx="155" cy="77.5" rx="4.2" ry="2.4" fill="#F2B8C8" opacity="0.78" />
          <ellipse cx="180" cy="77.5" rx="4.2" ry="2.4" fill="#F2B8C8" opacity="0.78" />
          {/* Nose & Smile */}
          <ellipse cx="167.5" cy="76.5" rx="2.2" ry="1.5" fill="#C97D93" />
          <path d="M164.5 79.5C166 81.5 169 81.5 170.5 79.5" stroke="#456348" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
