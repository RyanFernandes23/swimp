export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold text-muted-foreground shadow-sm">
        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
        Interactive Guide · Updated Aug 2026
      </div>
      <h1>
        Decoding the <span className="grad">Transformer</span> Architecture
      </h1>
      <p className="sub">
        How machines read, reason, and write. A hands-on walk through the
        attention-driven neural network behind ChatGPT, Claude, and Gemini.
      </p>
      <div className="meta">
        <span className="inline-flex items-center gap-1.5">
          <span>~15 min read</span>
          <span className="h-1 w-1 rounded-full bg-slate-300" />
          <span>8 interactive demos</span>
          <span className="h-1 w-1 rounded-full bg-slate-300" />
          <span>Beginner friendly</span>
        </span>
      </div>

      <div className="hero-diagram">
        <svg viewBox="0 0 900 320" role="img" aria-label="Transformer architecture diagram" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#38bdf8" />
            </marker>
          </defs>

          {/* INPUT */}
          <g>
            <rect x="30" y="40" width="170" height="170" rx="10" className="hd-blk" />
            <text x="115" y="28" textAnchor="middle" className="hd-label">INPUT</text>
            <text x="115" y="70" textAnchor="middle" className="hd-label">Tokens</text>
            {["je", "suis", "étudiant"].map((t, i) => (
              <g key={t}>
                <rect x="55" y={85 + i * 38} width="120" height="30" rx="6" className="hd-tok" />
                <text x="115" y={104 + i * 38} textAnchor="middle" className="hd-label" style={{ fill: "#fff" }}>{t}</text>
              </g>
            ))}
          </g>

          {/* ENCODER */}
          <g>
            <rect x="280" y="40" width="230" height="170" rx="10" className="hd-blk hd-enc" />
            <text x="395" y="28" textAnchor="middle" className="hd-label">ENCODER</text>
            <text x="395" y="88" textAnchor="middle" className="hd-label" style={{ fontWeight: 700 }}>Self-Attention</text>
            <text x="395" y="120" textAnchor="middle" className="hd-label">Feed-Forward</text>
            <text x="395" y="165" textAnchor="middle" className="hd-label">× N layers</text>
            <rect x="310" y="175" width="170" height="3" rx="1.5" className="hd-tok" />
          </g>

          {/* DECODER */}
          <g>
            <rect x="580" y="40" width="230" height="170" rx="10" className="hd-blk hd-dec" />
            <text x="695" y="28" textAnchor="middle" className="hd-label">DECODER</text>
            <text x="695" y="88" textAnchor="middle" className="hd-label" style={{ fontWeight: 700 }}>Self-Attention</text>
            <text x="695" y="120" textAnchor="middle" className="hd-label">Cross-Attention</text>
            <text x="695" y="150" textAnchor="middle" className="hd-label">Feed-Forward</text>
            <text x="695" y="185" textAnchor="middle" className="hd-label">Softmax</text>
          </g>

          {/* OUTPUT */}
          <g>
            <rect x="700" y="235" width="170" height="40" rx="10" className="hd-blk" />
            <text x="785" y="259" textAnchor="middle" className="hd-label" style={{ fill: "#34d399", fontWeight: 700 }}>I am a student</text>
          </g>

          {/* FLOWS */}
          <path className="dash-flow" d="M205 125 H275" markerEnd="url(#arr)" />
          <path className="dash-flow" d="M515 125 H575" markerEnd="url(#arr)" />
          <path className="dash-flow" d="M785 215 V230" markerEnd="url(#arr)" />
          <path className="dash-flow pink" d="M780 70 H720" markerEnd="url(#arr)" />
          <circle r="5" className="hd-trav hd-pulse" fill="#f59e0b">
            <animateMotion dur="3s" repeatCount="indefinite" path="M205 125 L275 125" />
          </circle>
          <circle r="5" className="hd-trav hd-pulse" fill="#38bdf8">
            <animateMotion dur="2.2s" repeatCount="indefinite" path="M515 125 L575 125" />
          </circle>

          {/* INPUT TOKEN LABEL BELOW */}
          <text x="115" y="240" textAnchor="middle" className="hd-label">"je suis étudiant"</text>
          <text x="785" y="300" textAnchor="middle" className="hd-label">target tokens</text>
        </svg>
      </div>
    </header>
  )
}