export default function BarChart({ data, height = 90 }) {
  const max = Math.max(...data.map(d => d.v), 1);
  return (
    <div style={{ display:'flex', gap:8, alignItems:'flex-end', height }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex:1, display:'flex', flexDirection:'column',
          alignItems:'center', gap:4 }}>
          <span style={{ fontFamily:'DM Mono, monospace', fontSize:10,
            color:d.color||'#F5A623' }}>{d.v}</span>
          <div style={{ width:'100%',
            height:`${Math.max((d.v/max)*65, 2)}px`,
            background:`${d.color||'#F5A623'}20`,
            borderTop:`2px solid ${d.color||'#F5A623'}`,
            transition:'height 0.8s cubic-bezier(0.34,1.56,0.64,1)' }} />
          <span style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:9,
            color:'#606B80', letterSpacing:'0.05em', textTransform:'uppercase',
            textAlign:'center' }}>{d.l}</span>
        </div>
      ))}
    </div>
  );
}
