type Kind = keyof typeof illustrations;

function Kit() {
  return (
    <g>
      <defs>
        <path id="dial" d="M43.33-7.64A44 44 0 1 1 7.64-43.33M23.2-23.2 38.48-38.48" />
      </defs>
      <use href="#dial" strokeWidth="14" />
      <use href="#dial" strokeWidth="11" stroke="url(#kit-fill)" />
      <use href="#dial" strokeWidth="10" stroke="url(#dots-kit)" />
      <circle r="17" fill="url(#kit-fill)" />
      <circle r="13" fill="currentColor" fillOpacity=".55" />
    </g>
  );
}

function Database() {
  return (
    <g>
      <defs>
        <g id="disks">
          <ellipse cy="-26" rx="40" ry="18" />
          <path d="M-40 0C-40 11-22 18 0 18C17.6 18 32.4 13.2 37.6 6.4M-40 26C-40 37-22 44 0 44S40 37 40 26" />
        </g>
      </defs>
      <use href="#disks" strokeWidth="13" />
      <use href="#disks" strokeWidth="10" stroke="#10181d" />
      <use href="#disks" strokeWidth="9" stroke="url(#dots-database)" />
      <circle cx="30" cy="-3.2" r="13" fill="url(#database-fill)" />
      <circle cx="30" cy="-3.2" r="9" fill="currentColor" fillOpacity=".65" />
    </g>
  );
}

function Preflight() {
  return (
    <g strokeLinejoin="round">
      <defs>
        <path
          id="preflight-mark"
          fillRule="evenodd"
          d="M-53-43.5h78c27 0 36 24 21 45-9 12-21 18-39 18H-8l-12 24h-27l36-69h-24Z
             M-2 1.5l12-24h18c6 0 6 6 3 12s-9 12-18 12Z"
        />
      </defs>
      <use href="#preflight-mark" fill="url(#preflight-fill)" />
      <use href="#preflight-mark" fill="url(#dots-preflight)" />
      <path d="M-53-16.5h27l-9 18Z" fill="currentColor" fillOpacity=".65" />
    </g>
  );
}

function Tabs() {
  return (
    <g>
      {[-37, 0, 37].map((x) => (
        <g key={x} transform={`translate(${x} -43)`}>
          <rect
            x="-14"
            width="28"
            height={x === 0 ? 86 : 36}
            rx="8"
            fill="url(#tabs-fill)"
          />
          <rect
            x="-10"
            y="4"
            width="20"
            height={x === 0 ? 78 : 28}
            rx="5"
            fill="url(#dots-tabs)"
            strokeOpacity=".5"
          />
        </g>
      ))}
    </g>
  );
}

function RepoLens() {
  return (
    <g>
      <defs>
        <rect id="repolens-tile" x="-48" y="-48" width="96" height="96" rx="26" />
        <path id="repolens-mark" d="M-24 26V-10a22 22 0 1 1 22 22h-22M10 10l16 16" />
      </defs>
      <use href="#repolens-tile" fill="url(#repolens-fill)" />
      <use href="#repolens-tile" fill="url(#dots-repolens)" fillOpacity=".3" />
      <g strokeLinecap="round" strokeLinejoin="round">
        <use href="#repolens-mark" strokeWidth="11" />
        <use href="#repolens-mark" stroke="url(#repolens-fill)" strokeWidth="8" />
        <use href="#repolens-mark" stroke="url(#dots-repolens)" strokeWidth="7" />
      </g>
      <circle cx="-2" cy="-10" r="7" fill="currentColor" />
    </g>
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

const illustrations = {
  kit: Kit,
  database: Database,
  preflight: Preflight,
  tabs: Tabs,
  repolens: RepoLens,
  agent: Agent,
  layers: Layers,
};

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
