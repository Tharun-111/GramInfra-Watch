
import { useState, useEffect, useRef, useCallback } from "react";

// ─── ICONS (inline SVG components) ────────────────────────────────────────────
const Icon = ({ path, size = 20, color = "currentColor", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d={path} />
  </svg>
);

const Icons = {
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  map: "M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z M8 2v16 M16 6v16",
  alert: "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z M12 9v4 M12 17h.01",
  chart: "M18 20V10 M12 20V4 M6 20v-6",
  users: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75",
  settings: "M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
  plus: "M12 5v14 M5 12h14",
  edit: "M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7 M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z",
  trash: "M3 6h18 M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z",
  camera: "M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z M12 17a4 4 0 100-8 4 4 0 000 8z",
  bell: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 01-3.46 0",
  download: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4 M7 10l5 5 5-5 M12 15V3",
  home: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
  cpu: "M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18",
  zap: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  check: "M20 6L9 17l-5-5",
  x: "M18 6L6 18 M6 6l12 12",
  menu: "M3 12h18 M3 6h18 M3 18h18",
  globe: "M12 2a10 10 0 100 20 10 10 0 000-20z M2 12h20 M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z",
  activity: "M22 12h-4l-3 9L9 3l-3 9H2",
  layers: "M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5",
  log_out: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4 M16 17l5-5-5-5 M21 12H9",
  file: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8",
  brain: "M9.5 2A2.5 2.5 0 017 4.5v0A2.5 2.5 0 014.5 7H4a2 2 0 00-2 2v0a2 2 0 002 2h.5A2.5 2.5 0 017 13.5v0A2.5 2.5 0 019.5 16H10v2a2 2 0 002 2v0a2 2 0 002-2v-2h.5A2.5 2.5 0 0117 13.5v0A2.5 2.5 0 0119.5 11H20a2 2 0 002-2v0a2 2 0 00-2-2h-.5A2.5 2.5 0 0117 4.5v0A2.5 2.5 0 0114.5 2H14",
  wrench: "M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z",
};

// ─── MOCK DATA ─────────────────────────────────────────────────────────────────
const MOCK_ASSETS = [
  { id: 1, name: "Main Street Bridge", type: "Bridge", lat: 40.7128, lng: -74.006, condition: "Critical", lastMaintenance: "2023-06-12", department: "Infrastructure Dept", zone: "Zone 1", age: 45 },
  { id: 2, name: "Oak Ave Streetlight Cluster", type: "Streetlight", lat: 40.7148, lng: -74.003, condition: "Good", lastMaintenance: "2024-01-20", department: "Electrical Dept", zone: "Zone 2", age: 8 },
  { id: 3, name: "Riverside Water Main", type: "Water Pipeline", lat: 40.711, lng: -74.009, condition: "Moderate", lastMaintenance: "2023-11-05", department: "Water Dept", zone: "Zone 3", age: 22 },
  { id: 4, name: "Central Park Road", type: "Road", lat: 40.7138, lng: -74.001, condition: "Critical", lastMaintenance: "2023-03-18", department: "Roads Dept", zone: "Zone 1", age: 15 },
  { id: 5, name: "Downtown Hospital", type: "Hospital", lat: 40.7158, lng: -74.007, condition: "Good", lastMaintenance: "2024-02-10", department: "Health Dept", zone: "Zone 2", age: 30 },
  { id: 6, name: "Elm Street School", type: "School", lat: 40.7118, lng: -74.004, condition: "Moderate", lastMaintenance: "2023-09-01", department: "Education Dept", zone: "Zone 3", age: 25 },
  { id: 7, name: "Zone 4 Water Tower", type: "Water Pipeline", lat: 40.7168, lng: -74.002, condition: "Good", lastMaintenance: "2024-03-15", department: "Water Dept", zone: "Zone 4", age: 12 },
  { id: 8, name: "Public Restroom - Park", type: "Public Toilet", lat: 40.7098, lng: -74.008, condition: "Moderate", lastMaintenance: "2023-12-20", department: "Sanitation Dept", zone: "Zone 1", age: 10 },
];

const MOCK_ISSUES = [
  { id: 1, type: "Pothole", description: "Large pothole on Main St causing accidents", location: "40.7125, -74.0045", status: "Open", severity: "High", department: "Roads Dept", date: "2024-03-01", assetId: 4, reporter: "John Citizen" },
  { id: 2, type: "Streetlight Failure", description: "3 streetlights out on Oak Ave", location: "40.7148, -74.003", status: "In Progress", severity: "Medium", department: "Electrical Dept", date: "2024-03-05", assetId: 2, reporter: "Mary Smith" },
  { id: 3, type: "Water Leak", description: "Visible water leak near Riverside pipeline", location: "40.711, -74.009", status: "Open", severity: "Critical", department: "Water Dept", date: "2024-03-08", assetId: 3, reporter: "Bob Johnson" },
  { id: 4, type: "Road Crack", description: "Multiple cracks on Central Park Road", location: "40.7138, -74.001", status: "Resolved", severity: "Medium", department: "Roads Dept", date: "2024-02-20", assetId: 4, reporter: "Alice Brown" },
  { id: 5, type: "Garbage Overflow", description: "Bin overflowing at park entrance", location: "40.7098, -74.008", status: "Open", severity: "Low", department: "Sanitation Dept", date: "2024-03-10", assetId: 8, reporter: "Tom Wilson" },
];

const MOCK_ALERTS = [
  { id: 1, message: "🚨 Water leak detected in Zone 3 – Assigned to Water Department", time: "2 min ago", type: "critical", read: false },
  { id: 2, message: "⚠️ Main Street Bridge condition deteriorating – Inspection required", time: "15 min ago", type: "warning", read: false },
  { id: 3, message: "🔴 Central Park Road pothole reported – Roads Dept notified", time: "1 hr ago", type: "critical", read: true },
  { id: 4, message: "✅ Oak Ave streetlight cluster maintenance completed", time: "3 hr ago", type: "success", read: true },
];

const DEPARTMENTS = ["Roads Dept", "Water Dept", "Electrical Dept", "Infrastructure Dept", "Sanitation Dept", "Health Dept", "Education Dept"];
const ASSET_TYPES = ["Road", "Bridge", "Streetlight", "Water Pipeline", "Hospital", "School", "Public Toilet"];
const CONDITIONS = ["Good", "Moderate", "Critical"];

// ─── UTILITY FUNCTIONS ─────────────────────────────────────────────────────────
const getConditionColor = (condition) => ({
  Good: { bg: "#10b981", light: "rgba(16,185,129,0.15)", text: "#10b981" },
  Moderate: { bg: "#f59e0b", light: "rgba(245,158,11,0.15)", text: "#f59e0b" },
  Critical: { bg: "#ef4444", light: "rgba(239,68,68,0.15)", text: "#ef4444" },
}[condition] || { bg: "#6b7280", light: "rgba(107,114,128,0.15)", text: "#6b7280" });

const getSeverityColor = (severity) => ({
  Critical: "#ef4444", High: "#f97316", Medium: "#f59e0b", Low: "#10b981"
}[severity] || "#6b7280");

const getStatusColor = (status) => ({
  Open: "#ef4444", "In Progress": "#f59e0b", Resolved: "#10b981"
}[status] || "#6b7280");

function calcHealthScore(assets) {
  if (!assets.length) return 0;
  const scores = { Good: 100, Moderate: 60, Critical: 20 };
  return Math.round(assets.reduce((sum, a) => sum + (scores[a.condition] || 0), 0) / assets.length);
}

function calcTypeScore(assets, type) {
  const filtered = assets.filter(a => a.type === type);
  if (!filtered.length) return null;
  return calcHealthScore(filtered);
}

// ─── MINI BAR CHART (no external lib needed) ──────────────────────────────────
function BarChart({ data, colors }) {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 120 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600 }}>{d.value}</span>
          <div style={{
            width: "100%", height: `${(d.value / max) * 90}px`,
            background: colors?.[i] || "#6366f1", borderRadius: "4px 4px 0 0",
            minHeight: 4, transition: "height 0.6s ease"
          }} />
          <span style={{ fontSize: 10, color: "#64748b", textAlign: "center", lineHeight: 1.2 }}>{d.label}</span>
        </div>
      ))}
    </div>
  );
}

function DonutChart({ segments, size = 120 }) {
  const total = segments.reduce((s, seg) => s + seg.value, 0);
  let cumulative = 0;
  const r = 45, cx = 60, cy = 60, circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1e293b" strokeWidth="18" />
      {segments.map((seg, i) => {
        const pct = seg.value / total;
        const offset = circ * (1 - pct);
        const rotate = cumulative * 360 - 90;
        cumulative += pct;
        return (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none"
            stroke={seg.color} strokeWidth="18"
            strokeDasharray={`${circ * pct} ${circ * (1 - pct)}`}
            strokeDashoffset={0}
            transform={`rotate(${rotate} ${cx} ${cy})`}
            style={{ transition: "stroke-dasharray 0.6s ease" }}
          />
        );
      })}
      <text x={cx} y={cy - 4} textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">{total}</text>
      <text x={cx} y={cy + 14} textAnchor="middle" fill="#64748b" fontSize="9">ASSETS</text>
    </svg>
  );
}

function HealthRing({ score, label, size = 80 }) {
  const r = 34, circ = 2 * Math.PI * r;
  const pct = score / 100;
  const color = score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444";
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <svg width={size} height={size} viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={r} fill="none" stroke="#1e293b" strokeWidth="8" />
        <circle cx="40" cy="40" r={r} fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={`${circ * pct} ${circ * (1 - pct)}`}
          strokeLinecap="round"
          transform="rotate(-90 40 40)"
          style={{ transition: "stroke-dasharray 0.8s ease" }}
        />
        <text x="40" y="44" textAnchor="middle" fill={color} fontSize="14" fontWeight="800">{score}%</text>
      </svg>
      <span style={{ fontSize: 11, color: "#64748b", textAlign: "center", maxWidth: 70 }}>{label}</span>
    </div>
  );
}

// ─── LEAFLET MAP COMPONENT ──────────────────────────────────────────────────────
function LeafletMap({ assets, issues, onAssetClick }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Load Leaflet CSS
    if (!document.getElementById("leaflet-css")) {
      const link = document.createElement("link");
      link.id = "leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
      document.head.appendChild(link);
    }

    // Load Leaflet JS
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
    script.onload = () => {
      const L = window.L;
      const map = L.map(mapRef.current, { zoomControl: true, attributionControl: false }).setView([40.7128, -74.006], 14);
      mapInstanceRef.current = map;

      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        maxZoom: 19,
      }).addTo(map);

      // Add asset markers
      assets.forEach(asset => {
        const colors = { Good: "#10b981", Moderate: "#f59e0b", Critical: "#ef4444" };
        const color = colors[asset.condition] || "#6b7280";
        const icon = L.divIcon({
          className: "",
          html: `<div style="width:28px;height:28px;border-radius:50%;background:${color};border:3px solid #0f172a;box-shadow:0 0 12px ${color}88;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:12px;">
            ${asset.type === "Bridge" ? "🌉" : asset.type === "Streetlight" ? "💡" : asset.type === "Water Pipeline" ? "💧" : asset.type === "Road" ? "🛣️" : asset.type === "Hospital" ? "🏥" : asset.type === "School" ? "🏫" : "🚻"}
          </div>`,
          iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -20]
        });

        const marker = L.marker([asset.lat, asset.lng], { icon })
          .addTo(map)
          .bindPopup(`
            <div style="background:#1e293b;color:#f1f5f9;padding:12px;border-radius:8px;min-width:200px;font-family:sans-serif;">
              <div style="font-weight:700;font-size:14px;margin-bottom:6px;">${asset.name}</div>
              <div style="color:#94a3b8;font-size:12px;margin-bottom:4px;">📍 ${asset.zone}</div>
              <div style="color:#94a3b8;font-size:12px;margin-bottom:4px;">🏗️ ${asset.type}</div>
              <div style="display:inline-block;padding:2px 8px;border-radius:12px;background:${color}33;color:${color};font-size:11px;font-weight:600;">${asset.condition}</div>
              <div style="color:#64748b;font-size:11px;margin-top:6px;">Last maintenance: ${asset.lastMaintenance}</div>
            </div>
          `, { className: "dark-popup" });
        markersRef.current.push(marker);
      });

      // Add issue markers
      issues.forEach(issue => {
        if (!issue.location) return;
        const [lat, lng] = issue.location.split(",").map(Number);
        if (isNaN(lat) || isNaN(lng)) return;
        const sColor = getSeverityColor(issue.severity);
        const icon = L.divIcon({
          className: "",
          html: `<div style="width:20px;height:20px;border-radius:3px;background:${sColor};border:2px solid #0f172a;box-shadow:0 0 8px ${sColor}88;display:flex;align-items:center;justify-content:center;font-size:10px;">⚠</div>`,
          iconSize: [20, 20], iconAnchor: [10, 10]
        });
        L.marker([lat, lng], { icon }).addTo(map)
          .bindPopup(`<div style="background:#1e293b;color:#f1f5f9;padding:10px;border-radius:8px;font-family:sans-serif;font-size:12px;">
            <b>${issue.type}</b><br/>${issue.description}<br/>
            <span style="color:${sColor}">${issue.severity} severity</span>
          </div>`);
      });
    };
    document.head.appendChild(script);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div style={{ position: "relative", borderRadius: 12, overflow: "hidden", border: "1px solid #1e293b" }}>
      <div ref={mapRef} style={{ height: 480, width: "100%", background: "#0f172a" }} />
      <div style={{
        position: "absolute", bottom: 16, left: 16, background: "rgba(15,23,42,0.95)",
        backdropFilter: "blur(8px)", borderRadius: 8, padding: "10px 14px",
        border: "1px solid #1e293b", display: "flex", gap: 16
      }}>
        {[["Good", "#10b981"], ["Moderate", "#f59e0b"], ["Critical", "#ef4444"]].map(([label, color]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: color, boxShadow: `0 0 6px ${color}` }} />
            <span style={{ fontSize: 11, color: "#94a3b8" }}>{label}</span>
          </div>
        ))}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 10, height: 10, borderRadius: 2, background: "#f97316", boxShadow: "0 0 6px #f97316" }} />
          <span style={{ fontSize: 11, color: "#94a3b8" }}>Issue Report</span>
        </div>
      </div>
    </div>
  );
}

// ─── STAT CARD ─────────────────────────────────────────────────────────────────
function StatCard({ label, value, sub, icon, color = "#6366f1", trend }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
      border: "1px solid #1e293b", borderRadius: 14, padding: "20px 24px",
      display: "flex", alignItems: "flex-start", gap: 16,
      position: "relative", overflow: "hidden"
    }}>
      <div style={{
        position: "absolute", top: 0, right: 0, width: 100, height: 100,
        background: `radial-gradient(circle at 80% 20%, ${color}18 0%, transparent 70%)`
      }} />
      <div style={{
        width: 48, height: 48, borderRadius: 12,
        background: `${color}20`, border: `1px solid ${color}40`,
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
      }}>
        <Icon path={icon} size={22} color={color} />
      </div>
      <div>
        <div style={{ fontSize: 28, fontWeight: 800, color: "#f1f5f9", lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 4 }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: color, marginTop: 4 }}>{sub}</div>}
        {trend && <div style={{ fontSize: 11, color: trend > 0 ? "#10b981" : "#ef4444", marginTop: 2 }}>
          {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}% vs last month
        </div>}
      </div>
    </div>
  );
}

// ─── BADGE ─────────────────────────────────────────────────────────────────────
function Badge({ label, color }) {
  return (
    <span style={{
      display: "inline-block", padding: "2px 10px", borderRadius: 20,
      background: `${color}22`, color, fontSize: 11, fontWeight: 600, border: `1px solid ${color}44`
    }}>{label}</span>
  );
}

// ─── MODAL ─────────────────────────────────────────────────────────────────────
function Modal({ open, onClose, title, children, width = 560 }) {
  if (!open) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)",
      zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24
    }} onClick={onClose}>
      <div style={{
        background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16,
        width: "100%", maxWidth: width, maxHeight: "90vh", overflowY: "auto",
        boxShadow: "0 24px 64px rgba(0,0,0,0.6)"
      }} onClick={e => e.stopPropagation()}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "20px 24px", borderBottom: "1px solid #1e293b"
        }}>
          <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 16, margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#64748b", padding: 4 }}>
            <Icon path={Icons.x} size={20} />
          </button>
        </div>
        <div style={{ padding: 24 }}>{children}</div>
      </div>
    </div>
  );
}

// ─── FORM INPUT ────────────────────────────────────────────────────────────────
function FormField({ label, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</label>
      {children}
    </div>
  );
}

const inputStyle = {
  background: "#1e293b", border: "1px solid #334155", borderRadius: 8,
  padding: "10px 14px", color: "#f1f5f9", fontSize: 14, width: "100%",
  outline: "none", boxSizing: "border-box"
};

const selectStyle = { ...inputStyle, cursor: "pointer" };

// ─── LANDING PAGE ──────────────────────────────────────────────────────────────
function LandingPage({ onLogin }) {
  const features = [
    { icon: Icons.map, title: "Interactive City Map", desc: "Real-time visualization of all infrastructure assets with color-coded health indicators on an interactive map.", color: "#6366f1" },
    { icon: Icons.brain, title: "AI Damage Detection", desc: "YOLO-powered computer vision automatically analyzes uploaded images to detect potholes, cracks, and structural damage.", color: "#8b5cf6" },
    { icon: Icons.activity, title: "Predictive Maintenance", desc: "ML models predict infrastructure failure risk before it happens, enabling proactive maintenance scheduling.", color: "#06b6d4" },
    { icon: Icons.bell, title: "Smart Alert System", desc: "Automatic alerts routed to responsible departments the moment critical issues are detected by citizens or AI.", color: "#f59e0b" },
    { icon: Icons.chart, title: "Analytics Dashboard", desc: "Comprehensive dashboards showing health scores, department workloads, and maintenance trends over time.", color: "#10b981" },
    { icon: Icons.file, title: "Report Generation", desc: "Export detailed PDF and Excel reports for monthly maintenance, issue statistics, and infrastructure health.", color: "#f43f5e" },
  ];

  const steps = [
    { n: "01", title: "Report Issues", desc: "Citizens upload photos of infrastructure problems. GPS auto-tags the location." },
    { n: "02", title: "AI Analysis", desc: "Our YOLO model analyzes images, identifies damage type and severity in seconds." },
    { n: "03", title: "Auto-Assign", desc: "The system alerts the responsible department and creates a priority ticket." },
    { n: "04", title: "Track & Resolve", desc: "Admins monitor progress on the dashboard until the issue is resolved." },
  ];

  return (
    <div style={{ background: "#020617", minHeight: "100vh", color: "#f1f5f9", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/* NAV */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100, display: "flex",
        alignItems: "center", justifyContent: "space-between",
        padding: "0 48px", height: 64,
        background: "rgba(2,6,23,0.9)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Icon path={Icons.shield} size={18} color="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: "-0.02em" }}>
            Infra<span style={{ color: "#6366f1" }}>Watch</span> AI
          </span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={onLogin} style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            border: "none", color: "white", padding: "10px 24px", borderRadius: 8,
            fontWeight: 600, cursor: "pointer", fontSize: 14
          }}>Launch Platform →</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        padding: "120px 48px 80px", textAlign: "center",
        background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99,102,241,0.2) 0%, transparent 70%)"
      }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.3)",
          borderRadius: 20, padding: "6px 16px", marginBottom: 32,
          fontSize: 13, color: "#a5b4fc"
        }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", animation: "pulse 2s infinite" }} />
          Smart City Initiative — Urban Infrastructure AI
        </div>
        <h1 style={{
          fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 900, lineHeight: 1.05,
          margin: "0 auto 24px", maxWidth: 900,
          letterSpacing: "-0.03em"
        }}>
          Monitor, Predict &<br />
          <span style={{ background: "linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Fix Your City
          </span>
        </h1>
        <p style={{ fontSize: 20, color: "#94a3b8", maxWidth: 600, margin: "0 auto 48px", lineHeight: 1.6 }}>
          AI-powered urban infrastructure monitoring. From potholes to pipelines — detect, analyze, and resolve city issues before they become crises.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={onLogin} style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            border: "none", color: "white", padding: "16px 36px", borderRadius: 12,
            fontWeight: 700, cursor: "pointer", fontSize: 16, boxShadow: "0 0 40px rgba(99,102,241,0.4)"
          }}>Get Started Free</button>
          <button style={{
            background: "transparent", border: "1px solid #334155", color: "#94a3b8",
            padding: "16px 36px", borderRadius: 12, fontWeight: 600, cursor: "pointer", fontSize: 16
          }}>Watch Demo ▶</button>
        </div>

        {/* HERO STATS */}
        <div style={{
          display: "flex", gap: 48, justifyContent: "center", marginTop: 72,
          padding: "32px 0", borderTop: "1px solid #1e293b"
        }}>
          {[["2,400+", "Infrastructure Assets"], ["98.2%", "Detection Accuracy"], ["6 min", "Avg Response Time"], ["47 Cities", "Deployed Globally"]].map(([val, lab]) => (
            <div key={lab} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: "#f1f5f9" }}>{val}</div>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>{lab}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ padding: "80px 48px", maxWidth: 1200, margin: "0 auto" }}>
        <h2 style={{ fontSize: 36, fontWeight: 800, textAlign: "center", marginBottom: 12, letterSpacing: "-0.02em" }}>Everything your city needs</h2>
        <p style={{ textAlign: "center", color: "#64748b", marginBottom: 56, fontSize: 16 }}>One platform for monitoring, reporting, AI analysis, and resolution.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          {features.map(f => (
            <div key={f.title} style={{
              background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 16,
              padding: 28, transition: "border-color 0.2s"
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12, background: `${f.color}20`,
                border: `1px solid ${f.color}40`, display: "flex", alignItems: "center",
                justifyContent: "center", marginBottom: 16
              }}>
                <Icon path={f.icon} size={22} color={f.color} />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8, color: "#f1f5f9" }}>{f.title}</h3>
              <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: "80px 48px", background: "#030712" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, textAlign: "center", marginBottom: 12, letterSpacing: "-0.02em" }}>How it works</h2>
          <p style={{ textAlign: "center", color: "#64748b", marginBottom: 56, fontSize: 16 }}>From report to resolution in four simple steps.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 32 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{
                  width: 64, height: 64, borderRadius: "50%",
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 20px", fontSize: 20, fontWeight: 900, color: "white"
                }}>{s.n}</div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8, color: "#f1f5f9" }}>{s.title}</h3>
                <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: "100px 48px", textAlign: "center",
        background: "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(99,102,241,0.15) 0%, transparent 70%)"
      }}>
        <h2 style={{ fontSize: 44, fontWeight: 900, marginBottom: 16, letterSpacing: "-0.03em" }}>
          Ready to build a smarter city?
        </h2>
        <p style={{ color: "#64748b", fontSize: 18, marginBottom: 40 }}>Join 47+ cities using InfraWatch AI to protect their infrastructure.</p>
        <button onClick={onLogin} style={{
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          border: "none", color: "white", padding: "18px 48px", borderRadius: 14,
          fontWeight: 700, cursor: "pointer", fontSize: 18, boxShadow: "0 0 60px rgba(99,102,241,0.4)"
        }}>Launch InfraWatch AI →</button>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "32px 48px", borderTop: "1px solid #0f172a", textAlign: "center" }}>
        <span style={{ color: "#334155", fontSize: 13 }}>© 2024 InfraWatch AI — Smart City Hackathon Project</span>
      </footer>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </div>
  );
}

// ─── AUTH PAGE ─────────────────────────────────────────────────────────────────
function AuthPage({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ email: "", password: "", name: "", role: "Citizen" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onAuth({ name: form.name || "Admin User", email: form.email || "admin@city.gov", role: form.role });
    }, 1200);
  };

  const demoLogins = [
    { role: "Admin", email: "admin@city.gov", color: "#6366f1" },
    { role: "Department Officer", email: "officer@city.gov", color: "#06b6d4" },
    { role: "Citizen", email: "citizen@gmail.com", color: "#10b981" },
  ];

  return (
    <div style={{
      minHeight: "100vh", background: "#020617", display: "flex", alignItems: "center",
      justifyContent: "center", padding: 24, fontFamily: "'Segoe UI', system-ui, sans-serif"
    }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        {/* LOGO */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14, margin: "0 auto 16px",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Icon path={Icons.shield} size={28} color="white" />
          </div>
          <h1 style={{ color: "#f1f5f9", fontWeight: 800, fontSize: 26, margin: 0, letterSpacing: "-0.02em" }}>
            Infra<span style={{ color: "#6366f1" }}>Watch</span> AI
          </h1>
          <p style={{ color: "#64748b", fontSize: 14, marginTop: 6 }}>Urban Infrastructure Monitoring</p>
        </div>

        <div style={{
          background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 16, padding: 32
        }}>
          {/* TABS */}
          <div style={{ display: "flex", background: "#020617", borderRadius: 8, padding: 4, marginBottom: 28 }}>
            {["login", "signup"].map(m => (
              <button key={m} onClick={() => setMode(m)} style={{
                flex: 1, padding: "8px", borderRadius: 6, border: "none", cursor: "pointer",
                background: mode === m ? "#1e293b" : "transparent",
                color: mode === m ? "#f1f5f9" : "#64748b",
                fontWeight: 600, fontSize: 14, transition: "all 0.2s"
              }}>{m === "login" ? "Sign In" : "Sign Up"}</button>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {mode === "signup" && (
              <FormField label="Full Name">
                <input style={inputStyle} placeholder="Jane Smith" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </FormField>
            )}
            <FormField label="Email">
              <input style={inputStyle} type="email" placeholder="you@city.gov" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </FormField>
            <FormField label="Password">
              <input style={inputStyle} type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            </FormField>
            {mode === "signup" && (
              <FormField label="Role">
                <select style={selectStyle} value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                  <option>Citizen</option>
                  <option>Department Officer</option>
                  <option>Admin</option>
                </select>
              </FormField>
            )}
            <button onClick={handleSubmit} style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              border: "none", color: "white", padding: "12px", borderRadius: 10,
              fontWeight: 700, cursor: "pointer", fontSize: 15, marginTop: 8,
              opacity: loading ? 0.7 : 1
            }}>
              {loading ? "Authenticating..." : mode === "login" ? "Sign In →" : "Create Account →"}
            </button>
          </div>

          {/* DEMO LOGINS */}
          <div style={{ marginTop: 24, paddingTop: 24, borderTop: "1px solid #1e293b" }}>
            <p style={{ color: "#475569", fontSize: 12, textAlign: "center", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.05em" }}>Quick Demo Access</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {demoLogins.map(d => (
                <button key={d.role} onClick={() => { setForm({ ...form, role: d.role, email: d.email }); setTimeout(() => onAuth({ name: d.role + " User", email: d.email, role: d.role }), 100); }}
                  style={{
                    background: `${d.color}12`, border: `1px solid ${d.color}30`,
                    color: d.color, padding: "8px 14px", borderRadius: 8,
                    fontWeight: 600, cursor: "pointer", fontSize: 13, textAlign: "left",
                    display: "flex", alignItems: "center", gap: 8
                  }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: d.color }} />
                  Login as {d.role}
                  <span style={{ marginLeft: "auto", fontSize: 11, opacity: 0.7 }}>{d.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SIDEBAR ───────────────────────────────────────────────────────────────────
function Sidebar({ active, setActive, user, onLogout, alerts }) {
  const unread = alerts.filter(a => !a.read).length;
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Icons.home },
    { id: "map", label: "City Map", icon: Icons.map },
    { id: "assets", label: "Assets", icon: Icons.layers },
    { id: "issues", label: "Issue Reports", icon: Icons.alert },
    { id: "ai", label: "AI Analysis", icon: Icons.brain },
    { id: "alerts", label: "Alerts", icon: Icons.bell, badge: unread },
    { id: "maintenance", label: "Predictive Maint.", icon: Icons.wrench },
    { id: "health", label: "Health Score", icon: Icons.activity },
    { id: "reports", label: "Reports", icon: Icons.file },
  ];

  return (
    <div style={{
      width: 240, background: "#020617", borderRight: "1px solid #0f172a",
      display: "flex", flexDirection: "column", padding: "0 12px",
      fontFamily: "'Segoe UI', system-ui, sans-serif", flexShrink: 0
    }}>
      {/* LOGO */}
      <div style={{ padding: "24px 12px 20px", borderBottom: "1px solid #0f172a", marginBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 8,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Icon path={Icons.shield} size={17} color="white" />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15, color: "#f1f5f9", letterSpacing: "-0.02em" }}>
              Infra<span style={{ color: "#6366f1" }}>Watch</span>
            </div>
            <div style={{ fontSize: 10, color: "#475569" }}>AI Platform</div>
          </div>
        </div>
      </div>

      {/* NAV */}
      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2, paddingTop: 8 }}>
        {navItems.map(item => (
          <button key={item.id} onClick={() => setActive(item.id)} style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "10px 14px", borderRadius: 8, border: "none", cursor: "pointer",
            background: active === item.id ? "rgba(99,102,241,0.15)" : "transparent",
            color: active === item.id ? "#a5b4fc" : "#64748b",
            fontWeight: active === item.id ? 600 : 400, fontSize: 14,
            textAlign: "left", transition: "all 0.15s",
            borderLeft: active === item.id ? "2px solid #6366f1" : "2px solid transparent"
          }}>
            <Icon path={item.icon} size={17} color={active === item.id ? "#a5b4fc" : "#475569"} />
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.badge > 0 && (
              <span style={{
                background: "#ef4444", color: "white", fontSize: 10, fontWeight: 700,
                borderRadius: 10, padding: "1px 6px", minWidth: 18, textAlign: "center"
              }}>{item.badge}</span>
            )}
          </button>
        ))}
      </nav>

      {/* USER */}
      <div style={{ padding: "16px 0", borderTop: "1px solid #0f172a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px" }}>
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontWeight: 700, fontSize: 14
          }}>{user.name[0]}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#f1f5f9", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.name}</div>
            <div style={{ fontSize: 11, color: "#475569" }}>{user.role}</div>
          </div>
          <button onClick={onLogout} style={{ background: "none", border: "none", cursor: "pointer", color: "#475569", padding: 4 }}
            title="Logout">
            <Icon path={Icons.log_out} size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ─────────────────────────────────────────────────────────────────
function Dashboard({ assets, issues, alerts }) {
  const criticalCount = assets.filter(a => a.condition === "Critical").length;
  const moderateCount = assets.filter(a => a.condition === "Moderate").length;
  const openIssues = issues.filter(i => i.status === "Open").length;
  const healthScore = calcHealthScore(assets);

  const conditionData = [
    { label: "Good", value: assets.filter(a => a.condition === "Good").length },
    { label: "Moderate", value: moderateCount },
    { label: "Critical", value: criticalCount },
  ];

  const deptData = DEPARTMENTS.slice(0, 5).map(d => ({
    label: d.replace(" Dept", ""),
    value: issues.filter(i => i.department === d).length
  }));

  const donutSegments = [
    { value: assets.filter(a => a.condition === "Good").length, color: "#10b981" },
    { value: moderateCount, color: "#f59e0b" },
    { value: criticalCount, color: "#ef4444" },
  ];

  const recentIssues = issues.slice(0, 5);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", margin: "0 0 4px" }}>Infrastructure Dashboard</h2>
        <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>Real-time overview of city infrastructure health</p>
      </div>

      {/* STAT CARDS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
        <StatCard label="Total Assets" value={assets.length} icon={Icons.layers} color="#6366f1" sub="Across all zones" />
        <StatCard label="Critical Issues" value={criticalCount} icon={Icons.alert} color="#ef4444" sub={`${moderateCount} moderate`} />
        <StatCard label="Open Reports" value={openIssues} icon={Icons.camera} color="#f59e0b" sub="Awaiting action" />
        <StatCard label="City Health Score" value={`${healthScore}%`} icon={Icons.activity} color="#10b981" sub="Overall condition" />
      </div>

      {/* CHARTS ROW */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
        {/* DONUT */}
        <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14, padding: 24 }}>
          <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, margin: "0 0 20px" }}>Asset Conditions</h3>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <DonutChart segments={donutSegments} size={120} />
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[["Good", "#10b981", conditionData[0].value], ["Moderate", "#f59e0b", conditionData[1].value], ["Critical", "#ef4444", conditionData[2].value]].map(([l, c, v]) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: c }} />
                  <span style={{ fontSize: 13, color: "#94a3b8" }}>{l}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#f1f5f9", marginLeft: "auto" }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BAR - DEPT WORKLOAD */}
        <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14, padding: 24 }}>
          <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, margin: "0 0 20px" }}>Department Workload</h3>
          <BarChart data={deptData} colors={["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b"]} />
        </div>

        {/* BAR - CONDITION */}
        <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14, padding: 24 }}>
          <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, margin: "0 0 20px" }}>Issue Severity</h3>
          <BarChart
            data={[
              { label: "Critical", value: issues.filter(i => i.severity === "Critical").length },
              { label: "High", value: issues.filter(i => i.severity === "High").length },
              { label: "Medium", value: issues.filter(i => i.severity === "Medium").length },
              { label: "Low", value: issues.filter(i => i.severity === "Low").length },
            ]}
            colors={["#ef4444", "#f97316", "#f59e0b", "#10b981"]}
          />
        </div>
      </div>

      {/* RECENT ISSUES */}
      <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14, padding: 24 }}>
        <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, margin: "0 0 20px" }}>Recent Issue Reports</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {recentIssues.map((issue, i) => (
            <div key={issue.id} style={{
              display: "flex", alignItems: "center", gap: 16,
              padding: "14px 0", borderBottom: i < recentIssues.length - 1 ? "1px solid #0f172a" : "none"
            }}>
              <div style={{
                width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
                background: getSeverityColor(issue.severity),
                boxShadow: `0 0 6px ${getSeverityColor(issue.severity)}`
              }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#f1f5f9" }}>{issue.type}</div>
                <div style={{ fontSize: 12, color: "#64748b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{issue.description}</div>
              </div>
              <Badge label={issue.status} color={getStatusColor(issue.status)} />
              <Badge label={issue.severity} color={getSeverityColor(issue.severity)} />
              <span style={{ fontSize: 12, color: "#475569", flexShrink: 0 }}>{issue.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ASSETS MODULE ─────────────────────────────────────────────────────────────
function AssetsModule({ assets, setAssets }) {
  const [showModal, setShowModal] = useState(false);
  const [editAsset, setEditAsset] = useState(null);
  const [filterType, setFilterType] = useState("All");
  const [filterCondition, setFilterCondition] = useState("All");
  const [form, setForm] = useState({ name: "", type: "Road", lat: "", lng: "", condition: "Good", lastMaintenance: "", department: DEPARTMENTS[0], zone: "Zone 1" });

  const filtered = assets.filter(a =>
    (filterType === "All" || a.type === filterType) &&
    (filterCondition === "All" || a.condition === filterCondition)
  );

  const openCreate = () => { setEditAsset(null); setForm({ name: "", type: "Road", lat: "", lng: "", condition: "Good", lastMaintenance: "", department: DEPARTMENTS[0], zone: "Zone 1" }); setShowModal(true); };
  const openEdit = (asset) => { setEditAsset(asset); setForm({ ...asset }); setShowModal(true); };

  const handleSave = () => {
    if (editAsset) {
      setAssets(assets.map(a => a.id === editAsset.id ? { ...form, id: editAsset.id, lat: Number(form.lat), lng: Number(form.lng) } : a));
    } else {
      setAssets([...assets, { ...form, id: Date.now(), lat: Number(form.lat || 40.7128), lng: Number(form.lng || -74.006), age: 0 }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => setAssets(assets.filter(a => a.id !== id));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", margin: "0 0 4px" }}>Infrastructure Assets</h2>
          <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>{assets.length} assets registered across the city</p>
        </div>
        <button onClick={openCreate} style={{
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)", border: "none",
          color: "white", padding: "10px 20px", borderRadius: 10,
          fontWeight: 600, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", gap: 8
        }}>
          <Icon path={Icons.plus} size={16} color="white" /> Add Asset
        </button>
      </div>

      {/* FILTERS */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <select style={{ ...selectStyle, width: "auto" }} value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="All">All Types</option>
          {ASSET_TYPES.map(t => <option key={t}>{t}</option>)}
        </select>
        <select style={{ ...selectStyle, width: "auto" }} value={filterCondition} onChange={e => setFilterCondition(e.target.value)}>
          <option value="All">All Conditions</option>
          {CONDITIONS.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      {/* TABLE */}
      <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#0f172a" }}>
                {["Asset Name", "Type", "Zone", "Condition", "Last Maintenance", "Department", "Actions"].map(h => (
                  <th key={h} style={{ padding: "14px 16px", textAlign: "left", color: "#475569", fontWeight: 600, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((asset, i) => {
                const cc = getConditionColor(asset.condition);
                return (
                  <tr key={asset.id} style={{ borderTop: "1px solid #0f172a", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}>
                    <td style={{ padding: "14px 16px", color: "#f1f5f9", fontWeight: 600 }}>{asset.name}</td>
                    <td style={{ padding: "14px 16px", color: "#94a3b8" }}>{asset.type}</td>
                    <td style={{ padding: "14px 16px", color: "#94a3b8" }}>{asset.zone}</td>
                    <td style={{ padding: "14px 16px" }}><Badge label={asset.condition} color={cc.text} /></td>
                    <td style={{ padding: "14px 16px", color: "#94a3b8" }}>{asset.lastMaintenance}</td>
                    <td style={{ padding: "14px 16px", color: "#94a3b8" }}>{asset.department}</td>
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button onClick={() => openEdit(asset)} style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)", color: "#a5b4fc", padding: "5px 10px", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>Edit</button>
                        <button onClick={() => handleDelete(asset.id)} style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", color: "#f87171", padding: "5px 10px", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>Delete</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={editAsset ? "Edit Asset" : "Add New Asset"}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <FormField label="Asset Name">
            <input style={inputStyle} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Main Street Bridge" />
          </FormField>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <FormField label="Asset Type">
              <select style={selectStyle} value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                {ASSET_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </FormField>
            <FormField label="Condition">
              <select style={selectStyle} value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })}>
                {CONDITIONS.map(c => <option key={c}>{c}</option>)}
              </select>
            </FormField>
            <FormField label="Latitude">
              <input style={inputStyle} value={form.lat} onChange={e => setForm({ ...form, lat: e.target.value })} placeholder="40.7128" />
            </FormField>
            <FormField label="Longitude">
              <input style={inputStyle} value={form.lng} onChange={e => setForm({ ...form, lng: e.target.value })} placeholder="-74.006" />
            </FormField>
          </div>
          <FormField label="Zone">
            <select style={selectStyle} value={form.zone} onChange={e => setForm({ ...form, zone: e.target.value })}>
              {["Zone 1", "Zone 2", "Zone 3", "Zone 4"].map(z => <option key={z}>{z}</option>)}
            </select>
          </FormField>
          <FormField label="Last Maintenance Date">
            <input style={inputStyle} type="date" value={form.lastMaintenance} onChange={e => setForm({ ...form, lastMaintenance: e.target.value })} />
          </FormField>
          <FormField label="Responsible Department">
            <select style={selectStyle} value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}>
              {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
            </select>
          </FormField>
          <button onClick={handleSave} style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)", border: "none",
            color: "white", padding: "12px", borderRadius: 10, fontWeight: 700, cursor: "pointer", fontSize: 15, marginTop: 8
          }}>{editAsset ? "Save Changes" : "Create Asset"}</button>
        </div>
      </Modal>
    </div>
  );
}

// ─── ISSUES MODULE ─────────────────────────────────────────────────────────────
function IssuesModule({ issues, setIssues, assets, setAlerts }) {
  const [showModal, setShowModal] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [form, setForm] = useState({ type: "Pothole", description: "", location: "", severity: "Medium", department: DEPARTMENTS[0] });
  const [filterStatus, setFilterStatus] = useState("All");

  const filtered = issues.filter(i => filterStatus === "All" || i.status === filterStatus);

  const simulateAI = () => {
    setAnalyzing(true);
    setTimeout(() => {
      const results = [
        { type: "Pothole", severity: "High", confidence: 94, urgency: "Within 48 hours", details: "Deep pothole detected, ~30cm diameter, 8cm depth" },
        { type: "Road Crack", severity: "Medium", confidence: 87, urgency: "Within 1 week", details: "Longitudinal crack pattern, structural integrity risk" },
        { type: "Surface Damage", severity: "Low", confidence: 91, urgency: "Within 1 month", details: "Surface wear, minor deterioration detected" },
      ];
      setAiResult(results[Math.floor(Math.random() * results.length)]);
      setAnalyzing(false);
    }, 2500);
  };

  const handleSubmit = () => {
    const newIssue = {
      ...form, id: Date.now(),
      status: "Open", date: new Date().toISOString().split("T")[0],
      reporter: "Current User", assetId: null
    };
    setIssues([newIssue, ...issues]);
    // Create alert if critical
    if (form.severity === "Critical" || form.severity === "High") {
      setAlerts(prev => [{
        id: Date.now(),
        message: `🚨 ${form.type} reported – Assigned to ${form.department}`,
        time: "Just now", type: "critical", read: false
      }, ...prev]);
    }
    setShowModal(false);
    setAiResult(null);
    setForm({ type: "Pothole", description: "", location: "", severity: "Medium", department: DEPARTMENTS[0] });
  };

  const updateStatus = (id, status) => setIssues(issues.map(i => i.id === id ? { ...i, status } : i));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", margin: "0 0 4px" }}>Issue Reports</h2>
          <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>{issues.filter(i => i.status === "Open").length} open issues awaiting response</p>
        </div>
        <button onClick={() => setShowModal(true)} style={{
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)", border: "none",
          color: "white", padding: "10px 20px", borderRadius: 10,
          fontWeight: 600, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", gap: 8
        }}>
          <Icon path={Icons.plus} size={16} color="white" /> Report Issue
        </button>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        {["All", "Open", "In Progress", "Resolved"].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)} style={{
            padding: "7px 16px", borderRadius: 8, border: "1px solid",
            borderColor: filterStatus === s ? "#6366f1" : "#1e293b",
            background: filterStatus === s ? "rgba(99,102,241,0.15)" : "transparent",
            color: filterStatus === s ? "#a5b4fc" : "#64748b",
            fontWeight: 600, fontSize: 13, cursor: "pointer"
          }}>{s}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
        {filtered.map(issue => (
          <div key={issue.id} style={{
            background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14, padding: 20,
            borderLeft: `3px solid ${getSeverityColor(issue.severity)}`
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div>
                <div style={{ fontWeight: 700, color: "#f1f5f9", fontSize: 15 }}>{issue.type}</div>
                <div style={{ fontSize: 12, color: "#475569", marginTop: 2 }}>#{issue.id} · {issue.date}</div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <Badge label={issue.severity} color={getSeverityColor(issue.severity)} />
                <Badge label={issue.status} color={getStatusColor(issue.status)} />
              </div>
            </div>
            <p style={{ color: "#94a3b8", fontSize: 13, margin: "0 0 12px", lineHeight: 1.5 }}>{issue.description}</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "#475569" }}>{issue.department}</span>
              {issue.status !== "Resolved" && (
                <select
                  value={issue.status}
                  onChange={e => updateStatus(issue.id, e.target.value)}
                  style={{ ...selectStyle, width: "auto", padding: "4px 8px", fontSize: 12 }}
                >
                  <option>Open</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* REPORT MODAL */}
      <Modal open={showModal} onClose={() => { setShowModal(false); setAiResult(null); }} title="Report Infrastructure Issue" width={600}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* IMAGE UPLOAD AREA */}
          <div style={{
            border: "2px dashed #334155", borderRadius: 12, padding: 32, textAlign: "center",
            background: "#020617", cursor: "pointer", position: "relative"
          }}>
            <Icon path={Icons.camera} size={32} color="#475569" />
            <div style={{ color: "#64748b", marginTop: 12, fontSize: 14 }}>Drop image here or click to upload</div>
            <div style={{ color: "#334155", fontSize: 12, marginTop: 4 }}>JPG, PNG, WEBP up to 10MB</div>
            <button onClick={simulateAI} style={{
              marginTop: 16, background: "rgba(99,102,241,0.2)", border: "1px solid rgba(99,102,241,0.4)",
              color: "#a5b4fc", padding: "8px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 13
            }}>
              {analyzing ? "🤖 Analyzing with AI..." : "🤖 Simulate AI Analysis"}
            </button>
          </div>

          {/* AI RESULT */}
          {aiResult && (
            <div style={{
              background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.3)",
              borderRadius: 12, padding: 16
            }}>
              <div style={{ fontWeight: 700, color: "#a5b4fc", fontSize: 14, marginBottom: 10 }}>🤖 AI Analysis Result</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  ["Damage Type", aiResult.type],
                  ["Severity", aiResult.severity],
                  ["AI Confidence", `${aiResult.confidence}%`],
                  ["Repair Urgency", aiResult.urgency],
                ].map(([k, v]) => (
                  <div key={k}>
                    <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" }}>{k}</div>
                    <div style={{ fontSize: 14, color: "#f1f5f9", fontWeight: 600, marginTop: 2 }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 10, fontSize: 13, color: "#94a3b8" }}>{aiResult.details}</div>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <FormField label="Issue Type">
              <select style={selectStyle} value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                {["Pothole", "Streetlight Failure", "Water Leak", "Road Crack", "Garbage Overflow", "Bridge Damage", "Broken Railing"].map(t => <option key={t}>{t}</option>)}
              </select>
            </FormField>
            <FormField label="Severity">
              <select style={selectStyle} value={form.severity} onChange={e => setForm({ ...form, severity: e.target.value })}>
                {["Low", "Medium", "High", "Critical"].map(s => <option key={s}>{s}</option>)}
              </select>
            </FormField>
          </div>
          <FormField label="Location (GPS or Address)">
            <input style={inputStyle} value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="40.7128, -74.006 or 123 Main St" />
          </FormField>
          <FormField label="Description">
            <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 80 }} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Describe the issue in detail..." />
          </FormField>
          <FormField label="Assign Department">
            <select style={selectStyle} value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}>
              {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
            </select>
          </FormField>
          <button onClick={handleSubmit} style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)", border: "none",
            color: "white", padding: "12px", borderRadius: 10, fontWeight: 700, cursor: "pointer", fontSize: 15
          }}>Submit Report</button>
        </div>
      </Modal>
    </div>
  );
}

// ─── AI MODULE ─────────────────────────────────────────────────────────────────
function AIModule() {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([
    { id: 1, image: "Pothole_Zone1.jpg", type: "Pothole", severity: "High", confidence: 96, urgency: "48 hours", date: "2024-03-10" },
    { id: 2, image: "RoadCrack_Zone2.jpg", type: "Road Crack", severity: "Medium", confidence: 88, urgency: "1 week", date: "2024-03-09" },
    { id: 3, image: "BridgeDamage_Zone1.jpg", type: "Structural Damage", severity: "Critical", confidence: 92, urgency: "Immediate", date: "2024-03-08" },
  ]);

  const runAnalysis = () => {
    setAnalyzing(true);
    setResult(null);
    setTimeout(() => {
      const results = [
        { type: "Pothole", severity: "High", confidence: 94, urgency: "Within 48 hours", bbox: [[120, 80], [280, 220]], description: "Deep pothole ~30cm diameter detected in lane 2", recommendations: ["Temporary patching required immediately", "Schedule permanent asphalt repair within 48h", "Place warning signs around perimeter"] },
        { type: "Road Crack", severity: "Medium", confidence: 87, urgency: "Within 1 week", bbox: [[50, 140], [400, 160]], description: "Longitudinal cracking pattern detected along 3.5m", recommendations: ["Crack sealing with hot rubberized asphalt", "Monitor for widening over next 30 days", "Schedule full resurface in Q3"] },
        { type: "Structural Damage", severity: "Critical", confidence: 92, urgency: "Immediate", bbox: [[100, 60], [300, 280]], description: "Significant structural deterioration in support column", recommendations: ["CLOSE TO TRAFFIC IMMEDIATELY", "Emergency structural assessment required", "Contact Infrastructure Dept within 2 hours"] },
      ];
      const r = results[Math.floor(Math.random() * results.length)];
      setResult(r);
      setHistory(prev => [{ id: Date.now(), image: "Uploaded_Image.jpg", ...r, date: new Date().toISOString().split("T")[0] }, ...prev]);
      setAnalyzing(false);
    }, 3000);
  };

  const severityColor = result ? getSeverityColor(result.severity) : "#6366f1";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", margin: "0 0 4px" }}>AI Damage Detection</h2>
        <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>YOLO v8 + OpenCV powered infrastructure damage analysis</p>
      </div>

      {/* TECH STACK */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {[["🧠 YOLO v8", "#6366f1"], ["👁️ OpenCV", "#8b5cf6"], ["🐍 Python", "#06b6d4"], ["🔬 TensorFlow", "#10b981"], ["⚡ FastAPI", "#f59e0b"]].map(([label, color]) => (
          <span key={label} style={{
            background: `${color}15`, border: `1px solid ${color}40`,
            color, padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600
          }}>{label}</span>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* UPLOAD PANEL */}
        <div>
          <div style={{
            background: "#0a0f1e", border: "2px dashed #334155", borderRadius: 14,
            padding: 40, textAlign: "center", cursor: "pointer", marginBottom: 16
          }}>
            <div style={{
              width: 80, height: 80, borderRadius: "50%",
              background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.3)",
              display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px"
            }}>
              <Icon path={Icons.camera} size={36} color="#6366f1" />
            </div>
            <div style={{ color: "#94a3b8", fontSize: 15, fontWeight: 600 }}>Upload Infrastructure Image</div>
            <div style={{ color: "#475569", fontSize: 13, marginTop: 8 }}>YOLO will detect potholes, cracks, and structural damage</div>
            <button onClick={runAnalysis} disabled={analyzing} style={{
              marginTop: 20, background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              border: "none", color: "white", padding: "12px 28px", borderRadius: 10,
              fontWeight: 700, cursor: analyzing ? "not-allowed" : "pointer", fontSize: 14,
              opacity: analyzing ? 0.7 : 1
            }}>
              {analyzing ? "🤖 Running YOLO Analysis..." : "🔍 Analyze Image"}
            </button>
          </div>

          {/* SIMULATED IMAGE WITH BBOX */}
          <div style={{
            background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14,
            padding: 16, position: "relative", overflow: "hidden"
          }}>
            <div style={{ fontSize: 12, color: "#475569", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>Detection Preview</div>
            <div style={{
              width: "100%", height: 200, background: "linear-gradient(135deg, #0f172a, #1e293b)",
              borderRadius: 8, position: "relative", display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <div style={{ color: "#334155", fontSize: 40 }}>🛣️</div>
              {result && (
                <div style={{
                  position: "absolute", top: "25%", left: "30%", width: "40%", height: "45%",
                  border: `2px solid ${severityColor}`, borderRadius: 4,
                  boxShadow: `0 0 16px ${severityColor}66`
                }}>
                  <span style={{
                    position: "absolute", top: -22, left: 0, fontSize: 11, fontWeight: 700,
                    background: severityColor, color: "white", padding: "2px 8px", borderRadius: "4px 4px 0 0"
                  }}>{result.type} {result.confidence}%</span>
                </div>
              )}
              {analyzing && (
                <div style={{
                  position: "absolute", inset: 0, background: "rgba(99,102,241,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexDirection: "column", gap: 12
                }}>
                  <div style={{ color: "#a5b4fc", fontWeight: 700 }}>Running YOLO inference...</div>
                  <div style={{ width: 120, height: 4, background: "#1e293b", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ width: "60%", height: "100%", background: "#6366f1", animation: "slideIn 1s ease infinite" }} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RESULTS PANEL */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {result ? (
            <>
              <div style={{
                background: `${severityColor}10`, border: `1px solid ${severityColor}40`,
                borderRadius: 14, padding: 20
              }}>
                <div style={{ fontSize: 12, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>Detection Result</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {[
                    ["Damage Type", result.type],
                    ["Severity", result.severity],
                    ["Confidence", `${result.confidence}%`],
                    ["Repair Urgency", result.urgency],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.04em" }}>{k}</div>
                      <div style={{ fontSize: 15, color: "#f1f5f9", fontWeight: 700, marginTop: 4 }}>{v}</div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 16, padding: "12px", background: "#0f172a", borderRadius: 8, fontSize: 13, color: "#94a3b8", lineHeight: 1.6 }}>
                  {result.description}
                </div>
              </div>

              <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14, padding: 20 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#f1f5f9", marginBottom: 12 }}>Recommended Actions</div>
                {result.recommendations.map((rec, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: "50%", background: "rgba(99,102,241,0.2)",
                      border: "1px solid rgba(99,102,241,0.4)", color: "#a5b4fc",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, fontWeight: 700, flexShrink: 0
                    }}>{i + 1}</div>
                    <span style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.5 }}>{rec}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div style={{
              background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14,
              padding: 40, textAlign: "center", color: "#334155", flex: 1,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"
            }}>
              <Icon path={Icons.brain} size={40} color="#1e293b" />
              <div style={{ marginTop: 16, fontSize: 14 }}>Upload an image to run AI analysis</div>
            </div>
          )}
        </div>
      </div>

      {/* HISTORY */}
      <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14, padding: 24 }}>
        <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, margin: "0 0 16px" }}>Analysis History</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {history.map((h, i) => (
            <div key={h.id} style={{
              display: "flex", alignItems: "center", gap: 16, padding: "12px 0",
              borderBottom: i < history.length - 1 ? "1px solid #0f172a" : "none"
            }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: "#1e293b", display: "flex", alignItems: "center", justifyContent: "center" }}>🖼️</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#f1f5f9" }}>{h.image}</div>
                <div style={{ fontSize: 12, color: "#475569" }}>{h.date}</div>
              </div>
              <Badge label={h.type} color="#6366f1" />
              <Badge label={h.severity} color={getSeverityColor(h.severity)} />
              <span style={{ fontSize: 13, color: "#a5b4fc", fontWeight: 600 }}>{h.confidence}%</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes slideIn { 0%{transform:translateX(-100%)} 100%{transform:translateX(200%)} }`}</style>
    </div>
  );
}

// ─── ALERTS MODULE ─────────────────────────────────────────────────────────────
function AlertsModule({ alerts, setAlerts }) {
  const markAll = () => setAlerts(alerts.map(a => ({ ...a, read: true })));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", margin: "0 0 4px" }}>Smart Alert System</h2>
          <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>{alerts.filter(a => !a.read).length} unread alerts</p>
        </div>
        <button onClick={markAll} style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)", color: "#a5b4fc", padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 13 }}>
          Mark All Read
        </button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {alerts.map(alert => {
          const colors = { critical: "#ef4444", warning: "#f59e0b", success: "#10b981", info: "#6366f1" };
          const color = colors[alert.type] || "#6366f1";
          return (
            <div key={alert.id} onClick={() => setAlerts(alerts.map(a => a.id === alert.id ? { ...a, read: true } : a))}
              style={{
                background: alert.read ? "#0a0f1e" : `${color}08`,
                border: `1px solid ${alert.read ? "#1e293b" : color + "40"}`,
                borderLeft: `4px solid ${color}`,
                borderRadius: 12, padding: "16px 20px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 16, transition: "all 0.15s"
              }}>
              <div style={{
                width: 10, height: 10, borderRadius: "50%", flexShrink: 0,
                background: alert.read ? "#334155" : color,
                boxShadow: alert.read ? "none" : `0 0 8px ${color}`
              }} />
              <div style={{ flex: 1, fontSize: 14, color: alert.read ? "#94a3b8" : "#f1f5f9", lineHeight: 1.5 }}>
                {alert.message}
              </div>
              <span style={{ fontSize: 12, color: "#475569", flexShrink: 0 }}>{alert.time}</span>
            </div>
          );
        })}
      </div>

      {/* ALERT RULES */}
      <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14, padding: 24 }}>
        <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, margin: "0 0 16px" }}>Active Alert Rules</h3>
        {[
          { rule: "Critical damage detected by AI → Immediate department alert", active: true },
          { rule: "Asset condition = Critical → Auto-assign to department + notify admin", active: true },
          { rule: "Issue open > 48 hours → Escalation alert to supervisor", active: true },
          { rule: "3+ issues in same zone → Zone-wide alert", active: false },
          { rule: "Maintenance overdue > 1 year → Predictive alert", active: true },
        ].map((r, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < 4 ? "1px solid #0f172a" : "none" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: r.active ? "#10b981" : "#334155", flexShrink: 0 }} />
            <span style={{ fontSize: 13, color: r.active ? "#94a3b8" : "#475569", flex: 1 }}>{r.rule}</span>
            <Badge label={r.active ? "Active" : "Inactive"} color={r.active ? "#10b981" : "#475569"} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PREDICTIVE MAINTENANCE ────────────────────────────────────────────────────
function PredictiveModule({ assets }) {
  const predictions = assets.map(asset => {
    const daysSinceMaint = Math.floor((Date.now() - new Date(asset.lastMaintenance).getTime()) / (1000 * 60 * 60 * 24));
    const condScore = { Good: 0.1, Moderate: 0.4, Critical: 0.8 }[asset.condition] || 0.5;
    const ageScore = Math.min(asset.age / 50, 1) * 0.3;
    const maintScore = Math.min(daysSinceMaint / 365, 1) * 0.3;
    const risk = Math.min((condScore + ageScore + maintScore) * 100, 99);
    const daysUntilFailure = Math.max(Math.floor((1 - risk / 100) * 365), 7);
    return {
      ...asset, risk: Math.round(risk), daysUntilFailure,
      riskLevel: risk >= 70 ? "High" : risk >= 40 ? "Medium" : "Low",
      suggestedDate: new Date(Date.now() + daysUntilFailure * 0.5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
    };
  }).sort((a, b) => b.risk - a.risk);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", margin: "0 0 4px" }}>Predictive Maintenance</h2>
        <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>RandomForest ML model predicting infrastructure failure risk</p>
      </div>

      {/* MODEL INFO */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
        {[
          { label: "Model", value: "RandomForest", color: "#6366f1" },
          { label: "Accuracy", value: "94.2%", color: "#10b981" },
          { label: "Features", value: "Condition, Age, History", color: "#06b6d4" },
          { label: "High Risk Assets", value: predictions.filter(p => p.riskLevel === "High").length, color: "#ef4444" },
        ].map(m => (
          <div key={m.label} style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" }}>{m.label}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: m.color, marginTop: 6 }}>{m.value}</div>
          </div>
        ))}
      </div>

      <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#0f172a" }}>
                {["Asset", "Type", "Failure Risk", "Risk Level", "Est. Failure", "Suggested Maintenance"].map(h => (
                  <th key={h} style={{ padding: "14px 16px", textAlign: "left", color: "#475569", fontWeight: 600, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {predictions.map((p, i) => {
                const rColor = p.riskLevel === "High" ? "#ef4444" : p.riskLevel === "Medium" ? "#f59e0b" : "#10b981";
                return (
                  <tr key={p.id} style={{ borderTop: "1px solid #0f172a" }}>
                    <td style={{ padding: "14px 16px", color: "#f1f5f9", fontWeight: 600 }}>{p.name}</td>
                    <td style={{ padding: "14px 16px", color: "#94a3b8" }}>{p.type}</td>
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ flex: 1, height: 6, background: "#1e293b", borderRadius: 3, maxWidth: 80 }}>
                          <div style={{ width: `${p.risk}%`, height: "100%", background: rColor, borderRadius: 3, transition: "width 0.6s" }} />
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 700, color: rColor }}>{p.risk}%</span>
                      </div>
                    </td>
                    <td style={{ padding: "14px 16px" }}><Badge label={p.riskLevel} color={rColor} /></td>
                    <td style={{ padding: "14px 16px", color: "#94a3b8" }}>~{p.daysUntilFailure} days</td>
                    <td style={{ padding: "14px 16px", color: "#06b6d4", fontWeight: 600 }}>{p.suggestedDate}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── HEALTH SCORE ──────────────────────────────────────────────────────────────
function HealthModule({ assets }) {
  const overall = calcHealthScore(assets);
  const typeGroups = [
    { label: "Roads", types: ["Road"] },
    { label: "Bridges", types: ["Bridge"] },
    { label: "Streetlights", types: ["Streetlight"] },
    { label: "Water System", types: ["Water Pipeline"] },
    { label: "Public Buildings", types: ["Hospital", "School", "Public Toilet"] },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", margin: "0 0 4px" }}>Infrastructure Health Score</h2>
        <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>Composite score based on all registered assets</p>
      </div>

      {/* OVERALL SCORE */}
      <div style={{
        border: "1px solid #1e293b",
        borderRadius: 16, padding: 40, textAlign: "center",
        background: `radial-gradient(ellipse at center, ${overall >= 80 ? "rgba(16,185,129,0.1)" : overall >= 60 ? "rgba(245,158,11,0.1)" : "rgba(239,68,68,0.1)"} 0%, #0a0f1e 70%)`
      }}>
        <div style={{ fontSize: 14, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>Overall City Health Score</div>
        <div style={{ fontSize: 96, fontWeight: 900, lineHeight: 1, color: overall >= 80 ? "#10b981" : overall >= 60 ? "#f59e0b" : "#ef4444" }}>
          {overall}<span style={{ fontSize: 40 }}>%</span>
        </div>
        <div style={{ fontSize: 16, color: "#94a3b8", marginTop: 12 }}>
          {overall >= 80 ? "🟢 City infrastructure is in good health" : overall >= 60 ? "🟡 Some areas need attention" : "🔴 Critical infrastructure issues detected"}
        </div>
      </div>

      {/* BY TYPE */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 20 }}>
        {typeGroups.map(group => {
          const score = calcTypeScore(assets, group.types[0]) || calcHealthScore(assets.filter(a => group.types.includes(a.type)));
          return (
            <div key={group.label} style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14, padding: 24, textAlign: "center" }}>
              <HealthRing score={score || 0} label={group.label} size={90} />
            </div>
          );
        })}
      </div>

      {/* ZONE BREAKDOWN */}
      <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14, padding: 24 }}>
        <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, margin: "0 0 20px" }}>Zone Health Breakdown</h3>
        {["Zone 1", "Zone 2", "Zone 3", "Zone 4"].map(zone => {
          const zoneAssets = assets.filter(a => a.zone === zone);
          const score = zoneAssets.length ? calcHealthScore(zoneAssets) : 0;
          const color = score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444";
          return (
            <div key={zone} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
              <span style={{ width: 60, fontSize: 14, color: "#94a3b8", fontWeight: 600 }}>{zone}</span>
              <div style={{ flex: 1, height: 10, background: "#1e293b", borderRadius: 5 }}>
                <div style={{ width: `${score}%`, height: "100%", background: color, borderRadius: 5, transition: "width 0.8s ease" }} />
              </div>
              <span style={{ width: 44, fontSize: 14, fontWeight: 700, color, textAlign: "right" }}>{score}%</span>
              <span style={{ fontSize: 12, color: "#475569", width: 80 }}>{zoneAssets.length} assets</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── REPORTS MODULE ────────────────────────────────────────────────────────────
function ReportsModule({ assets, issues }) {
  const [generating, setGenerating] = useState(null);

  const generateReport = (type) => {
    setGenerating(type);
    setTimeout(() => setGenerating(null), 2000);
  };

  const reports = [
    { id: "monthly", title: "Monthly Maintenance Report", desc: "All maintenance activities, costs, and completion rates for the current month", icon: Icons.wrench, color: "#6366f1" },
    { id: "issues", title: "Issue Statistics Report", desc: "Comprehensive breakdown of reported issues by type, severity, department, and resolution time", icon: Icons.chart, color: "#06b6d4" },
    { id: "health", title: "Infrastructure Health Report", desc: "Complete health score analysis by zone, asset type, and comparison with previous periods", icon: Icons.activity, color: "#10b981" },
    { id: "ai", title: "AI Detection Summary", desc: "Summary of all AI-analyzed images, damage types detected, and accuracy metrics", icon: Icons.brain, color: "#8b5cf6" },
    { id: "predictive", title: "Predictive Maintenance Report", desc: "ML model predictions, high-risk assets, and recommended maintenance schedule", icon: Icons.zap, color: "#f59e0b" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", margin: "0 0 4px" }}>Reports & Export</h2>
        <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>Generate and download infrastructure reports in PDF or Excel format</p>
      </div>

      {/* SUMMARY STATS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
        <StatCard label="Total Assets" value={assets.length} icon={Icons.layers} color="#6366f1" />
        <StatCard label="Issues This Month" value={issues.length} icon={Icons.alert} color="#f59e0b" />
        <StatCard label="Resolved" value={issues.filter(i => i.status === "Resolved").length} icon={Icons.check} color="#10b981" />
        <StatCard label="Health Score" value={`${calcHealthScore(assets)}%`} icon={Icons.activity} color="#06b6d4" />
      </div>

      {/* REPORT CARDS */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {reports.map(report => (
          <div key={report.id} style={{
            background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14, padding: 24,
            display: "flex", alignItems: "center", gap: 20
          }}>
            <div style={{
              width: 52, height: 52, borderRadius: 12, background: `${report.color}15`,
              border: `1px solid ${report.color}30`, display: "flex", alignItems: "center",
              justifyContent: "center", flexShrink: 0
            }}>
              <Icon path={report.icon} size={24} color={report.color} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9", marginBottom: 4 }}>{report.title}</div>
              <div style={{ fontSize: 13, color: "#64748b" }}>{report.desc}</div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => generateReport(report.id + "_pdf")} style={{
                background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
                color: "#f87171", padding: "8px 16px", borderRadius: 8, cursor: "pointer",
                fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", gap: 6
              }}>
                <Icon path={Icons.download} size={14} color="#f87171" />
                {generating === report.id + "_pdf" ? "Generating..." : "PDF"}
              </button>
              <button onClick={() => generateReport(report.id + "_xlsx")} style={{
                background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)",
                color: "#34d399", padding: "8px 16px", borderRadius: 8, cursor: "pointer",
                fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", gap: 6
              }}>
                <Icon path={Icons.download} size={14} color="#34d399" />
                {generating === report.id + "_xlsx" ? "Generating..." : "Excel"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────────
export default function InfraWatchApp() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null);
  const [activeModule, setActiveModule] = useState("dashboard");
  const [assets, setAssets] = useState(MOCK_ASSETS);
  const [issues, setIssues] = useState(MOCK_ISSUES);
  const [alerts, setAlerts] = useState(MOCK_ALERTS);

  const handleAuth = (userData) => { setUser(userData); setPage("app"); };
  const handleLogout = () => { setUser(null); setPage("landing"); };

  if (page === "landing") return <LandingPage onLogin={() => setPage("auth")} />;
  if (page === "auth") return <AuthPage onAuth={handleAuth} />;

  return (
    <div style={{
      display: "flex", height: "100vh", background: "#030712",
      fontFamily: "'Segoe UI', system-ui, sans-serif", overflow: "hidden"
    }}>
      <Sidebar active={activeModule} setActive={setActiveModule} user={user} onLogout={handleLogout} alerts={alerts} />

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* TOP BAR */}
        <div style={{
          height: 60, background: "#020617", borderBottom: "1px solid #0f172a",
          display: "flex", alignItems: "center", padding: "0 28px",
          justifyContent: "space-between", flexShrink: 0
        }}>
          <div style={{ fontSize: 14, color: "#475569" }}>
            Smart City Infrastructure Platform · <span style={{ color: "#94a3b8" }}>{user?.role}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 6px #10b981" }} />
              <span style={{ fontSize: 12, color: "#64748b" }}>All systems operational</span>
            </div>
            <div style={{ fontSize: 12, color: "#475569" }}>
              {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" })}
            </div>
          </div>
        </div>

        {/* PAGE CONTENT */}
        <div style={{ flex: 1, overflowY: "auto", padding: 28 }}>
          {activeModule === "dashboard" && <Dashboard assets={assets} issues={issues} alerts={alerts} />}
          {activeModule === "map" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", margin: "0 0 4px" }}>Interactive City Map</h2>
                <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>Real-time visualization of all infrastructure assets and reported issues</p>
              </div>
              <LeafletMap assets={assets} issues={issues} />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
                <StatCard label="Assets on Map" value={assets.length} icon={Icons.layers} color="#6366f1" />
                <StatCard label="Critical Zones" value={assets.filter(a => a.condition === "Critical").length} icon={Icons.alert} color="#ef4444" />
                <StatCard label="Active Reports" value={issues.filter(i => i.status !== "Resolved").length} icon={Icons.camera} color="#f59e0b" />
              </div>
            </div>
          )}
          {activeModule === "assets" && <AssetsModule assets={assets} setAssets={setAssets} />}
          {activeModule === "issues" && <IssuesModule issues={issues} setIssues={setIssues} assets={assets} setAlerts={setAlerts} />}
          {activeModule === "ai" && <AIModule />}
          {activeModule === "alerts" && <AlertsModule alerts={alerts} setAlerts={setAlerts} />}
          {activeModule === "maintenance" && <PredictiveModule assets={assets} />}
          {activeModule === "health" && <HealthModule assets={assets} />}
          {activeModule === "reports" && <ReportsModule assets={assets} issues={issues} />}
        </div>
      </div>
    </div>
  );
}
