// ColonyPanel.jsx — the light colony-status panel that replaces a map (spec §1).
// Two halves, both display-only (the server owns all gameplay truth):
//
//   1. AUSTIN'S COLONY — a small SVG scene of the Brazos bottomlands. One log
//      cabin is always there; a cluster of cabins, cotton fields, a cotton gin,
//      and cattle appear as the Colony meter grows. Unbuilt pieces show as faint
//      dashed "plans." Below the scene, labeled chips repeat the same status in
//      text — color/shape is never the only signal.
//
//   2. THE FOURTEEN YEARS — the six chapters, 1821–1835, as a simple list with
//      the current chapter highlighted.

const STAGES = [
  { key: 'cabins', name: 'A settlement', icon: '🏠', at: 58 },
  { key: 'fields', name: 'Cotton fields', icon: '🌾', at: 66 },
  { key: 'gin',    name: 'Cotton gin',    icon: '⚙️', at: 74 },
  { key: 'herd',   name: 'Cattle & trade', icon: '🐂', at: 82 },
];

// Fixed chapter design (client display only; titles mirror the adapter).
const CHAPTERS = [
  { n: 1, title: 'The Inheritance', date: '1821–22' },
  { n: 2, title: 'The Building Years', date: '1822–25' },
  { n: 3, title: 'Fredonia & a Hard Truth', date: '1826–27' },
  { n: 4, title: 'The Door Slams Shut', date: '1830' },
  { n: 5, title: 'The Conventions', date: '1832–33' },
  { n: 6, title: 'The Arrest & the Turn', date: '1834–35' },
];

export default function ColonyPanel({ meters, chapterIndex = 0 }) {
  const colony = meters?.colony ?? 50;
  const built = (at) => colony >= at;
  const cur = Math.max(0, Math.min(CHAPTERS.length - 1, chapterIndex));

  return (
    <div className="mission-panel">
      <div className="mission-scene-wrap">
        <div className="panel-title">Austin's colony</div>
        <svg
          className="mission-scene"
          viewBox="0 0 300 170"
          role="img"
          aria-label={`Austin's colony on the Brazos. Built so far: a first cabin${built(58) ? ', a settlement of cabins' : ''}${built(66) ? ', cotton fields' : ''}${built(74) ? ', a cotton gin' : ''}${built(82) ? ', cattle and trade' : ''}.`}
        >
          {/* sky + ground */}
          <rect x="0" y="0" width="300" height="112" className="sc-sky" rx="10" />
          <rect x="0" y="106" width="300" height="64" className="sc-ground" rx="10" />

          {/* the Brazos River, winding across the bottomlands */}
          <path d="M0 150 C 60 138, 110 158, 170 146 C 220 136, 260 150, 300 142 L300 170 L0 170 Z"
                className="sc-river" aria-hidden="true" />

          {/* live oaks, left and right (rounded — not East Texas pines) */}
          <g className="sc-oaks" aria-hidden="true">
            <rect x="30" y="96" width="5" height="16" className="sc-trunk" />
            <ellipse cx="32" cy="90" rx="18" ry="14" className="sc-oak" />
            <rect x="270" y="98" width="5" height="16" className="sc-trunk" />
            <ellipse cx="272" cy="92" rx="16" ry="13" className="sc-oak" />
          </g>

          {/* first log cabin — always standing (the Old Three Hundred begin) */}
          <g className="sc-cabin" aria-hidden="true">
            <rect x="128" y="90" width="40" height="26" className="sc-cabin-wall" />
            <path d="M124 90 L148 76 L172 90 Z" className="sc-cabin-roof" />
            <rect x="142" y="100" width="12" height="16" className="sc-cabin-door" />
            {/* log lines */}
            <line x1="128" y1="98" x2="168" y2="98" className="sc-log" />
            <line x1="128" y1="106" x2="168" y2="106" className="sc-log" />
          </g>

          {/* a settlement — more cabins — Colony ≥ 58 */}
          <g className={`sc-piece ${built(58) ? 'built' : 'planned'}`} aria-hidden="true">
            <rect x="86" y="98" width="26" height="18" className="sc-cabin-wall" />
            <path d="M83 98 L99 88 L115 98 Z" className="sc-cabin-roof" />
            <rect x="188" y="96" width="30" height="20" className="sc-cabin-wall" />
            <path d="M185 96 L203 85 L221 96 Z" className="sc-cabin-roof" />
          </g>

          {/* cotton fields — rows of low green plants with white bolls — Colony ≥ 66 */}
          <g className={`sc-piece ${built(66) ? 'built' : 'planned'}`} aria-hidden="true">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <g key={i}>
                <line x1={52 + i * 8} y1="128" x2={52 + i * 8} y2="120" className="sc-cotton-stem" />
                <circle cx={52 + i * 8} cy="119" r="2.1" className="sc-cotton-boll" />
              </g>
            ))}
          </g>

          {/* cotton gin — a larger barn with a gin wheel — Colony ≥ 74 */}
          <g className={`sc-piece ${built(74) ? 'built' : 'planned'}`} aria-hidden="true">
            <rect x="224" y="92" width="34" height="24" className="sc-gin-wall" />
            <path d="M220 92 L241 80 L262 92 Z" className="sc-gin-roof" />
            <circle cx="230" cy="110" r="6" className="sc-gin-wheel" />
            <line x1="230" y1="104" x2="230" y2="116" className="sc-gin-spoke" />
            <line x1="224" y1="110" x2="236" y2="110" className="sc-gin-spoke" />
          </g>

          {/* cattle & trade — Colony ≥ 82 */}
          <g className={`sc-piece ${built(82) ? 'built' : 'planned'}`} aria-hidden="true">
            {[[150, 130], [172, 126]].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <ellipse cx="0" cy="0" rx="9" ry="5.5" className="sc-cow" />
                <circle cx="8" cy="-2.5" r="3.2" className="sc-cow" />
                <line x1="-5" y1="4.5" x2="-5" y2="9" className="sc-log" /><line x1="4" y1="4.5" x2="4" y2="9" className="sc-log" />
              </g>
            ))}
          </g>
        </svg>

        <div className="build-chips" role="list" aria-label="Colony growth">
          {STAGES.map((s) => {
            const done = built(s.at);
            return (
              <div key={s.key} role="listitem" className={`build-chip ${done ? 'done' : ''}`}>
                <span aria-hidden="true">{s.icon}</span> {s.name}
                <b className="build-state">{done ? '✓ built' : 'not yet'}</b>
              </div>
            );
          })}
        </div>
        <p className="build-hint">The colony grows as your <b>Colony</b> meter grows.</p>
      </div>

      <div className="chapter-listing">
        <div className="panel-title">The fourteen years</div>
        <ol className="chapter-list">
          {CHAPTERS.map((c, i) => {
            const state = i < cur ? 'past' : i === cur ? 'current' : 'future';
            return (
              <li key={c.n} className={`chapter-item ${state}`} aria-current={state === 'current' ? 'step' : undefined}>
                <span className="chapter-dot" aria-hidden="true">{i < cur ? '✓' : c.n}</span>
                <span className="chapter-name">{c.title}</span>
                <span className="chapter-date">{c.date}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
