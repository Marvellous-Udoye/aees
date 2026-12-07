export function ElectricalScene() {
  return (
    <svg
      viewBox="0 0 440 320"
      fill="none"
      aria-hidden="true"
      className="scene-svg"
    >
      <circle cx="338" cy="26" r="168" stroke="rgba(255,255,255,0.07)" />
      <circle cx="338" cy="26" r="118" stroke="rgba(255,255,255,0.06)" />
      <circle cx="338" cy="26" r="68" stroke="rgba(255,255,255,0.05)" />

      <g transform="translate(34 58)">
        <rect
          x="1"
          y="1"
          width="170"
          height="208"
          fill="rgba(255,255,255,0.035)"
          stroke="rgba(255,255,255,0.18)"
        />
        <rect
          x="12"
          y="12"
          width="148"
          height="186"
          stroke="rgba(255,255,255,0.08)"
        />

        {Array.from({ length: 6 }).map((_, index) => {
          const column = index % 2;
          const row = Math.floor(index / 2);

          return (
            <g
              key={index}
              transform={`translate(${22 + column * 66} ${22 + row * 48})`}
            >
              <rect
                width="48"
                height="36"
                fill="rgba(255,255,255,0.05)"
                stroke="rgba(255,255,255,0.16)"
              />
              <rect
                x="20"
                y="7"
                width="8"
                height="16"
                fill={index === 1 ? "#F7941D" : "rgba(255,255,255,0.38)"}
              />
              <path d="M10 29h28" stroke="rgba(255,255,255,0.18)" />
            </g>
          );
        })}

        <circle cx="86" cy="184" r="13" fill="#F7941D" />
        <path d="M89 176l-8 10h5l-2 7 8-11h-5l2-6z" fill="#0B2546" />
      </g>

      <g stroke="rgba(255,255,255,0.2)">
        <path d="M205 118h44v-42h34" />
        <path d="M205 154h60v30h36" />
        <path d="M205 190h30v46h24" />
      </g>
      <g stroke="rgba(255,255,255,0.09)">
        <path d="M249 76V48h52" />
        <path d="M265 184v40h42" />
      </g>

      <path
        className="scene-flow"
        d="M205 118h44v-42h34"
        stroke="#F7941D"
        strokeWidth="2"
      />
      <path
        className="scene-flow"
        d="M205 154h60v30h36"
        stroke="#F7941D"
        strokeWidth="2"
        style={{ animationDelay: "-1.2s" }}
      />
      <path
        className="scene-flow"
        d="M205 190h30v46h24"
        stroke="#F7941D"
        strokeWidth="2"
        style={{ animationDelay: "-2.3s" }}
      />

      <circle className="scene-pulse" cx="283" cy="76" r="4.5" fill="#F7941D" />
      <circle
        className="scene-pulse"
        cx="301"
        cy="184"
        r="4.5"
        fill="#F7941D"
        style={{ animationDelay: "-1.1s" }}
      />
      <circle
        className="scene-pulse"
        cx="259"
        cy="236"
        r="4.5"
        fill="#F7941D"
        style={{ animationDelay: "-1.8s" }}
      />
    </svg>
  );
}

export function SolarScene() {
  return (
    <svg
      viewBox="0 0 440 320"
      fill="none"
      aria-hidden="true"
      className="scene-svg"
    >
      <g className="scene-sun">
        {Array.from({ length: 12 }).map((_, index) => (
          <line
            key={index}
            x1="330"
            y1="44"
            x2="330"
            y2="58"
            stroke="rgba(247,148,29,0.55)"
            strokeWidth="2"
            transform={`rotate(${index * 30} 330 74)`}
          />
        ))}
      </g>
      <circle cx="330" cy="74" r="21" fill="#F7941D" />
      <circle cx="330" cy="74" r="34" stroke="rgba(247,148,29,0.3)" />
      <circle cx="330" cy="74" r="50" stroke="rgba(247,148,29,0.14)" />

      <g transform="translate(48 132)">
        <defs>
          <clipPath id="solar-panel-clip">
            <rect width="244" height="142" />
          </clipPath>
          <linearGradient id="solar-sheen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="rgba(255,255,255,0)" />
            <stop offset="0.5" stopColor="rgba(255,255,255,0.22)" />
            <stop offset="1" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        <rect
          width="244"
          height="142"
          fill="rgba(255,255,255,0.045)"
          stroke="rgba(255,255,255,0.2)"
        />

        {Array.from({ length: 3 }).map((_, index) => (
          <line
            key={`h-${index}`}
            x1="0"
            y1={(index + 1) * 35.5}
            x2="244"
            y2={(index + 1) * 35.5}
            stroke="rgba(255,255,255,0.12)"
          />
        ))}
        {Array.from({ length: 4 }).map((_, index) => (
          <line
            key={`v-${index}`}
            x1={(index + 1) * 48.8}
            y1="0"
            x2={(index + 1) * 48.8}
            y2="142"
            stroke="rgba(255,255,255,0.12)"
          />
        ))}

        <g clipPath="url(#solar-panel-clip)">
          <rect
            className="scene-sheen"
            x="-60"
            y="-30"
            width="90"
            height="210"
            fill="url(#solar-sheen)"
          />
        </g>

        <rect
          width="244"
          height="142"
          stroke="rgba(255,255,255,0.16)"
        />
      </g>

      <g transform="translate(318 176)">
        <rect
          width="84"
          height="98"
          fill="rgba(255,255,255,0.04)"
          stroke="rgba(255,255,255,0.18)"
        />
        <rect x="30" y="-7" width="24" height="7" fill="rgba(255,255,255,0.18)" />
        {Array.from({ length: 4 }).map((_, index) => (
          <rect
            key={index}
            className="scene-bar"
            x="14"
            y={76 - index * 18}
            width="56"
            height="10"
            fill={index === 3 ? "#F7941D" : "rgba(255,255,255,0.28)"}
            style={{
              animationDelay: `${index * 0.18}s`,
              animationDuration: "3.6s",
            }}
          />
        ))}
      </g>
    </svg>
  );
}

export function SecurityScene() {
  return (
    <svg
      viewBox="0 0 440 320"
      fill="none"
      aria-hidden="true"
      className="scene-svg"
    >
      <circle cx="330" cy="108" r="150" stroke="rgba(255,255,255,0.07)" />
      <circle cx="330" cy="108" r="100" stroke="rgba(255,255,255,0.06)" />
      <circle cx="330" cy="108" r="56" stroke="rgba(255,255,255,0.05)" />

      <g className="scene-sweep">
        <path d="M370 81L190 300h250L370 81Z" fill="rgba(247,148,29,0.09)" />
        <path d="M370 81L190 300" stroke="rgba(247,148,29,0.25)" />
        <path d="M370 81L440 300" stroke="rgba(247,148,29,0.25)" />
      </g>

      <g transform="translate(282 54)">
        <rect
          width="88"
          height="54"
          rx="10"
          fill="rgba(255,255,255,0.06)"
          stroke="rgba(255,255,255,0.24)"
        />
        <circle
          cx="88"
          cy="27"
          r="25"
          fill="#0B2546"
          stroke="rgba(255,255,255,0.22)"
        />
        <circle
          cx="88"
          cy="27"
          r="13"
          fill="rgba(255,255,255,0.12)"
          stroke="rgba(255,255,255,0.4)"
        />
        <circle cx="88" cy="27" r="4" fill="#F7941D" />
        <rect x="12" y="10" width="20" height="4" fill="rgba(255,255,255,0.2)" />
        <rect x="12" y="18" width="30" height="4" fill="rgba(255,255,255,0.12)" />
      </g>

      <g
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="1.5"
        strokeLinecap="square"
      >
        <path d="M62 132v-22h22" />
        <path d="M238 110h22v22" />
        <path d="M260 248v22h-22" />
        <path d="M62 270v-22h-22" />
      </g>

      <g className="scene-blink" transform="translate(66 134)">
        <circle cx="4" cy="4" r="4" fill="#F7941D" />
        <text
          x="14"
          y="8"
          fill="rgba(255,255,255,0.6)"
          fontSize="10"
          fontFamily="monospace"
          letterSpacing="2"
        >
          REC
        </text>
      </g>

      {[176, 214, 252].map((y) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="440"
          y2={y}
          stroke="rgba(255,255,255,0.07)"
        />
      ))}
    </svg>
  );
}

export function SmartHomeScene() {
  return (
    <svg
      viewBox="0 0 440 320"
      fill="none"
      aria-hidden="true"
      className="scene-svg"
    >
      <g transform="translate(56 56)">
        <g fill="none">
          <rect
            className="scene-room"
            x="2"
            y="2"
            width="166"
            height="94"
            fill="rgba(255,255,255,0.02)"
          />
          <rect
            className="scene-room"
            x="2"
            y="100"
            width="166"
            height="94"
            fill="rgba(255,255,255,0.02)"
            style={{ animationDelay: "-1.6s" }}
          />
          <rect
            className="scene-room"
            x="172"
            y="2"
            width="96"
            height="128"
            fill="rgba(255,255,255,0.02)"
            style={{ animationDelay: "-3.2s" }}
          />
          <rect
            className="scene-room"
            x="172"
            y="134"
            width="96"
            height="60"
            fill="rgba(255,255,255,0.02)"
            style={{ animationDelay: "-4.8s" }}
          />
        </g>

        <g stroke="rgba(255,255,255,0.22)">
          <rect x="0" y="0" width="270" height="196" />
          <path d="M170 0v196" />
          <path d="M0 98h170" />
          <path d="M170 132h100" />
        </g>
      </g>

      <g
        stroke="rgba(247,148,29,0.4)"
        strokeWidth="1.2"
        strokeDasharray="4 7"
      >
        <path d="M226 154H100V64" />
        <path d="M226 154H100v78" />
        <path d="M226 154h78v-58" />
        <path d="M226 154h78v50" />
      </g>

      <g transform="translate(226 154)">
        <circle r="62" stroke="rgba(247,148,29,0.1)" />
        <circle
          className="scene-pulse"
          r="40"
          fill="rgba(247,148,29,0.09)"
          stroke="rgba(247,148,29,0.32)"
        />
        <circle r="16" fill="#F7941D" />
        <path d="M2 -9L-5 3h5l-2 8 7-11h-5l2-9z" fill="#0B2546" />
      </g>

      <g transform="translate(326 214)">
        <rect
          width="58"
          height="26"
          rx="13"
          fill="rgba(255,255,255,0.07)"
          stroke="rgba(255,255,255,0.2)"
        />
        <circle cx="45" cy="13" r="8" fill="#F7941D" />
      </g>
    </svg>
  );
}

export function MaintenanceScene() {
  return (
    <svg
      viewBox="0 0 440 320"
      fill="none"
      aria-hidden="true"
      className="scene-svg"
    >
      <path
        d="M150 168a96 96 0 0 1 192 0"
        stroke="rgba(255,255,255,0.16)"
      />
      <path
        d="M170 168a76 76 0 0 1 152 0"
        stroke="rgba(255,255,255,0.08)"
      />

      {Array.from({ length: 7 }).map((_, index) => (
        <line
          key={index}
          x1="246"
          y1="84"
          x2="246"
          y2="94"
          stroke={index === 3 ? "rgba(247,148,29,0.8)" : "rgba(255,255,255,0.22)"}
          transform={`rotate(${-80 + index * 26.66} 246 168)`}
        />
      ))}

      <g className="scene-needle">
        <line
          x1="246"
          y1="168"
          x2="246"
          y2="102"
          stroke="#F7941D"
          strokeWidth="2"
        />
        <circle cx="246" cy="168" r="5" fill="#F7941D" />
      </g>

      <g transform="translate(104 108)" className="scene-spin">
        <circle
          r="30"
          fill="rgba(255,255,255,0.04)"
          stroke="rgba(255,255,255,0.22)"
        />
        {Array.from({ length: 8 }).map((_, index) => (
          <rect
            key={index}
            x="-4"
            y="-41"
            width="8"
            height="12"
            fill="rgba(255,255,255,0.2)"
            transform={`rotate(${index * 45})`}
          />
        ))}
        <circle r="10" stroke="rgba(255,255,255,0.3)" />
      </g>

      <path
        d="M38 276h58l14-26 18 52 16-26h58"
        stroke="rgba(255,255,255,0.12)"
      />
      <path
        className="scene-flow"
        d="M38 276h58l14-26 18 52 16-26h58"
        stroke="#F7941D"
        strokeWidth="2"
      />

      <g transform="translate(312 218)">
        {Array.from({ length: 3 }).map((_, index) => (
          <rect
            key={index}
            className="scene-bar"
            x={index * 26}
            y="0"
            width="16"
            height="42"
            fill={index === 2 ? "#F7941D" : "rgba(255,255,255,0.22)"}
            style={{ animationDelay: `${index * 0.2}s` }}
          />
        ))}
      </g>

      <circle cx="342" cy="132" r="5" fill="#F7941D" />
      <circle cx="312" cy="132" r="5" stroke="rgba(255,255,255,0.3)" />
    </svg>
  );
}
