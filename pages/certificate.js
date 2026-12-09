import Head from "next/head";
import { useRef, useState } from "react";

// Sertifikat SVG — Level 1 Injection
function certSvg(name, dateStr) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const n = esc(name || "Peserta");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="790" viewBox="0 0 1120 790">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1e1b4b"/><stop offset="55%" stop-color="#312e81"/><stop offset="100%" stop-color="#1e1b4b"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fde68a"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
    <linearGradient id="ribbon" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8b5cf6"/><stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>
    <filter id="glow"><feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#000" flood-opacity="0.45"/></filter>
  </defs>
  <rect width="1120" height="790" rx="24" fill="url(#bg)"/>
  <rect x="26" y="26" width="1068" height="738" rx="16" fill="none" stroke="url(#gold)" stroke-width="3"/>
  <rect x="40" y="40" width="1040" height="710" rx="12" fill="none" stroke="#818cf8" stroke-opacity="0.35" stroke-width="1"/>
  <g filter="url(#glow)">
    <circle cx="560" cy="150" r="58" fill="url(#ribbon)"/>
    <path d="M536 190 L536 252 L560 232 L584 252 L584 190 Z" fill="#4c1d95"/>
    <text x="560" y="168" text-anchor="middle" font-size="52" fill="#fff" font-family="Georgia, serif">⚔️</text>
  </g>
  <text x="560" y="262" text-anchor="middle" font-family="Georgia, serif" font-size="46" fill="url(#gold)" letter-spacing="6">CERTIFICATE</text>
  <text x="560" y="298" text-anchor="middle" font-family="system-ui" font-size="15" fill="#c7d2fe" letter-spacing="3">OF ACHIEVEMENT — ALRECT SECURITY ACADEMY</text>
  <text x="560" y="366" text-anchor="middle" font-family="system-ui" font-size="16" fill="#a5b4fc">Dengan bangga diberikan kepada</text>
  <text x="560" y="432" text-anchor="middle" font-family="Georgia, serif" font-size="54" font-weight="bold" fill="#ffffff">${n}</text>
  <line x1="330" y1="456" x2="790" y2="456" stroke="url(#gold)" stroke-width="2"/>
  <text x="560" y="506" text-anchor="middle" font-family="system-ui" font-size="22" fill="#e0e7ff" font-weight="bold">🛡️ SQL Injection — Level 1 Injection</text>
  <text x="560" y="540" text-anchor="middle" font-family="system-ui" font-size="14" fill="#c7d2fe">telah menyelesaikan edukasi keamanan aplikasi web: mengidentifikasi &amp; mengeksploitasi</text>
  <text x="560" y="560" text-anchor="middle" font-family="system-ui" font-size="14" fill="#c7d2fe">kerentanan SQL Injection pada autentikasi, serta memahami mitigasinya (prepared statements).</text>
  <g font-family="system-ui" font-size="13" fill="#94a3b8">
    <text x="200" y="690" text-anchor="middle">Tanggal</text>
    <text x="200" y="714" text-anchor="middle" fill="#e2e8f0" font-weight="bold">${dateStr}</text>
    <line x1="120" y1="668" x2="280" y2="668" stroke="#64748b"/>
    <text x="920" y="690" text-anchor="middle">Diterbitkan oleh</text>
    <text x="920" y="714" text-anchor="middle" fill="url(#gold)" font-weight="bold" font-size="15">ALRECT BUG HUNTER</text>
    <text x="920" y="736" text-anchor="middle" fill="#818cf8" font-size="12">Credit by Alrect (MH Alif Rezky)</text>
    <line x1="840" y1="668" x2="1000" y2="668" stroke="#64748b"/>
  </g>
  <g font-family="monospace" font-size="11" fill="#475569">
    <text x="560" y="756" text-anchor="middle">ID: LVL1-SQLI-${Date.now().toString(36).toUpperCase()}</text>
  </g>
</svg>`;
}

export default function Certificate() {
  const [name, setName] = useState("");
  const [svg, setSvg] = useState(null);
  const boxRef = useRef(null);

  function gen() {
    if (!name.trim()) return;
    const d = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    const s = certSvg(name.trim(), d);
    setSvg(s);
    fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "addCert", name: name.trim(), key: "ADMIN-LAB-KEY" }) }).catch(() => {});
  }
  function download() {
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `sertifikat-sqli-level1-${name.trim().replace(/\s+/g, "-").toLowerCase()}.svg`;
    a.click();
  }

  return (
    <div style={st.wrap}>
      <Head><title>Sertifikat Level 1 — LOGIN-PAGE-1</title></Head>
      <div style={st.card}>
        <div style={st.badge}>🏆 GENERATOR SERTIFIKAT</div>
        <h1 style={st.h1}>SQL Injection — Level 1</h1>
        <p style={st.sub}>Tulis namamu, langsung jadi sertifikat SVG bisa diunduh.</p>
        <div style={st.row}>
          <input style={st.inp} placeholder="Nama lengkap (mis. MH Alif Rezky)" value={name} onChange={e => setName(e.target.value)} onKeyDown={e => e.key === "Enter" && gen()} />
          <button style={st.btn} onClick={gen}>Buat Sertifikat</button>
        </div>
        {svg && (
          <>
            <div ref={boxRef} style={st.preview} dangerouslySetInnerHTML={{ __html: svg }} />
            <button style={st.dl} onClick={download}>⬇️ Unduh SVG</button>
          </>
        )}
        <p style={st.footer}><a href="/" style={st.link}>← kembali ke lab</a></p>
      </div>
    </div>
  );
}

const st = {
  wrap: { minHeight: "100vh", background: "linear-gradient(135deg,#1e1b4b,#0f172a)", padding: 24, fontFamily: "system-ui, sans-serif", color: "#e2e8f0", display: "grid", placeItems: "start center" },
  card: { background: "rgba(15,23,42,.9)", border: "1px solid #334155", borderRadius: 20, padding: 28, maxWidth: 900, width: "100%" },
  badge: { background: "#f59e0b22", color: "#fbbf24", border: "1px solid #f59e0b55", borderRadius: 999, padding: "6px 14px", fontSize: 12, display: "inline-block", marginBottom: 10 },
  h1: { margin: "0 0 6px", fontSize: 26 }, sub: { color: "#94a3b8", fontSize: 14, marginBottom: 18 },
  row: { display: "flex", gap: 10, flexWrap: "wrap" },
  inp: { flex: 1, minWidth: 240, padding: 12, borderRadius: 10, border: "1px solid #475569", background: "#0f172a", color: "#e2e8f0", fontSize: 15 },
  btn: { padding: "12px 22px", borderRadius: 10, border: 0, background: "linear-gradient(90deg,#6366f1,#8b5cf6)", color: "#fff", fontWeight: 700, cursor: "pointer" },
  dl: { marginTop: 14, padding: "12px 22px", borderRadius: 10, border: 0, background: "#059669", color: "#fff", fontWeight: 700, cursor: "pointer", width: "100%" },
  preview: { marginTop: 20, borderRadius: 14, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,.5)" },
  footer: { fontSize: 13, marginTop: 18 }, link: { color: "#818cf8" },
};
