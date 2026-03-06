export default function HealthRing({ score, label, size = 80 }) {
  const r = 32, circ = 2 * Math.PI * r;
  const color = score >= 80 ? '#2ECC71' : score >= 60 ? '#F0C040' : '#E8341A';
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:6 }}>
      <svg width={size} height={size} viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={r} fill="none" stroke="#1E2330" strokeWidth="7" />
        <circle cx="40" cy="40" r={r} fill="none" stroke={color} strokeWidth="7"
          strokeDasharray={`${circ*(score/100)} ${circ*(1-score/100)}`}
          strokeLinecap="square" transform="rotate(-90 40 40)"
          style={{ filter:`drop-shadow(0 0 5px ${color})`, transition:'stroke-dasharray 1s ease' }} />
        <text x="40" y="45" textAnchor="middle" fill={color}
          style={{ fontFamily:'Bebas Neue, sans-serif', fontSize:15 }}>{score}%</text>
      </svg>
      {label && <span style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:10,
        fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase',
        color:'#606B80', textAlign:'center', maxWidth:70 }}>{label}</span>}
    </div>
  );
}
