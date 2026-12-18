export default function Sculpture() {
  return (
    <div className="sculpture" aria-hidden="true">
      <div className="sculpture-grid" />
      <svg className="sculpture-orbits" viewBox="0 0 600 600" fill="none">
        <circle
          cx="300"
          cy="300"
          r="272"
          stroke="currentColor"
          strokeDasharray="2 12"
        />
        <circle cx="300" cy="300" r="230" stroke="currentColor" />
        <ellipse
          cx="300"
          cy="300"
          rx="285"
          ry="110"
          stroke="currentColor"
          transform="rotate(-30 300 300)"
        />
        <path
          d="M300 10V34M300 566V590M10 300H34M566 300H590"
          stroke="currentColor"
        />
      </svg>
      <svg className="sculpture-bloom" viewBox="0 0 600 600" fill="none">
        <defs>
          <linearGradient
            id="blade"
            x1="180"
            y1="120"
            x2="380"
            y2="330"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#e2ffb8" />
            <stop offset=".28" stopColor="#a1ff59" />
            <stop offset=".63" stopColor="#457c24" />
            <stop offset=".84" stopColor="#172e12" />
            <stop offset="1" stopColor="#74d33c" />
          </linearGradient>
          <linearGradient
            id="blade-edge"
            x1="200"
            y1="130"
            x2="340"
            y2="300"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#e7ffc9" />
            <stop offset=".6" stopColor="#69a636" />
            <stop offset="1" stopColor="#1a3917" />
          </linearGradient>
          <radialGradient id="hub">
            <stop stopColor="#19221a" />
            <stop offset=".8" stopColor="#080b08" />
            <stop offset="1" stopColor="#597d36" />
          </radialGradient>
          <filter
            id="sculpture-shadow"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feDropShadow
              dx="9"
              dy="16"
              stdDeviation="10"
              floodColor="#000"
              floodOpacity=".6"
            />
          </filter>
        </defs>
        <g filter="url(#sculpture-shadow)">
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 45} 300 300)`}>
              <path
                d="M283 278C206 251 178 188 218 130C249 84 326 96 363 122C301 117 274 153 285 198C294 231 321 245 322 276L300 311Z"
                fill="url(#blade)"
                stroke="url(#blade-edge)"
                strokeWidth="1.2"
              />
              <path
                d="M220 132C196 186 222 237 282 259"
                stroke="#d9ffae"
                strokeOpacity=".42"
              />
            </g>
          ))}
          <circle
            cx="300"
            cy="300"
            r="50"
            fill="url(#hub)"
            stroke="#a2cf70"
            strokeOpacity=".6"
          />
          <path
            d="M290 325V289C290 271 302 267 317 272V283C308 280 303 282 303 291H316V302H303V325Z"
            fill="#b5ff80"
          />
          <circle cx="319" cy="319" r="5" fill="#b5ff80" />
        </g>
      </svg>
      <div className="sculpture-tag tag-top">
        <span className="crosshair" /> CREATIVE ENGINEERING
      </div>
      <div className="sculpture-tag tag-bottom">
        <span className="signal-dot" /> ALWAYS IN THE MAKING
      </div>
      <span className="sculpture-coordinate coordinate-left">01 / EXPLORE</span>
      <span className="sculpture-coordinate coordinate-right">
        X: CREATIVE
        <br />
        Y: ENGINEERING
      </span>
    </div>
  )
}
