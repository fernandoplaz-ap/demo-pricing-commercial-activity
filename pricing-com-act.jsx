import { useState } from "react";

const PROPERTY = {
  code: "OP 94657",
  name: "Edificio Conexión",
  address: "San Diego 255, Santiago",
  unit: "Depto. 106, 202B | 1 Estac. | 1 Bod.",
  owner: "Juan Luis Sandoval",
  plan: "Estándar",
  availableDays: 10,
  status: "Lista para arrendar",
  attributes: {
    direccion: "José Domingo Cañas 1980, 7750123 Ñuñoa, Región Metropolitana, Chile",
    tipoPropiedad: "Departamento",
    anoConstruccion: 2009,
    bodegas: 1,
    estacionamientos: 2,
    m2Util: 82,
    m2Total: 91,
    orientacion: "Sur",
    gastosComunes: 171935,
    dormitorios: 2,
    banos: 2,
    serviciosAnexos: "Piscina / Gym / Sala evento / Quincho",
    nPisosEdificio: 14,
    pisoDepto: 3,
    amoblado: "No",
    unidad: 305,
  },
};

const PRICING = {
  published: 230000,
  recommended: 210000,
  discount: { percent: 50, months: 2 },
  guarantee: { months: 1, installments: 3 },
  readjustFrequency: { months: 3, fixedPeriod: 12 },
  attractiveness: "muy poco atractiva",
  competition: "alta competencia",
};

const RENTAL_REQS = {
  rentaMinima: 1000000,
  requiereAval: true,
  complementarRenta: true,
  complementarDetalle: "Hasta con 2 avales",
  aceptaMascotas: false,
};

const ACTIVITY_7 = { visitasAnuncio: 132, interesados: 78, solicitudesVisita: 16, visitasPropiedad: 8, cotizaciones: 67 };
const ACTIVITY_30 = { visitasAnuncio: 487, interesados: 215, solicitudesVisita: 52, visitasPropiedad: 29, cotizaciones: 198 };

const DAILY_ACTIVITY = [
  { date: "26/02", visitasAnuncio: 18, interesados: 10, solicitudesVisita: 2, visitasPropiedad: 1, cotizaciones: 8 },
  { date: "27/02", visitasAnuncio: 22, interesados: 12, solicitudesVisita: 3, visitasPropiedad: 1, cotizaciones: 10, pricingChange: { from: 250000, to: 245000 } },
  { date: "28/02", visitasAnuncio: 15, interesados: 8, solicitudesVisita: 1, visitasPropiedad: 0, cotizaciones: 7 },
  { date: "01/03", visitasAnuncio: 28, interesados: 15, solicitudesVisita: 4, visitasPropiedad: 2, cotizaciones: 14 },
  { date: "02/03", visitasAnuncio: 24, interesados: 13, solicitudesVisita: 3, visitasPropiedad: 2, cotizaciones: 12, pricingChange: { from: 245000, to: 238000 } },
  { date: "03/03", visitasAnuncio: 31, interesados: 18, solicitudesVisita: 5, visitasPropiedad: 3, cotizaciones: 16 },
  { date: "04/03", visitasAnuncio: 12, interesados: 6, solicitudesVisita: 1, visitasPropiedad: 0, cotizaciones: 5 },
];

const BUILDING_COMPETITORS = [
  { unit: "1504", rooms: 2, baths: 2, price: 235000, days: 15, status: "Vacante" },
  { unit: "802", rooms: 2, baths: 1, price: 215000, days: 8, status: "Vacante" },
  { unit: "2105", rooms: 2, baths: 2, price: 240000, days: 22, status: "Vacante" },
];

const MARKET_COMPETITORS = [
  { source: "Portal Inmobiliario", type: "Depto", rooms: 2, baths: 2, m2: 85, price: 245000, distance: "250m" },
  { source: "Yapo.cl", type: "Depto", rooms: 2, baths: 2, m2: 81, price: 225000, distance: "400m" },
  { source: "Portal Inmobiliario", type: "Depto", rooms: 2, baths: 1, m2: 78, price: 205000, distance: "150m" },
];

const RENTED_PROPERTIES = [
  { unit: "1203", rooms: 2, baths: 2, price: 225000, date: "15/02/2025" },
  { unit: "504", rooms: 2, baths: 2, price: 230000, date: "01/02/2025" },
  { unit: "907", rooms: 2, baths: 2, price: 220000, date: "20/01/2025" },
];

const PRICE_HISTORY = [
  { date: "01/01/2025", price: 250000, change: null },
  { date: "15/02/2025", price: 245000, change: -2.0 },
  { date: "01/04/2025", price: 238000, change: -2.9 },
  { date: "15/05/2025", price: 230000, change: -3.4 },
];

const PRICING_BREAKDOWN = [
  { label: "base", value: 344300, type: "total" },
  { label: "bodegas", value: 400, type: "increase" },
  { label: "amoblado", value: 0, type: "increase" },
  { label: "estacionamientos", value: 0, type: "increase" },
  { label: "sector", value: -9700, type: "decrease" },
  { label: "tipologia", value: -24700, type: "decrease" },
  { label: "m2", value: -52000, type: "decrease" },
  { label: "Total", value: 258300, type: "total" },
];

const HISTORICAL_VALUATION = [
  { year: "2022", value: 21.77 },
  { year: "2023", value: 21.89 },
  { year: "2024", value: 21.61 },
  { year: "2025", value: 22.16 },
  { year: "2026", value: 22.58 },
];

const PRICE_RANGES = { min: 185000, avg: 215000, max: 260000, current: 230000 };

const SUB_TABS = [
  { id: "actividad", label: "Actividad comercial", icon: "\u{1F4CA}" },
  { id: "mercado", label: "Mercado y competencia", icon: "\u{1F3D8}\uFE0F" },
  { id: "inteligencia", label: "Inteligencia de precio", icon: "\u{1F9E0}" },
];

const fmt = (n) => "$" + n.toLocaleString("es-CL");

const IconHome = () => <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" /></svg>;
const IconChart = () => <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6m6 0h6m-6 0V9a2 2 0 012-2h2a2 2 0 012 2v10m6 0v-4a2 2 0 00-2-2h-2a2 2 0 00-2 2v4" /></svg>;
const IconClock = () => <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const IconX = () => <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>;
const IconInfo = () => <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path strokeLinecap="round" d="M12 16v-4m0-4h.01" /></svg>;
const IconEye = () => <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const IconUsers = () => <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>;
const IconCalendar = () => <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>;
const IconDoor = () => <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" /></svg>;
const IconDoc = () => <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>;
const IconCheck = () => <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#059669" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>;
const IconXSmall = () => <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#dc2626" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>;

function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(15,23,42,0.45)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", animation: "fadeIn .2s ease" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 14, width: "92%", maxWidth: 560, boxShadow: "0 25px 60px rgba(0,0,0,.18)", animation: "slideUp .25s ease", overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 24px", borderBottom: "1px solid #e8ecf1" }}>
          <span style={{ fontWeight: 700, fontSize: 16, color: "#1a2332", fontFamily: "'DM Sans', sans-serif" }}>{title}</span>
          <button onClick={onClose} style={{ background: "#f1f5f9", border: "none", borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#64748b" }}><IconX /></button>
        </div>
        <div style={{ padding: "20px 24px" }}>{children}</div>
      </div>
    </div>
  );
}

function StatCard({ icon, value, label, color }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{ flex: 1, minWidth: 130, background: "#fff", borderRadius: 12, padding: "20px 16px", textAlign: "center", border: `1px solid ${hovered ? color : "#e8ecf1"}`, boxShadow: hovered ? `0 4px 16px ${color}18` : "none", transition: "all .2s" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 10, color, opacity: 0.8 }}>{icon}</div>
      <div style={{ fontSize: 28, fontWeight: 800, color: "#1a2332", fontFamily: "'DM Sans', sans-serif", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 12, color: "#64748b", marginTop: 6, lineHeight: 1.3, fontFamily: "'DM Sans', sans-serif" }}>{label}</div>
    </div>
  );
}

function PriceRangeChart({ ranges }) {
  const { min, avg, max, current } = ranges;
  const spread = max - min;
  const avgPos = ((avg - min) / spread) * 100;
  const curPos = ((current - min) / spread) * 100;
  return (
    <div style={{ padding: "8px 0" }}>
      <div style={{ position: "relative", height: 44, marginBottom: 32 }}>
        <div style={{ position: "absolute", top: 18, left: 0, right: 0, height: 8, borderRadius: 4, background: "linear-gradient(90deg, #22c55e, #eab308, #ef4444)", opacity: 0.7 }} />
        <div style={{ position: "absolute", left: 0, top: 32, fontSize: 11, color: "#22c55e", fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>{fmt(min)}<div style={{ fontSize: 10, fontWeight: 500, color: "#94a3b8" }}>Mínimo</div></div>
        <div style={{ position: "absolute", left: `${avgPos}%`, top: 10, transform: "translateX(-50%)" }}><div style={{ width: 3, height: 24, background: "#64748b", borderRadius: 2, margin: "0 auto" }} /><div style={{ fontSize: 11, color: "#475569", fontWeight: 700, textAlign: "center", marginTop: 4, fontFamily: "'DM Sans', sans-serif" }}>{fmt(avg)}<div style={{ fontSize: 10, fontWeight: 500, color: "#94a3b8" }}>Promedio</div></div></div>
        <div style={{ position: "absolute", left: `${curPos}%`, top: -2, transform: "translateX(-50%)" }}><div style={{ background: "#2563eb", color: "#fff", fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 6, whiteSpace: "nowrap", fontFamily: "'DM Sans', sans-serif" }}>{fmt(current)}</div><div style={{ width: 0, height: 0, borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: "5px solid #2563eb", margin: "0 auto" }} /></div>
        <div style={{ position: "absolute", right: 0, top: 32, fontSize: 11, color: "#ef4444", fontWeight: 700, textAlign: "right", fontFamily: "'DM Sans', sans-serif" }}>{fmt(max)}<div style={{ fontSize: 10, fontWeight: 500, color: "#94a3b8" }}>Máximo</div></div>
      </div>
    </div>
  );
}

function AttrItem({ label, value }) {
  return (
    <div style={{ padding: "8px 0" }}>
      <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 500, marginBottom: 2, textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</div>
      <div style={{ fontSize: 14, color: "#1a2332", fontWeight: 600 }}>{value}</div>
    </div>
  );
}

function BoolBadge({ value, detail }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ width: 22, height: 22, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", background: value ? "#ecfdf5" : "#fef2f2" }}>
        {value ? <IconCheck /> : <IconXSmall />}
      </div>
      <span style={{ fontSize: 14, fontWeight: 600, color: "#1a2332" }}>{value ? "Sí" : "No"}</span>
      {detail && <span style={{ fontSize: 12, color: "#94a3b8", fontWeight: 500 }}>({detail})</span>}
    </div>
  );
}

function ReqItem({ label, children }) {
  return (
    <div style={{ flex: "1 1 200px", padding: "12px 0" }}>
      <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 500, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</div>
      {children}
    </div>
  );
}

function ActivityChart({ data }) {
  const [tooltip, setTooltip] = useState(null);
  const width = 800;
  const height = 240;
  const padding = 40;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const metrics = [
    { key: "visitasAnuncio", label: "Visitas anuncio", color: "#2563eb" },
    { key: "interesados", label: "Interesados", color: "#7c3aed" },
    { key: "solicitudesVisita", label: "Sol. Visita", color: "#0891b2" },
    { key: "visitasPropiedad", label: "Visitas Prop.", color: "#059669" },
    { key: "cotizaciones", label: "Cotizaciones", color: "#d97706" },
  ];

  const maxValue = Math.max(...data.flatMap(d => metrics.map(m => d[m.key]))) || 1;
  const getX = (i) => padding + (i * (chartWidth / (data.length - 1)));
  const getY = (v) => height - padding - (v / maxValue * chartHeight);

  return (
    <div style={{ width: "100%", overflowX: "auto", background: "#fff", borderRadius: 12, border: "1px solid #e8ecf1", padding: 24, marginBottom: 24, position: "relative" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginBottom: 20, justifyContent: "center" }}>
        {metrics.map(m => (
          <div key={m.key} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 600, color: "#64748b", fontFamily: "'DM Sans', sans-serif" }}>
            <div style={{ width: 10, height: 3, background: m.color, borderRadius: 2 }} /> {m.label}
          </div>
        ))}
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", height: "auto", overflow: "visible" }}>
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map(p => (
          <line key={p} x1={padding} y1={getY(maxValue * p)} x2={width - padding} y2={getY(maxValue * p)} stroke="#f1f5f9" strokeWidth="1" />
        ))}
        {/* Lines */}
        {metrics.map(m => (
          <polyline
            key={m.key}
            fill="none"
            stroke={m.color}
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            points={data.map((d, i) => `${getX(i)},${getY(d[m.key])}`).join(" ")}
            style={{ transition: "all 0.3s ease" }}
          />
        ))}
        {/* Data Points */}
        {metrics.map(m => data.map((d, i) => (
          <circle key={`${m.key}-${i}`} cx={getX(i)} cy={getY(d[m.key])} r="3.5" fill="#fff" stroke={m.color} strokeWidth="2" />
        )))}
        {/* X axis Markers (Pricing changes) */}
        {data.map((d, i) => d.pricingChange && (
          <g key={`marker-${i}`}>
            <circle
              cx={getX(i)}
              cy={height - padding}
              r="6"
              fill="#2563eb"
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setTooltip({
                x: getX(i),
                y: height - padding,
                text: `Pricing change from ${fmt(d.pricingChange.from)} to ${fmt(d.pricingChange.to)}`
              })}
              onMouseLeave={() => setTooltip(null)}
            />
            <circle
              cx={getX(i)}
              cy={height - padding}
              r="10"
              fill="#2563eb"
              fillOpacity="0.2"
              pointerEvents="none"
            />
          </g>
        ))}
        {/* Labels X */}
        {data.map((d, i) => (
          <text key={i} x={getX(i)} y={height - 10} fontSize="10" fontWeight="600" fill="#94a3b8" textAnchor="middle" fontFamily="'DM Sans', sans-serif">{d.date}</text>
        ))}
      </svg>
      {tooltip && (
        <div style={{
          position: "absolute",
          left: `${(tooltip.x / width) * 100}%`,
          top: `${(tooltip.y / height) * 100 - 15}%`,
          transform: "translate(-50%, -100%)",
          background: "#1e293b",
          color: "#fff",
          padding: "6px 12px",
          borderRadius: "6px",
          fontSize: "12px",
          fontWeight: "600",
          pointerEvents: "none",
          zIndex: 10,
          whiteSpace: "nowrap",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        }}>
          {tooltip.text}
          <div style={{
            position: "absolute",
            left: "50%",
            bottom: "-5px",
            transform: "translateX(-50%)",
            width: 0,
            height: 0,
            borderLeft: "6px solid transparent",
            borderRight: "6px solid transparent",
            borderTop: "6px solid #1e293b"
          }} />
        </div>
      )}
    </div>
  );
}

function PriceHistogram() {
  const bars = [15, 25, 45, 60, 40, 20];
  const labels = ["$240.000", "$270.000", "$300.000 +"];
  const currentPrice = 305000;
  const marketPrice = 285000;

  return (
    <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e8ecf1", padding: 32, marginBottom: 32, position: "relative" }}>
      <div style={{ display: "flex", gap: 40, marginBottom: 40 }}>
        <div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#1a2332" }}>{fmt(marketPrice)}</div>
          <div style={{ fontSize: 13, color: "#94a3b8", fontWeight: 500 }}>Precio de mercado</div>
        </div>
        <div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#f87171" }}>{fmt(currentPrice)}</div>
          <div style={{ fontSize: 13, color: "#94a3b8", fontWeight: 500 }}>Precio publicado</div>
        </div>
      </div>

      <div style={{ position: "relative", height: 160, display: "flex", alignItems: "flex-end", gap: 12, paddingBottom: 40 }}>
        {/* The Bars */}
        {bars.map((h, i) => (
          <div key={i} style={{
            flex: 1,
            height: `${h}%`,
            background: i === 3 ? "#2563eb" : "#e2e8f0",
            borderRadius: "6px 6px 2px 2px",
            transition: "all 0.3s ease"
          }} />
        ))}

        {/* Indicator Line */}
        <div style={{
          position: "absolute",
          right: "15%",
          top: 0,
          bottom: 35,
          width: 2,
          background: "#2563eb",
          zIndex: 2
        }}>
          <div style={{
            position: "absolute",
            top: -10,
            left: "50%",
            transform: "translateX(-50%)",
            background: "#2563eb",
            color: "#fff",
            padding: "4px 8px",
            borderRadius: 6,
            fontSize: 12,
            fontWeight: 700,
            whiteSpace: "nowrap"
          }}>{fmt(currentPrice)}</div>
        </div>

        {/* X Axis Line */}
        <div style={{ position: "absolute", bottom: 35, left: 0, right: 0, height: 1, background: "#cbd5e1" }} />

        {/* X Axis ticks and labels */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, display: "flex", justifyContent: "space-between", padding: "0 10%" }}>
          {labels.map((l, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ width: 1, height: 8, background: "#64748b", margin: "0 auto 8px" }} />
              <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MarketTable({ title, subtitle, data, columns, icon }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
        {icon && <div style={{ fontSize: 20 }}>{icon}</div>}
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#1a2332" }}>{title}</div>
          {subtitle && <div style={{ fontSize: 12, color: "#94a3b8" }}>{subtitle}</div>}
        </div>
      </div>
      <div style={{ overflowX: "auto", background: "#fff", borderRadius: 12, border: "1px solid #e8ecf1" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #e8ecf1", background: "#f8fafc" }}>
              {columns.map(col => (
                <th key={col.key} style={{ textAlign: col.align || "left", padding: "12px 16px", fontSize: 11, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px" }}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}>
                {columns.map(col => (
                  <td key={col.key} style={{ padding: "12px 16px", textAlign: col.align || "left", color: "#475569", fontWeight: col.bold ? 700 : 500 }}>
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function WaterfallChart({ data }) {
  const width = 800;
  const height = 400;
  const padding = 60;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const maxValue = 360000;
  const scale = chartHeight / maxValue;

  let currentYValue = 0;

  return (
    <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e8ecf1", padding: 32, marginBottom: 32 }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: "#1a2332", marginBottom: 4 }}>Evolución Pricing UF/M2</div>
        <div style={{ fontSize: 13, color: "#64748b" }}>Explicación Pricing (Base = 1D1B Santiago)</div>
      </div>

      <div style={{ display: "flex", gap: 16, marginBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, color: "#64748b" }}>
          <div style={{ width: 12, height: 12, borderRadius: "2px", background: "#22c55e" }} /> Increase
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, color: "#64748b" }}>
          <div style={{ width: 12, height: 12, borderRadius: "2px", background: "#ef4444" }} /> Decrease
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, color: "#64748b" }}>
          <div style={{ width: 12, height: 12, borderRadius: "2px", background: "#3b82f6" }} /> Total
        </div>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", height: "auto", overflow: "visible" }}>
        {[0, 100000, 200000, 300000].map(val => (
          <g key={val}>
            <line x1={padding} y1={height - padding - (val * scale)} x2={width - padding} y2={height - padding - (val * scale)} stroke="#f1f5f9" />
            <text x={padding - 10} y={height - padding - (val * scale)} fontSize="10" textAnchor="end" alignmentBaseline="middle" fill="#94a3b8" fontWeight="600">{fmt(val)}</text>
          </g>
        ))}

        {data.map((d, i) => {
          const barWidth = (chartWidth / data.length) - 15;
          const x = padding + (i * (chartWidth / data.length));

          let y, h, color;

          if (d.type === 'total') {
            h = d.value * scale;
            y = height - padding - h;
            color = d.label === 'base' ? "#22c55e" : "#3b82f6";
            if (d.label === 'base') currentYValue = d.value;
          } else {
            h = Math.abs(d.value) * scale || 2;
            if (d.value >= 0) {
              y = height - padding - (currentYValue + d.value) * scale;
              currentYValue += d.value;
              color = "#22c55e";
            } else {
              y = height - padding - currentYValue * scale;
              currentYValue += d.value;
              color = "#ef4444";
            }
          }

          return (
            <g key={i}>
              <rect x={x} y={y} width={barWidth} height={h} fill={color} rx="2" />
              <text x={x + barWidth / 2} y={y - 12} fontSize="10" fontWeight="700" textAnchor="middle" fill={d.type === 'total' ? "#64748b" : (d.value >= 0 ? "#059669" : "#dc2626")}>
                {d.value === 0 ? "$0" : (d.value < 0 ? `(${fmt(Math.abs(d.value))})` : fmt(d.value))}
              </text>
              <text x={x + barWidth / 2} y={height - padding + 20} fontSize="10" fontWeight="600" textAnchor="middle" fill="#94a3b8" fontFamily="'DM Sans', sans-serif">{d.label}</text>
              {i < data.length - 1 && (
                <line
                  x1={x + barWidth}
                  y1={d.type === 'total' ? y : (d.value >= 0 ? y : y + h)}
                  x2={x + (chartWidth / data.length)}
                  y2={d.type === 'total' ? y : (d.value >= 0 ? y : y + h)}
                  stroke="#cbd5e1"
                  strokeDasharray="3,3"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function PriceEvolutionChart({ data }) {
  const width = 600;
  const height = 240;
  const padding = 40;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const minVal = 0;
  const maxVal = 25;

  const getX = (i) => padding + (i * (chartWidth / (data.length - 1)));
  const getY = (v) => height - padding - ((v - minVal) / (maxVal - minVal) * chartHeight);

  return (
    <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e8ecf1", padding: 24 }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: "#475569" }}>Tasación HousePricing Arriendo [UF]</div>
        <div style={{ fontSize: 13, color: "#94a3b8" }}>Últimos 4 años</div>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", height: "auto" }}>
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#1a2332" strokeWidth="1.5" />
        <line x1={padding} y1={height - padding} x2={width - padding / 2} y2={height - padding} stroke="#1a2332" strokeWidth="1.5" />

        {[0, 5, 10, 15, 20, 25].map(v => (
          <g key={v}>
            <text x={padding - 10} y={getY(v)} fontSize="10" textAnchor="end" alignmentBaseline="middle" fill="#475569" fontWeight="600">{v}</text>
            <line x1={padding - 4} y1={getY(v)} x2={padding} y2={getY(v)} stroke="#1a2332" />
          </g>
        ))}

        <polyline
          fill="none"
          stroke="#4d8b81"
          strokeWidth="2.5"
          points={data.map((d, i) => `${getX(i)},${getY(d.value)}`).join(" ")}
        />

        {data.map((d, i) => (
          <g key={i}>
            <circle cx={getX(i)} cy={getY(d.value)} r="4" fill="#4d8b81" />
            <text x={getX(i)} y={getY(d.value) + 20} fontSize="12" fontWeight="800" textAnchor="middle" fill="#4d8b81">{d.value.toLocaleString('es-CL')}</text>
            <text x={getX(i)} y={height - padding + 20} fontSize="11" fontWeight="600" textAnchor="middle" fill="#1a2332">{d.year}</text>
            <line x1={getX(i)} y1={height - padding} x2={getX(i)} y2={height - padding + 4} stroke="#1a2332" />
          </g>
        ))}
      </svg>
    </div>
  );
}



export default function AssetplanModule() {
  const [activityPeriod, setActivityPeriod] = useState("7");
  const [showHistory, setShowHistory] = useState(false);
  const [showPriceRange, setShowPriceRange] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState("actividad");

  const activity = activityPeriod === "7" ? ACTIVITY_7 : ACTIVITY_30;
  const p = PROPERTY;
  const pr = PRICING;
  const rr = RENTAL_REQS;

  return (
    <div style={{ minHeight: "100vh", background: "#f4f6f9", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&display=swap');
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(16px) } to { opacity: 1; transform: translateY(0) } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>

      <div style={{ padding: "24px 32px", maxWidth: 1200, margin: "0 auto" }}>
        {/* Header - Ahora como tarjeta */}
        <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #e8ecf1", padding: "24px 28px", marginBottom: 20, boxShadow: "0 1px 3px rgba(0,0,0,.04)", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg, #2563eb, #1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", flexShrink: 0 }}><IconHome /></div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#2563eb", background: "#eff6ff", padding: "2px 8px", borderRadius: 4 }}>{p.code}</span>
              <span style={{ fontSize: 17, fontWeight: 800, color: "#1a2332" }}>{p.unit}</span>
            </div>
            <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>Días vacantes: {p.availableDays}</div>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", flexWrap: "wrap", gap: 20, fontSize: 13, justifyContent: "flex-end" }}>
            <div><span style={{ color: "#94a3b8" }}>Propietario: </span><span style={{ fontWeight: 600, color: "#1a2332" }}>{p.owner}</span></div>
            <div><span style={{ color: "#94a3b8" }}>Plan: </span><span style={{ fontWeight: 600, color: "#1a2332" }}>{p.plan}</span></div>
            <div style={{ padding: "5px 14px", borderRadius: 20, background: "#ecfdf5", color: "#059669", fontWeight: 700, fontSize: 12 }}>{p.status}</div>
          </div>
        </div>

        {/* ═══ 1. Datos de la propiedad ═══ */}
        <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #e8ecf1", padding: "24px 28px", marginBottom: 20, boxShadow: "0 1px 3px rgba(0,0,0,.04)" }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#1a2332", marginBottom: 4 }}>Datos de la propiedad</div>
          <div style={{ fontSize: 13, color: "#64748b", marginBottom: 18 }}>{p.attributes.direccion}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "4px 32px", borderTop: "1px solid #f1f5f9", paddingTop: 14 }}>
            <AttrItem label="Edificio" value={p.name} />
            <AttrItem label="Tipo de propiedad" value={p.attributes.tipoPropiedad} />
            <AttrItem label="Año construcción" value={p.attributes.anoConstruccion} />
            <AttrItem label="Bodegas" value={p.attributes.bodegas} />
            <AttrItem label="Estacionamientos" value={p.attributes.estacionamientos} />
            <AttrItem label="M² útil" value={p.attributes.m2Util} />
            <AttrItem label="M² total" value={p.attributes.m2Total} />
            <AttrItem label="Orientación" value={p.attributes.orientacion} />
            <AttrItem label="Dormitorios" value={p.attributes.dormitorios} />
            <AttrItem label="Baños" value={p.attributes.banos} />
            <AttrItem label="N° pisos edificio" value={p.attributes.nPisosEdificio} />
            <AttrItem label="Piso depto" value={p.attributes.pisoDepto} />
            <AttrItem label="Amoblado" value={p.attributes.amoblado} />
            <AttrItem label="Unidad" value={p.attributes.unidad} />
            <div style={{ gridColumn: "1 / -1" }}><AttrItem label="Servicios anexos" value={p.attributes.serviciosAnexos} /></div>
          </div>
        </div>

        {/* ═══ 2. Precio y condiciones comerciales ═══ */}
        <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #e8ecf1", padding: "24px 28px", marginBottom: 20, boxShadow: "0 1px 3px rgba(0,0,0,.04)" }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#1a2332", marginBottom: 20 }}>Precio y condiciones comerciales</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
            <div style={{ flex: "1 1 180px" }}>
              <div style={{ fontSize: 12, color: "#94a3b8", fontWeight: 500, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Precio publicado</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: "#1a2332" }}>{fmt(pr.published)}</div>
                <span style={{ fontSize: 11, fontWeight: 700, padding: "2px 6px", borderRadius: 4, background: "#fef2f2", color: "#dc2626" }}>+{Math.round(((pr.published - pr.recommended) / pr.recommended) * 100)}%</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
                <button onClick={() => setShowHistory(true)} style={{ background: "none", border: "none", color: "#2563eb", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "'DM Sans', sans-serif", padding: 0 }}><IconClock /> Ver historial de cambios</button>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
                <span style={{ fontSize: 13, color: "#64748b" }}>Recomendado:</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#475569" }}>{fmt(pr.recommended)}</span>
              </div>
              {/* <div style={{ marginTop: 6 }}>
                <a href="#" style={{ fontSize: 12, color: "#2563eb", textDecoration: "underline", fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>¿Cómo lo calculamos?</a>
              </div> */}
            </div>
            <div style={{ width: 1, background: "#e8ecf1", alignSelf: "stretch", minHeight: 60 }} />
            <div style={{ flex: "1 1 110px" }}>
              <div style={{ fontSize: 12, color: "#94a3b8", fontWeight: 500, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Gastos Comunes</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#1a2332" }}>{fmt(p.attributes.gastosComunes)}</div>
            </div>
            <div style={{ width: 1, background: "#e8ecf1", alignSelf: "stretch", minHeight: 60 }} />
            <div style={{ flex: "1 1 110px" }}>
              <div style={{ fontSize: 12, color: "#94a3b8", fontWeight: 500, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Descuento</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#26dc90ff" }}>{pr.discount.percent}% OFF</div>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>por {pr.discount.months} meses</div>
            </div>
            <div style={{ width: 1, background: "#e8ecf1", alignSelf: "stretch", minHeight: 60 }} />
            <div style={{ flex: "1 1 110px" }}>
              <div style={{ fontSize: 12, color: "#94a3b8", fontWeight: 500, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Garantía</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#1a2332" }}>{pr.guarantee.months} mes</div>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>Cuotas garantía: {pr.guarantee.installments}</div>
            </div>
            <div style={{ width: 1, background: "#e8ecf1", alignSelf: "stretch", minHeight: 60 }} />
            <div style={{ flex: "1 1 120px" }}>
              <div style={{ fontSize: 12, color: "#94a3b8", fontWeight: 500, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Frecuencia reajuste</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#1a2332" }}>{pr.readjustFrequency.months} meses</div>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>Período precio fijo: {pr.readjustFrequency.fixedPeriod} meses</div>
            </div>
            <div style={{ width: 1, background: "#e8ecf1", alignSelf: "stretch", minHeight: 60 }} />
            <div style={{ flex: "1 1 110px" }}>
              <div style={{ fontSize: 12, color: "#94a3b8", fontWeight: 500, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Acepta mascotas</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#1a2332" }}>{rr.aceptaMascotas ? "Sí" : "No"}</div>
            </div>
          </div>
        </div>

        {/* ═══ 3. Requisitos de arriendo ═══ */}
        <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #e8ecf1", padding: "24px 28px", marginBottom: 20, boxShadow: "0 1px 3px rgba(0,0,0,.04)" }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#1a2332", marginBottom: 18 }}>Requisitos de arriendo</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 48px" }}>
            <ReqItem label="Renta mínima exigida">
              <div style={{ fontSize: 20, fontWeight: 800, color: "#1a2332" }}>{fmt(rr.rentaMinima)}</div>
            </ReqItem>
            <ReqItem label="Requiere aval">
              <BoolBadge value={rr.requiereAval} />
            </ReqItem>
            <ReqItem label="Se puede complementar renta">
              <BoolBadge value={rr.complementarRenta} detail={rr.complementarDetalle} />
            </ReqItem>
          </div>
        </div>

        {/* ═══ 4. Resumen de actividad ═══ */}
        <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #e8ecf1", padding: "24px 28px", marginBottom: 28, boxShadow: "0 1px 3px rgba(0,0,0,.04)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#1a2332" }}>Resumen de la actividad</div>
              <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>Últimos {activityPeriod} días</div>
            </div>
            <div style={{ display: "flex", background: "#f1f5f9", borderRadius: 10, padding: 3 }}>
              {["7", "30"].map(v => (
                <button key={v} onClick={() => setActivityPeriod(v)} style={{ padding: "7px 18px", fontSize: 13, fontWeight: 600, border: "none", borderRadius: 8, cursor: "pointer", background: activityPeriod === v ? "#fff" : "transparent", color: activityPeriod === v ? "#1a2332" : "#94a3b8", boxShadow: activityPeriod === v ? "0 1px 4px rgba(0,0,0,.08)" : "none", transition: "all .15s", fontFamily: "'DM Sans', sans-serif" }}>{v} días</button>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <StatCard icon={<IconEye />} value={activity.visitasAnuncio} label="Visitas anuncio Portal Inmobiliario" color="#2563eb" />
            <StatCard icon={<IconUsers />} value={activity.interesados} label="Interesados en arrendar" color="#7c3aed" />
            <StatCard icon={<IconCalendar />} value={activity.solicitudesVisita} label="Solicitudes de visita" color="#0891b2" />
            <StatCard icon={<IconDoor />} value={activity.visitasPropiedad} label="Visitas a la propiedad" color="#059669" />
            <StatCard icon={<IconDoc />} value={activity.cotizaciones} label="Cotizaciones" color="#d97706" />
          </div>
        </div>

        {/* ═══ SUB-TABS ═══ */}
        <div style={{ display: "flex", gap: 0 }}>
          {SUB_TABS.map((t, i) => {
            const isActive = activeSubTab === t.id;
            return (
              <button key={t.id} onClick={() => setActiveSubTab(t.id)} style={{
                padding: "12px 24px", fontSize: 14, fontWeight: 600, cursor: "pointer",
                border: "1px solid #e8ecf1",
                borderBottom: isActive ? "1px solid #fff" : "1px solid #e8ecf1",
                borderRadius: "12px 12px 0 0",
                background: isActive ? "#fff" : "#edf0f4",
                color: isActive ? "#2563eb" : "#64748b",
                position: "relative", zIndex: isActive ? 2 : 1,
                marginBottom: -1,
                marginRight: i < SUB_TABS.length - 1 ? -1 : 0,
                transition: "all .15s", fontFamily: "'DM Sans', sans-serif",
              }}>{t.label}</button>
            );
          })}
        </div>

        <div style={{ background: "#fff", borderRadius: "0 14px 14px 14px", border: "1px solid #e8ecf1", borderTopLeftRadius: activeSubTab === "actividad" ? 0 : 14, padding: "52px 28px", textAlign: "center", boxShadow: "0 1px 3px rgba(0,0,0,.04)", animation: "fadeIn .25s ease" }}>
          {activeSubTab === "actividad" && (
            <div style={{ textAlign: "left" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                <div style={{ fontSize: 24 }}>{SUB_TABS[0].icon}</div>
                <div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: "#1a2332" }}>Actividad comercial</div>
                  <div style={{ fontSize: 13, color: "#94a3b8" }}>Visualización diaria detallada de los últimos 7 días.</div>
                </div>
              </div>

              <ActivityChart data={DAILY_ACTIVITY} />

              <div style={{ overflowX: "auto", background: "#fff", borderRadius: 12, border: "1px solid #e8ecf1", boxShadow: "0 1px 3px rgba(0,0,0,.04)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid #e8ecf1", background: "#f8fafc" }}>
                      <th style={{ textAlign: "left", padding: "14px 20px", fontSize: 11, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px" }}>Fecha</th>
                      <th style={{ textAlign: "center", padding: "14px 20px", fontSize: 11, color: "#2563eb", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px" }}>Visitas Portal</th>
                      <th style={{ textAlign: "center", padding: "14px 20px", fontSize: 11, color: "#7c3aed", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px" }}>Interesados</th>
                      <th style={{ textAlign: "center", padding: "14px 20px", fontSize: 11, color: "#0891b2", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px" }}>Sol. Visita</th>
                      <th style={{ textAlign: "center", padding: "14px 20px", fontSize: 11, color: "#059669", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px" }}>Visitas Prop.</th>
                      <th style={{ textAlign: "center", padding: "14px 20px", fontSize: 11, color: "#d97706", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px" }}>Cotizaciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DAILY_ACTIVITY.slice().reverse().map((row, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid #f1f5f9", transition: "background 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.background = "#f8fafc"} onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
                        <td style={{ padding: "14px 20px", color: "#475569", fontWeight: 700 }}>{row.date}</td>
                        <td style={{ padding: "14px 20px", textAlign: "center", color: "#1a2332", fontWeight: 600 }}>{row.visitasAnuncio}</td>
                        <td style={{ padding: "14px 20px", textAlign: "center", color: "#1a2332", fontWeight: 600 }}>{row.interesados}</td>
                        <td style={{ padding: "14px 20px", textAlign: "center", color: "#1a2332", fontWeight: 600 }}>{row.solicitudesVisita}</td>
                        <td style={{ padding: "14px 20px", textAlign: "center", color: "#1a2332", fontWeight: 600 }}>{row.visitasPropiedad}</td>
                        <td style={{ padding: "14px 20px", textAlign: "center", color: "#1a2332", fontWeight: 600 }}>{row.cotizaciones}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {activeSubTab === "mercado" && (
            <div style={{ textAlign: "left" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                <div style={{ fontSize: 24 }}>{SUB_TABS[1].icon}</div>
                <div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: "#1a2332" }}>Mercado y competencia</div>
                  <div style={{ fontSize: 13, color: "#94a3b8" }}>Análisis de precios y oferta en el edificio y zona circundante.</div>
                </div>
              </div>

              <PriceHistogram />

              <MarketTable
                title="Competencia en el edificio (Vacantes)"
                subtitle="Propiedades similares gestionadas por Assetplan"
                icon="🏢"
                data={BUILDING_COMPETITORS}
                columns={[
                  { key: "unit", label: "Unidad", bold: true },
                  { key: "rooms", label: "Dorm.", align: "center" },
                  { key: "baths", label: "Baños", align: "center" },
                  { key: "price", label: "Precio", render: (v) => fmt(v), bold: true },
                  { key: "days", label: "Días vacante", align: "center" },
                  { key: "status", label: "Estado", render: (v) => <span style={{ color: "#059669", fontWeight: 700 }}>{v}</span> }
                ]}
              />

              <MarketTable
                title="Competencia en la zona (Vacantes)"
                subtitle="Información obtenida de portales externos"
                icon="🌐"
                data={MARKET_COMPETITORS}
                columns={[
                  { key: "source", label: "Fuente", bold: true },
                  { key: "type", label: "Tipo" },
                  { key: "rooms", label: "Dorm.", align: "center" },
                  { key: "baths", label: "Baños", align: "center" },
                  { key: "price", label: "Precio", render: (v) => fmt(v), bold: true },
                  { key: "distance", label: "Distancia", align: "center" },
                  { key: "ver", label: "Enlace", align: "right", render: () => <a href="#" onClick={(e) => e.preventDefault()} style={{ color: "#2563eb", fontWeight: 700, textDecoration: "none", fontSize: 11, background: "#eff6ff", padding: "4px 10px", borderRadius: 6 }}>Ver anuncio</a> }
                ]}
              />

              <MarketTable
                title="Propiedades arrendadas en el edificio"
                subtitle="Últimos contratos cerrados por Assetplan"
                icon="🔑"
                data={RENTED_PROPERTIES}
                columns={[
                  { key: "unit", label: "Unidad", bold: true },
                  { key: "rooms", label: "Dorm.", align: "center" },
                  { key: "baths", label: "Baños", align: "center" },
                  { key: "price", label: "Precio arriendo", render: (v) => fmt(v), bold: true },
                  { key: "date", label: "Fecha arriendo", align: "right" }
                ]}
              />
            </div>
          )}
          {activeSubTab === "inteligencia" && (
            <div style={{ textAlign: "left" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                <div style={{ fontSize: 24 }}>{SUB_TABS[2].icon}</div>
                <div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: "#1a2332" }}>Inteligencia de precio</div>
                  <div style={{ fontSize: 13, color: "#94a3b8" }}>Analítica avanzada y proyecciones de rentabilidad.</div>
                </div>
              </div>

              <WaterfallChart data={PRICING_BREAKDOWN} />

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 32 }}>
                <div>
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#1a2332", marginBottom: 12 }}>Resumen del Mercado</div>
                    <div style={{ background: "#f8fafc", borderRadius: 12, border: "1px solid #e8ecf1", overflow: "hidden" }}>
                      {[
                        { label: "Precio promedio zona", value: 215000 },
                        { label: "Mínimo observado", value: 185000 },
                        { label: "Máximo observado", value: 260000 },
                        { label: "Rédito estimado", value: "4.8%" },
                      ].map((item, i) => (
                        <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "12px 16px", borderBottom: i < 3 ? "1px solid #e8ecf1" : "none" }}>
                          <span style={{ fontSize: 13, color: "#64748b", fontWeight: 500 }}>{item.label}</span>
                          <span style={{ fontSize: 13, color: "#1a2332", fontWeight: 700 }}>{typeof item.value === 'number' ? fmt(item.value) : item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#1a2332", marginBottom: 12 }}>Relación Precio vs Tiempo de Vacancia</div>
                    <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e8ecf1", overflow: "hidden" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                        <thead>
                          <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e8ecf1" }}>
                            <th style={{ textAlign: "left", padding: "10px 16px", fontSize: 11, color: "#94a3b8", fontWeight: 700 }}>PRECIO SUGERIDO</th>
                            <th style={{ textAlign: "right", padding: "10px 16px", fontSize: 11, color: "#94a3b8", fontWeight: 700 }}>TIEMPO ESTIMADO</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { price: 210000, time: "5-10 días" },
                            { price: 230000, time: "15-20 días" },
                            { price: 250000, time: "30+ días" },
                          ].map((row, i) => (
                            <tr key={i} style={{ borderBottom: i < 2 ? "1px solid #f1f5f9" : "none" }}>
                              <td style={{ padding: "10px 16px", fontWeight: 700, color: "#1a2332" }}>{fmt(row.price)}</td>
                              <td style={{ padding: "10px 16px", textAlign: "right", color: "#475569", fontWeight: 600 }}>{row.time}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <PriceEvolutionChart data={HISTORICAL_VALUATION} />
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Modals */}
      <Modal open={showHistory} onClose={() => setShowHistory(false)} title="Historial de cambios de precio">
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead><tr style={{ borderBottom: "2px solid #e8ecf1" }}>{["Fecha", "Precio", "Variación"].map(h => (<th key={h} style={{ textAlign: "left", padding: "10px 12px", fontSize: 11, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>))}</tr></thead>
          <tbody>
            {PRICE_HISTORY.map((row, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}>
                <td style={{ padding: "12px", color: "#475569", fontWeight: 500 }}>{row.date}</td>
                <td style={{ padding: "12px", fontWeight: 700, color: "#1a2332" }}>{fmt(row.price)}</td>
                <td style={{ padding: "12px" }}>
                  {row.change !== null ? (
                    <span style={{ fontSize: 12, fontWeight: 700, padding: "3px 8px", borderRadius: 6, background: row.change < 0 ? "#fef2f2" : "#ecfdf5", color: row.change < 0 ? "#dc2626" : "#059669" }}>{row.change > 0 ? "+" : ""}{row.change}%</span>
                  ) : <span style={{ fontSize: 12, color: "#94a3b8" }}>—</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Modal>

      <Modal open={showPriceRange} onClose={() => setShowPriceRange(false)} title="Reporte de precios de la zona">
        <div style={{ fontSize: 13, color: "#64748b", marginBottom: 20 }}>Comparación del precio publicado contra el rango de precios de propiedades similares en la zona.</div>
        <PriceRangeChart ranges={PRICE_RANGES} />
        <div style={{ marginTop: 28, padding: "14px 18px", borderRadius: 10, background: "#fefce8", border: "1px solid #fde68a", fontSize: 13, color: "#92400e" }}>
          Tu precio publicado ({fmt(PRICE_RANGES.current)}) está <strong>un {Math.round(((PRICE_RANGES.current - PRICE_RANGES.avg) / PRICE_RANGES.avg) * 100)}% sobre el promedio</strong> de la zona ({fmt(PRICE_RANGES.avg)}).
        </div>
      </Modal>
    </div>
  );
}
