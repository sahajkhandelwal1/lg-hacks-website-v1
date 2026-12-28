const medals = ["#ffd372", "#d4e3f2", "#efad85"];

export function Ribbon({ rank }: { rank: number }) {
  return (
    <svg className="place-ribbon" aria-hidden="true" viewBox="0 0 120 144" fill={medals[rank - 1]} stroke="#142944" strokeWidth="1.7">
      <path d="M38 75 17 133l22-9 11 16 13-58M82 75l21 58-22-9-11 16-13-58" />
      <path d="m40 90-13 35m23-29-8 23m38-29 13 35M70 96l8 23" strokeWidth="1" />
      <g transform="translate(60 54)">
        {Array.from({ length: 16 }, (_, i) => (
          <circle key={i} cy="-40" r="11" transform={`rotate(${i * 22.5})`} />
        ))}
        <circle r="43" stroke="none" />
        <circle r="40" />
        <circle r="36" strokeDasharray="1 3" />
        <text y="18" fontSize="56" fontWeight="bold" fontFamily="Georgia,serif" textAnchor="middle" stroke="none" fill="#142944">{rank}</text>
        <path d="m-26-5 2 5 4 2-4 2-2 5-2-5-4-2 4-2Zm52 0 2 5 4 2-4 2-2 5-2-5-4-2 4-2Z" fill="#142944" stroke="none"/>
      </g>
    </svg>
  );
}

const layers = [[26, 62, 98], [8, 44, 80, 116], [26, 62, 98], [62]];

export function Network() {
  return (
    <svg className="track-network" aria-hidden="true" viewBox="0 0 236 124" stroke="currentColor">
      {layers.map((layer, i) => layer.map(y => (
        <g key={`${i}-${y}`}>
          {layers[i + 1]?.map(next => (
            <line key={next} x1={10 + i * 72} y1={y} x2={82 + i * 72} y2={next} pathLength="1" opacity=".55" />
          ))}
        </g>
      )))}
      {layers.map((layer, i) => layer.map(y => (
        <circle key={`${i}-${y}`} cx={10 + i * 72} cy={y} r="6" fill={i === 3 ? "#ffd372" : "white"} strokeWidth="2"/>
      )))}
    </svg>
  );
}

export function Earbuds() {
  return (
    <svg className="ticket-earbuds" aria-hidden="true" viewBox="0 0 180 154" fill="white" stroke="currentColor" strokeWidth="2.5">
      {[false, true].map(right => (
        <g key={String(right)} transform={right ? "translate(180 20) scale(-1 1) rotate(-20 52 65)" : "rotate(-24 52 65)"}>
          <path d="M29 48C16 27 35 8 57 10c19 1 28 10 28 26 0 18-15 26-35 20v60c0 12-21 12-21 0Z" />
          <path d="M33 53v61q5 9 13 4V58Z" fill="#d0e2f4" stroke="none" />
          <path d="M29 113q10 6 21 0M50 56q-8-3-10-11" fill="none"/>
          <ellipse cx="75" cy="34" rx="6" ry="13" fill="currentColor"/>
          <rect x="37" y="24" width="17" height="5" rx="2.5" fill="currentColor" transform="rotate(-25 37 24)" />
        </g>
      ))}
      <path d="m8 23 6 4m3-18 4 8m139 17 6-7m-2 16 10-2M85 95l4 10 9 3-9 3-4 10-3-10-10-3 10-3Z" fill="#ffd372" strokeLinecap="round"/>
    </svg>
  );
}
