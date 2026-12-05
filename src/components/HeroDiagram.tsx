export function HeroDiagram() {
  return <figure className="hero-diagram" aria-label="复数向量加法示意，z 为 2+i，w 为 1+2i，和为 3+3i。">
    <svg viewBox="0 0 316 224" aria-hidden="true">
      <defs>
        <pattern id="hero-grid" x="112" y="158" width="27" height="27" patternUnits="userSpaceOnUse">
          <path d="M 27 0 H 0 V 27" fill="none" stroke="#c2d8c5" strokeWidth="1" />
        </pattern>
        <marker id="hero-green" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#29684d" /></marker>
        <marker id="hero-blue" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#506e8c" /></marker>
        <marker id="hero-orange" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#a75432" /></marker>
      </defs>
      <rect x="24" y="23" width="268" height="182" fill="url(#hero-grid)"/>
      <path d="M29 158h254M112 199V28" stroke="#698573" strokeWidth="1.2" />
      <path d="m279 154 4 4-4 4m-171-130 4-4 4 4" fill="none" stroke="#698573" strokeWidth="1.2" />
      <path d="m166 131 27-54m-54 27 54-27" stroke="#85a28b" strokeDasharray="4 4" fill="none" />
      <path d="m112 158 79-79" stroke="#a75432" strokeWidth="2.2" fill="none" markerEnd="url(#hero-orange)" />
      <path d="m112 158 52-26" stroke="#29684d" strokeWidth="2" fill="none" markerEnd="url(#hero-green)" />
      <path d="m112 158 26-52" stroke="#506e8c" strokeWidth="2" fill="none" markerEnd="url(#hero-blue)" />
      <circle cx="112" cy="158" r="3" fill="#2b6048" />
      <g fontFamily="Cambria Math, Georgia, serif" fontStyle="italic" fontSize="15">
        <text x="171" y="141" fill="#29684d">z</text><text x="126" y="96" fill="#506e8c">w</text>
        <text x="202" y="74" fill="#984728">z + w</text>
        <text x="266" y="148" fill="#4b6a56">Re</text><text x="124" y="36" fill="#4b6a56">Im</text>
        <text x="98" y="174" fill="#4b6a56">0</text>
      </g>
    </svg>
    <figcaption>复平面上的向量加法</figcaption>
  </figure>
}
