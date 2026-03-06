export default function Badge({ label, color }) {
  return (
    <span style={{ fontFamily:'Barlow Condensed, sans-serif', fontWeight:700, fontSize:11,
      letterSpacing:'0.1em', padding:'2px 8px',
      background:`${color}18`, color, border:`1px solid ${color}50`,
      textTransform:'uppercase', display:'inline-block' }}>
      {label}
    </span>
  );
}
