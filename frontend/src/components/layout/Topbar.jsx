import { useAuth } from '../../context/AuthContext';

export default function Topbar() {
  const { user } = useAuth();
  const now = new Date().toLocaleString('en-GB', {
    day:'2-digit', month:'short', year:'numeric',
    hour:'2-digit', minute:'2-digit'
  });
  return (
    <div style={{
      height:52, background:'#0B0C0E', borderBottom:'1px solid #1E2330',
      display:'flex', alignItems:'center', justifyContent:'space-between',
      padding:'0 28px', flexShrink:0
    }}>
      <span style={{ fontFamily:'DM Mono, monospace', fontSize:11, color:'#353D4F' }}>
        SMART CITY INFRASTRUCTURE PLATFORM v1.0
      </span>
      <div style={{ display:'flex', alignItems:'center', gap:20 }}>
        <div style={{ display:'flex', alignItems:'center', gap:6 }}>
          <div style={{ width:7, height:7, borderRadius:'50%', background:'#2ECC71',
            animation:'pulse-dot 2s infinite' }} />
          <span style={{ fontFamily:'DM Mono, monospace', fontSize:10,
            color:'#606B80' }}>ALL SYSTEMS ONLINE</span>
        </div>
        <span style={{ fontFamily:'DM Mono, monospace', fontSize:10, color:'#353D4F' }}>
          {now}
        </span>
      </div>
    </div>
  );
}
