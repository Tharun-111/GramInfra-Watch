import { useEffect, useRef } from 'react';
import { condColor, sevColor } from '../../utils/helpers';

export default function CityMap({ assets = [], issues = [] }) {
  const mapRef = useRef(null);
  const instRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current || instRef.current) return;

    if (!document.getElementById('lf-css')) {
      const link = document.createElement('link');
      link.id = 'lf-css'; link.rel = 'stylesheet';
      link.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
      document.head.appendChild(link);
    }

    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
    script.onload = () => {
      const L = window.L;
      const map = L.map(mapRef.current, { attributionControl: false })
        .setView([40.7128, -74.006], 14);
      instRef.current = map;

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_matter_no_labels/{z}/{x}/{y}{r}.png')
        .addTo(map);

      assets.forEach(a => {
        const c = a.condition === 'Good' ? '#2ECC71' :
                  a.condition === 'Moderate' ? '#F0C040' : '#E8341A';
        const icon = L.divIcon({
          className: '',
          html: `<div style="width:14px;height:14px;background:${c};
            border:2px solid #0B0C0E;transform:rotate(45deg);
            box-shadow:0 0 12px ${c}99;"></div>`,
          iconSize: [14, 14], iconAnchor: [7, 7], popupAnchor: [0, -14]
        });
        L.marker([a.location.coordinates[1], a.location.coordinates[0]], { icon })
          .addTo(map)
          .bindPopup(`
            <div style="background:#111318;border:1px solid #F5A623;color:#D4DCE8;
              padding:12px;font-family:DM Mono,monospace;font-size:11px;min-width:180px">
              <div style="font-family:Bebas Neue,sans-serif;font-size:18px;color:#F5A623">${a.name}</div>
              <div style="color:#606B80;margin:4px 0">${a.type} · ${a.zone}</div>
              <div style="color:${c}">◆ ${a.condition}</div>
              <div style="color:#353D4F;margin-top:6px;font-size:10px">DEPT: ${a.department}</div>
            </div>`);
      });
    };
    document.head.appendChild(script);

    return () => {
      if (instRef.current) { instRef.current.remove(); instRef.current = null; }
    };
  }, []);

  return (
    <div style={{ position:'relative', border:'1px solid #1E2330' }}>
      <div ref={mapRef} style={{ height:460, background:'#0B0C0E' }} />
      <div style={{ position:'absolute', bottom:12, left:12,
        background:'rgba(11,12,14,0.9)', border:'1px solid #1E2330',
        padding:'8px 14px', display:'flex', gap:16 }}>
        {[['Good','#2ECC71'],['Moderate','#F0C040'],['Critical','#E8341A']].map(([l,c]) => (
          <div key={l} style={{ display:'flex', alignItems:'center', gap:5 }}>
            <div style={{ width:8, height:8, background:c, transform:'rotate(45deg)',
              boxShadow:`0 0 4px ${c}` }} />
            <span style={{ fontFamily:'Barlow Condensed, sans-serif', fontSize:10,
              color:'#606B80', textTransform:'uppercase', letterSpacing:'0.1em' }}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
