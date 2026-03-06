export default function StatCard({ label, value, sub, accent = '#F5A623' }) {
  return (
    <div style={{ background:'#111318', border:'1px solid #1E2330',
      padding:'18px 20px', position:'relative', overflow:'hidden' }}>
      <div style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:10, fontWeight:700,
        letterSpacing:'0.2em', textTransform:'uppercase', color:'#606B80', marginBottom:8 }}>
        {label}
      </div>
      <div style={{ fontFamily:'Bebas Neue, sans-serif', fontSize:44, lineHeight:1,
        color: accent, letterSpacing:'0.02em' }}>{value}</div>
      {sub && <div style={{ fontFamily:'DM Mono, monospace', fontSize:11,
        color:'#606B80', marginTop:6 }}>{sub}</div>}
      <div style={{ position:'absolute', bottom:0, left:0, height:2, width:'100%',
        background:`linear-gradient(90deg, ${accent}, transparent)` }} />
    </div>
  );
}
