export default function Modal({ open, onClose, title, children, width = 540 }) {
  if (!open) return null;
  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.8)',
      backdropFilter:'blur(3px)', zIndex:200, display:'flex',
      alignItems:'center', justifyContent:'center', padding:20 }}
      onClick={onClose}>
      <div style={{ width:'100%', maxWidth:width, background:'#111318',
        border:'1px solid #F5A623', maxHeight:'90vh', overflowY:'auto',
        boxShadow:'0 0 60px rgba(245,166,35,0.15)' }}
        onClick={e => e.stopPropagation()}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
          padding:'14px 20px', borderBottom:'1px solid #1E2330',
          background:'rgba(245,166,35,0.05)' }}>
          <span style={{ fontFamily:'Bebas Neue, sans-serif', fontSize:22,
            letterSpacing:'0.1em', color:'#F5A623' }}>{title}</span>
          <button onClick={onClose} style={{ background:'none', border:'none',
            cursor:'pointer', color:'#606B80', fontSize:22, lineHeight:1 }}>×</button>
        </div>
        <div style={{ padding:24 }}>{children}</div>
      </div>
    </div>
  );
}
