import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const DEMOS = [
  { role:'Admin',              email:'admin@city.gov',    pw:'admin123'  },
  { role:'Department Officer', email:'officer@city.gov',  pw:'officer123'},
  { role:'Citizen',            email:'citizen@gmail.com', pw:'citizen123'},
];

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'Citizen' });
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const nav = useNavigate();

  const inp = { width:'100%', background:'#0B0C0E', border:'1px solid #1E2330',
    color:'#D4DCE8', fontFamily:'DM Mono, monospace', fontSize:12,
    padding:'10px 12px', outline:'none' };

  const handle = async () => {
    setLoading(true);
    try {
      if (mode === 'login') await login(form.email, form.password);
      else await register(form.name, form.email, form.password, form.role);
      nav('/');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Authentication failed');
    } finally { setLoading(false); }
  };

  const demoLogin = async (d) => {
    setLoading(true);
    try {
      await login(d.email, d.pw);
      nav('/');
    } catch { toast.error('Demo login failed — make sure backend is running'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:'100vh', background:'#0B0C0E', display:'flex',
      alignItems:'center', justifyContent:'center', padding:24,
      fontFamily:'DM Mono, monospace' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500&family=Barlow+Condensed:wght@700;800&display=swap');`}</style>

      <div style={{ width:'100%', maxWidth:420 }}>
        <div style={{ textAlign:'center', marginBottom:36 }}>
          <div style={{ width:52, height:52, background:'#F5A623',
            clipPath:'polygon(50% 0%,100% 38%,82% 100%,18% 100%,0% 38%)',
            margin:'0 auto 16px' }} />
          <h1 style={{ fontFamily:'Bebas Neue, sans-serif', fontSize:36,
            letterSpacing:'0.15em', color:'#D4DCE8' }}>
            INFRA<span style={{ color:'#F5A623' }}>WATCH</span>
          </h1>
          <p style={{ fontSize:11, color:'#606B80', letterSpacing:'0.1em', marginTop:4 }}>
            URBAN INFRASTRUCTURE AI PLATFORM
          </p>
        </div>

        <div style={{ background:'#111318', border:'1px solid #1E2330', padding:28 }}>
          {/* TABS */}
          <div style={{ display:'flex', background:'#0B0C0E', marginBottom:24, border:'1px solid #1E2330' }}>
            {['login','register'].map(m => (
              <button key={m} onClick={() => setMode(m)} style={{
                flex:1, padding:'10px', border:'none', cursor:'pointer',
                background: mode===m ? '#F5A623' : 'transparent',
                color: mode===m ? '#000' : '#606B80',
                fontFamily:'Barlow Condensed, sans-serif', fontWeight:800,
                fontSize:13, letterSpacing:'0.15em', textTransform:'uppercase'
              }}>{m === 'login' ? 'SIGN IN' : 'SIGN UP'}</button>
            ))}
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            {mode === 'register' && (
              <div>
                <label style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:10,
                  fontWeight:700, letterSpacing:'0.15em', color:'#606B80',
                  display:'block', marginBottom:5 }}>FULL NAME</label>
                <input style={inp} placeholder="Jane Smith"
                  value={form.name} onChange={e => setForm({...form, name:e.target.value})} />
              </div>
            )}
            <div>
              <label style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:10,
                fontWeight:700, letterSpacing:'0.15em', color:'#606B80',
                display:'block', marginBottom:5 }}>EMAIL</label>
              <input style={inp} type="email" placeholder="you@city.gov"
                value={form.email} onChange={e => setForm({...form, email:e.target.value})} />
            </div>
            <div>
              <label style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:10,
                fontWeight:700, letterSpacing:'0.15em', color:'#606B80',
                display:'block', marginBottom:5 }}>PASSWORD</label>
              <input style={inp} type="password" placeholder="••••••••"
                value={form.password} onChange={e => setForm({...form, password:e.target.value})} />
            </div>
            {mode === 'register' && (
              <div>
                <label style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:10,
                  fontWeight:700, letterSpacing:'0.15em', color:'#606B80',
                  display:'block', marginBottom:5 }}>ROLE</label>
                <select style={{...inp, cursor:'pointer'}}
                  value={form.role} onChange={e => setForm({...form, role:e.target.value})}>
                  <option>Citizen</option>
                  <option>Department Officer</option>
                  <option>Admin</option>
                </select>
              </div>
            )}
            <button onClick={handle} disabled={loading} style={{
              background:'#F5A623', border:'none', color:'#000', padding:'13px',
              fontFamily:'Barlow Condensed, sans-serif', fontWeight:800, fontSize:15,
              letterSpacing:'0.15em', cursor:'pointer', marginTop:6,
              opacity: loading ? 0.7 : 1 }}>
              {loading ? 'AUTHENTICATING...' : mode==='login' ? 'SIGN IN →' : 'CREATE ACCOUNT →'}
            </button>
          </div>

          {/* DEMO */}
          <div style={{ marginTop:24, paddingTop:24, borderTop:'1px solid #1E2330' }}>
            <p style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:10,
              fontWeight:700, letterSpacing:'0.2em', color:'#353D4F',
              textAlign:'center', marginBottom:12, textTransform:'uppercase' }}>
              DEMO ACCESS
            </p>
            {DEMOS.map(d => (
              <button key={d.role} onClick={() => demoLogin(d)} style={{
                width:'100%', background:'rgba(245,166,35,0.05)',
                border:'1px solid rgba(245,166,35,0.2)', color:'#F5A623',
                padding:'9px 12px', fontFamily:'Barlow Condensed, sans-serif',
                fontWeight:700, fontSize:12, letterSpacing:'0.1em', cursor:'pointer',
                textAlign:'left', display:'flex', justifyContent:'space-between',
                alignItems:'center', marginBottom:6 }}>
                <span>{d.role.toUpperCase()}</span>
                <span style={{ color:'#606B80', fontSize:10 }}>{d.email}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
