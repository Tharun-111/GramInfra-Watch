import { useNavigate } from 'react-router-dom';

const FEATURES = [
  { n:'01', title:'AI DAMAGE DETECTION',    body:'YOLOv8 + OpenCV analyzes images to detect potholes, cracks, and structural damage in real-time with 94% accuracy.',  tag:'ML' },
  { n:'02', title:'INTERACTIVE CITY MAP',   body:'Leaflet.js map with color-coded asset health. Every asset clickable with full maintenance history.',                   tag:'LIVE' },
  { n:'03', title:'PREDICTIVE MAINTENANCE', body:'RandomForest ML model predicts infrastructure failure before it happens based on age, condition, and issue history.',  tag:'AI' },
  { n:'04', title:'SMART ALERT ROUTING',    body:'Critical events auto-route to responsible departments in under 6 minutes via real-time WebSocket alerts.',             tag:'AUTO' },
  { n:'05', title:'HEALTH SCORING',         body:'City-wide, zone-level, and type-level infrastructure health index recalculated in real-time as conditions change.',    tag:'LIVE' },
  { n:'06', title:'REPORT EXPORTS',         body:'One-click PDF and Excel exports: monthly maintenance, issue stats, predictive schedules, and full health audits.',     tag:'READY' },
];

export default function LandingPage() {
  const nav = useNavigate();
  return (
    <div style={{ background:'#0B0C0E', minHeight:'100vh', color:'#D4DCE8',
      fontFamily:'DM Mono, monospace' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@300;400;500&family=Barlow+Condensed:wght@400;600;700;800&display=swap');
        @keyframes marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
        .grid-bg {
          background-image: linear-gradient(#1E2330 1px, transparent 1px), linear-gradient(90deg, #1E2330 1px, transparent 1px);
          background-size: 40px 40px;
        }
        .btn-amber { background:#F5A623; color:#000; border:none; padding:14px 32px;
          font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:16px;
          letter-spacing:0.15em; text-transform:uppercase; cursor:pointer; transition:all 0.15s; }
        .btn-amber:hover { background:#FFBD4A; }
        .btn-ghost { background:transparent; color:#F5A623; border:1px solid #F5A623;
          padding:14px 32px; font-family:'Barlow Condensed',sans-serif; font-weight:800;
          font-size:16px; letter-spacing:0.15em; text-transform:uppercase; cursor:pointer; }
        .btn-ghost:hover { background:rgba(245,166,35,0.08); }
      `}</style>

      {/* TICKER */}
      <div style={{ background:'#F5A623', height:28, overflow:'hidden',
        display:'flex', alignItems:'center' }}>
        <div style={{ display:'flex', animation:'marquee 30s linear infinite', whiteSpace:'nowrap' }}>
          {['INFRAWATCH AI  ·  URBAN INFRASTRUCTURE MONITORING  ·  AI DAMAGE DETECTION  ·  PREDICTIVE MAINTENANCE  ·  SMART CITY  ·  REAL-TIME ALERTS  ·  '].flatMap(t => [t,t]).map((t,i) => (
            <span key={i} style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:11,
              fontWeight:800, letterSpacing:'0.2em', color:'#000' }}>{t}</span>
          ))}
        </div>
      </div>

      {/* NAV */}
      <nav style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'0 48px', height:60, borderBottom:'1px solid #1E2330' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:28, height:28, background:'#F5A623',
            clipPath:'polygon(50% 0%,100% 38%,82% 100%,18% 100%,0% 38%)' }} />
          <span style={{ fontFamily:'Bebas Neue, sans-serif', fontSize:24,
            letterSpacing:'0.15em' }}>INFRAWATCH<span style={{ color:'#F5A623' }}>·AI</span></span>
        </div>
        <button className="btn-amber" onClick={() => nav('/auth')}>LAUNCH PLATFORM →</button>
      </nav>

      {/* HERO */}
      <section className="grid-bg" style={{ padding:'90px 48px 70px',
        borderBottom:'1px solid #1E2330', position:'relative',
        background:'radial-gradient(ellipse 70% 60% at 30% 50%, rgba(245,166,35,0.05) 0%, transparent 70%)' }}>
        <div style={{ maxWidth:1100, margin:'0 auto', display:'grid',
          gridTemplateColumns:'1fr 1fr', gap:60, alignItems:'center' }}>
          <div style={{ animation:'fadeUp 0.6s ease both' }}>
            <div style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:11, fontWeight:700,
              letterSpacing:'0.3em', color:'#F5A623', marginBottom:20 }}>
              SMART CITY HACKATHON / INFRASTRUCTURE DIVISION
            </div>
            <h1 style={{ fontFamily:'Bebas Neue, sans-serif',
              fontSize:'clamp(64px,7vw,108px)', lineHeight:0.88,
              letterSpacing:'0.03em', marginBottom:28 }}>
              MONITOR<br/>
              <span style={{ WebkitTextStroke:'2px #F5A623', WebkitTextFillColor:'transparent',
                color:'#F5A623' }}>PREDICT</span><br/>
              PROTECT
            </h1>
            <p style={{ fontSize:13, lineHeight:1.8, color:'#606B80',
              maxWidth:420, marginBottom:36 }}>
              AI-powered urban infrastructure intelligence. Detect damage, predict failures,
              and respond to critical issues before they become disasters.
            </p>
            <div style={{ display:'flex', gap:12 }}>
              <button className="btn-amber" onClick={() => nav('/auth')}>GET STARTED</button>
              <button className="btn-ghost">VIEW DEMO</button>
            </div>
          </div>

          {/* STATS GRID */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:1,
            border:'1px solid #1E2330' }}>
            {[['2,400+','ASSETS MONITORED'],['94.2%','AI ACCURACY'],['6 MIN','AVG RESPONSE'],['47','CITIES DEPLOYED']].map(([v,l]) => (
              <div key={l} style={{ padding:'28px 24px', background:'#111318',
                borderBottom:'1px solid #1E2330', borderRight:'1px solid #1E2330' }}>
                <div style={{ fontFamily:'Bebas Neue, sans-serif', fontSize:42,
                  color:'#F5A623', lineHeight:1 }}>{v}</div>
                <div style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:10,
                  fontWeight:700, letterSpacing:'0.15em', color:'#606B80',
                  marginTop:4, textTransform:'uppercase' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ padding:'80px 48px', maxWidth:1200, margin:'0 auto' }}>
        <div style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:11, fontWeight:700,
          letterSpacing:'0.3em', color:'#F5A623', marginBottom:8 }}>CAPABILITIES</div>
        <h2 style={{ fontFamily:'Bebas Neue, sans-serif', fontSize:56,
          letterSpacing:'0.05em', marginBottom:48 }}>PLATFORM FEATURES</h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))', gap:1,
          border:'1px solid #1E2330' }}>
          {FEATURES.map(f => (
            <div key={f.n} style={{ padding:28, background:'#111318',
              borderBottom:'1px solid #1E2330', borderRight:'1px solid #1E2330' }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:16 }}>
                <span style={{ fontFamily:'Bebas Neue, sans-serif', fontSize:32,
                  color:'#1E2330', letterSpacing:'0.05em' }}>{f.n}</span>
                <span style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:10,
                  fontWeight:700, letterSpacing:'0.15em', color:'#F5A623',
                  border:'1px solid rgba(245,166,35,0.4)', padding:'2px 8px',
                  background:'rgba(245,166,35,0.08)' }}>{f.tag}</span>
              </div>
              <h3 style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:18,
                fontWeight:800, letterSpacing:'0.1em', marginBottom:10,
                textTransform:'uppercase' }}>{f.title}</h3>
              <p style={{ fontSize:12, color:'#606B80', lineHeight:1.7 }}>{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background:'#F5A623', padding:'70px 48px', textAlign:'center' }}>
        <h2 style={{ fontFamily:'Bebas Neue, sans-serif', fontSize:64,
          letterSpacing:'0.05em', color:'#000', marginBottom:16 }}>
          BUILD A SMARTER CITY
        </h2>
        <p style={{ fontFamily:'DM Mono, monospace', fontSize:13, color:'rgba(0,0,0,0.6)',
          marginBottom:36 }}>Join 47+ cities using InfraWatch AI to protect their infrastructure.</p>
        <button onClick={() => nav('/auth')} style={{
          background:'#000', color:'#F5A623', border:'none', padding:'16px 44px',
          fontFamily:'Barlow Condensed, sans-serif', fontWeight:800, fontSize:18,
          letterSpacing:'0.15em', cursor:'pointer' }}>
          LAUNCH PLATFORM →
        </button>
      </section>

      <footer style={{ padding:'28px 48px', borderTop:'1px solid #1E2330',
        display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <span style={{ fontFamily:'Bebas Neue, sans-serif', fontSize:16,
          letterSpacing:'0.15em', color:'#353D4F' }}>INFRAWATCH·AI</span>
        <span style={{ fontSize:11, color:'#353D4F' }}>© 2024 Smart City Hackathon</span>
      </footer>
    </div>
  );
}
