export default function Logo() {
  return (
    <div className="flex items-center gap-2.5 cursor-pointer select-none">

      {/* Circuit board SVG icon */}
      <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="38" y2="38"
            gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#00d4ff" />
            <stop offset="100%" stopColor="#7b2fff" />
          </linearGradient>
          <linearGradient id="g2" x1="38" y1="0" x2="0" y2="38"
            gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#00d4ff" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7b2fff" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Outer rounded square */}
        <rect x="1" y="1" width="36" height="36" rx="10"
          fill="url(#g2)" stroke="url(#g1)" strokeWidth="1.5" />

        {/* Circuit lines going out from centre */}
        <path d="M7 19H12M26 19H31M19 7V12M19 26V31"
          stroke="url(#g1)" strokeWidth="1.5" strokeLinecap="round" />

        {/* Corner dots */}
        <circle cx="7"  cy="19" r="2" fill="#00d4ff" />
        <circle cx="31" cy="19" r="2" fill="#7b2fff" />
        <circle cx="19" cy="7"  r="2" fill="#00d4ff" />
        <circle cx="19" cy="31" r="2" fill="#7b2fff" />

        {/* Centre hexagon */}
        <path d="M19 12L23.5 14.5V20L19 22.5L14.5 20V14.5Z"
          fill="none" stroke="url(#g1)" strokeWidth="1.3" />

        {/* Centre glowing dot */}
        <circle cx="19" cy="17.5" r="2.2" fill="url(#g1)" />

        {/* Small corner squares */}
        <rect x="10" y="10" width="3" height="3" rx="1"
          fill="rgba(0,212,255,0.5)" />
        <rect x="25" y="10" width="3" height="3" rx="1"
          fill="rgba(123,47,255,0.5)" />
        <rect x="10" y="25" width="3" height="3" rx="1"
          fill="rgba(123,47,255,0.5)" />
        <rect x="25" y="25" width="3" height="3" rx="1"
          fill="rgba(0,212,255,0.5)" />

        {/* Diagonal circuit traces */}
        <path
          d="M11.5 11.5L14.5 14.5M23.5 14.5L26.5 11.5M11.5 26.5L14.5 23.5M23.5 20L26.5 26.5"
          stroke="url(#g1)" strokeWidth="0.8" opacity="0.5"
        />
      </svg>

      {/* Text beside the icon */}
      <div className="flex flex-col leading-none">
        <span
          className="font-display font-black text-lg tracking-widest"
          style={{
            fontFamily: "'Orbitron', monospace",
            background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '3px',
          }}
        >
          IT
        </span>
        <span
          className="font-bold uppercase tracking-widest"
          style={{
            fontFamily: "'Rajdhani', sans-serif",
            fontSize: '10px',
            color: '#9ba3bf',
            letterSpacing: '5px',
            marginTop: '2px',
          }}
        >
          MASTERY
        </span>
      </div>

    </div>
  )
}