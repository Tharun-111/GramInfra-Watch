export default function DonutChart({ segments, size = 120 }) {
  const total = segments.reduce((s, seg) => s + seg.value, 0) || 1;
  const r = 45, circ = 2 * Math.PI * r;
  let cum = 0;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      <circle cx="60" cy="60" r={r} fill="none" stroke="#1E2330" strokeWidth="14" />
      {segments.map((seg, i) => {
        const pct = seg.value / total;
        const rotate = cum * 360 - 90;
        cum += pct;
        return (
          <circle key={i} cx="60" cy="60" r={r} fill="none"
            stroke={seg.color} strokeWidth="14"
            strokeDasharray={`${circ * pct} ${circ * (1 - pct)}`}
            transform={`rotate(${rotate} 60 60)`} strokeLinecap="square"
            style={{ filter:`drop-shadow(0 0 4px ${seg.color}88)` }} />
        );
      })}
      <text x="60" y="65" textAnchor="middle" fill="#D4DCE8"
        style={{ fontFamily:'Bebas Neue, sans-serif', fontSize:18 }}>{total}</text>
    </svg>
  );
}
