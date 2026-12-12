type Kind = "kit" | "database" | "agent" | "layers";

function Kit() {
  return (
    <>
      <defs>
        <g id="cube" strokeLinejoin="round">
          <path fill="url(#kit-fill)" d="M0 0 22-12 44 0v25L22 37 0 25Z" />
          <path fill="currentColor" fillOpacity=".32" d="M0 0 22-12 44 0 22 12Z" />
          <path fill="url(#dots-kit)" d="M0 0 22 12V37L0 25Z" />
          <path d="M22 37V12L44 0M5 0l17-9 17 9" fill="none" strokeOpacity=".6" />
        </g>
      </defs>
      <use href="#cube" x="-22" y="-3" />
      <use href="#cube" x="-48" y="10" />
      <use href="#cube" x="4" y="10" />
      <use href="#cube" x="-22" y="24" />
      <use href="#cube" x="-48" y="-21" />
      <use href="#cube" x="4" y="-21" />
      <use href="#cube" x="-22" y="-7" />
      <use href="#cube" x="-22" y="-47" />
    </>
  );
}

function Database() {
  return (
    <>
      {[18, -9, -36].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path fill="url(#database-fill)" d="M-45 0v21a45 15 0 0 0 90 0V0Z" />
          <path
            fill="url(#dots-database)"
            d="M-45 0v21a45 15 0 0 0 45 15V0Z"
            stroke="none"
          />
          <ellipse rx="45" ry="15" fill="url(#database-fill)" />
          <ellipse rx="44" ry="14" fill="currentColor" opacity=".22" />
          <path d="M-36 17v5m4-3v5m4-3v5m4-4v5M7 25q12-.4 19-3" strokeWidth="2" />
          <circle cx="34" cy="19" r="2" fill="currentColor" />
        </g>
      ))}
      <ellipse cy="-36" rx="36" ry="10" strokeOpacity=".68" />
      <ellipse cy="-36" rx="25" ry="6" strokeOpacity=".4" />
    </>
  );
}

function Agent() {
  return (
    <g strokeLinejoin="round">
      <path d="M0-49v21" strokeWidth="3" />
      <circle cy="-51" r="5" fill="currentColor" />
      <path fill="url(#agent-fill)" d="M-43-14h86v35h-86ZM-50-9h100v25h-100Z" />
      <rect x="-42" y="-30" width="84" height="74" rx="20" fill="url(#agent-fill)" />
      <rect x="-42" y="-26" width="84" height="70" rx="18" fill="url(#dots-agent)" />
      <rect x="-34" y="-17" width="68" height="42" rx="13" fill="url(#agent-fill)" />
      <rect x="-30" y="-13" width="60" height="34" rx="10" fill="#110f0c" />
      <path strokeWidth="7" strokeLinecap="round" d="M-13 0v8m26-8v8" />
      <path strokeWidth="2" d="M-8 33H8M-30-21h10M20-21h10" />
      <path d="M-25 43v5h12v-4m26 0v4h12v-5" />
    </g>
  );
}

function Layers() {
  return (
    <g strokeLinejoin="round">
      {[24, 2, -20].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="M-53 0 0-29 53 0v7L0 36-53 7Z" fill="url(#layers-fill)" />
          <path d="M-53 0 0 29 53 0 0-29Z" fill="currentColor" fillOpacity=".18" />
          <path d="M-53 0 0 29v7L-53 7Z" fill="url(#dots-layers)" />
          <path d="M-45 0 0 24 45 0 0-24Z" opacity=".55" />
        </g>
      ))}
      <path d="m-11-25-13 5 13 5m22-10 13 5-13 5M7-30-7-10" strokeWidth="3" />
    </g>
  );
}

const illustrations = { kit: Kit, database: Database, agent: Agent, layers: Layers };

export function ProjectArt({ kind }: { kind: Kind }) {
  const Illustration = illustrations[kind];
  return (
    <div className="art">
      <svg
        aria-hidden="true"
        viewBox="-140 -78 280 156"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
      >
        <defs>
          <pattern id={`dots-${kind}`} width="3" height="3" patternUnits="userSpaceOnUse">
            <circle
              cx="1"
              cy="1"
              r=".79"
              stroke="none"
              fill="currentColor"
              opacity=".69"
            />
          </pattern>
          <linearGradient id={`${kind}-fill`} x1="0" x2="1" y1="0" y2=".2">
            <stop stopColor="currentColor" />
            <stop offset=".03" stopColor="var(--shade)" />
            <stop offset=".7" stopColor="#121313" />
            <stop offset="1" stopColor="var(--shade)" />
          </linearGradient>
        </defs>
        <g opacity=".55" strokeWidth="1">
          <path d="M-107-32h8m-4-4v8M96 36h8m-4-4v8M82-42h5m-2.5-2.5v5m-172 77h6m-3-3v6" />
          <path
            d="M-140 21h42l25-15h14M140-11h-37L85 0H61M-140 25h49m231-41h-55"
            opacity=".4"
          />
          <circle cx="-60" cy="6" r="2" />
          <circle cx="61" r="2" />
        </g>
        <Illustration />
      </svg>
    </div>
  );
}
