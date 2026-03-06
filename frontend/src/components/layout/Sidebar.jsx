import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const NAV = [
  { to:'/',            label:'DASHBOARD',    icon:'⬛' },
  { to:'/map',         label:'CITY MAP',     icon:'◈'  },
  { to:'/assets',      label:'ASSETS',       icon:'◧'  },
  { to:'/issues',      label:'ISSUES',       icon:'⚠'  },
  { to:'/ai',          label:'AI DETECTION', icon:'◉'  },
  { to:'/alerts',      label:'ALERTS',       icon:'◈'  },
  { to:'/maintenance', label:'PREDICTIVE',   icon:'◬'  },
  { to:'/health',      label:'HEALTH SCORE', icon:'◎'  },
  { to:'/reports',     label:'REPORTS',      icon:'▤'  },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  return (
    <nav style={{
      width:220, background:'#0B0C0E', borderRight:'1px solid #1E2330',
      display:'flex', flexDirection:'column', flexShrink:0
    }}>
      {/* Logo */}
      <div style={{ padding:'20px 16px', borderBottom:'1px solid #1E2330' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:28, height:28, background:'#F5A623',
            clipPath:'polygon(50% 0%,100% 38%,82% 100%,18% 100%,0% 38%)' }} />
          <span style={{ fontFamily:'Bebas Neue, sans-serif', fontSize:20,
            letterSpacing:'0.15em', color:'#D4DCE8' }}>
            INFRA<span style={{ color:'#F5A623' }}>WATCH</span>
          </span>
        </div>
      </div>

      {/* Nav links */}
      <div style={{ flex:1, padding:'8px 0', overflowY:'auto' }}>
        {NAV.map(n => (
          <NavLink key={n.to} to={n.to} end={n.to==='/'} style={({ isActive }) => ({
            display:'flex', alignItems:'center', gap:10,
            padding:'10px 16px', textDecoration:'none',
            color: isActive ? '#F5A623' : '#606B80',
            background: isActive ? 'rgba(245,166,35,0.08)' : 'transparent',
            borderLeft: isActive ? '2px solid #F5A623' : '2px solid transparent',
            fontFamily:'Barlow Condensed, sans-serif',
            fontWeight:700, fontSize:12, letterSpacing:'0.15em',
            transition:'all 0.15s'
          })}>
            <span style={{ fontSize:14 }}>{n.icon}</span>
            {n.label}
          </NavLink>
        ))}
      </div>

      {/* User */}
      <div style={{ padding:'14px 16px', borderTop:'1px solid #1E2330' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
          <div style={{ width:32, height:32, background:'#F5A623',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontFamily:'Bebas Neue, sans-serif', fontSize:16, color:'#000' }}>
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <div style={{ fontFamily:'Barlow Condensed, sans-serif', fontWeight:700,
              fontSize:12, color:'#D4DCE8' }}>{user?.name}</div>
            <div style={{ fontFamily:'DM Mono, monospace', fontSize:10,
              color:'#606B80' }}>{user?.role}</div>
          </div>
        </div>
        <button onClick={logout} style={{
          width:'100%', background:'transparent', border:'1px solid #1E2330',
          color:'#606B80', padding:'7px', fontFamily:'Barlow Condensed, sans-serif',
          fontWeight:700, fontSize:11, letterSpacing:'0.15em', cursor:'pointer',
          textTransform:'uppercase'
        }}>LOGOUT</button>
      </div>
    </nav>
  );
}
