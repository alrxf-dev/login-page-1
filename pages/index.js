import Head from "next/head";
import { useState } from "react";

const PAYLOADS = [
  ["' OR '1'='1' --", "Login sebagai user pertama (admin)"],
  ["admin' --", "Login tanpa password (comment)"],
  ["' OR 1=1 --", "Always-true condition"],
  ["x' OR username='guru' --", "Pilih user tertentu"],
];

export default function Login() {
  const [u, setU] = useState(""); const [p, setP] = useState("");
  const [res, setRes] = useState(null); const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault(); setBusy(true); setRes(null);
    const r = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: u, password: p }) });
    const j = await r.json(); setRes(j); setBusy(false);
  }

  return (
    <div style={st.wrap}>
      <Head><title>LOGIN-PAGE-1 — SQL Injection Lab</title></Head>
      <div style={st.card}>
        <div style={st.badge}>🧪 EDUCATIONAL LAB — sengaja vulnerable</div>
        <h1 style={st.h1}>🔐 LOGIN-PAGE-1</h1>
        <p style={st.sub}>SQL Injection Level 1 — coba tembus login ini dengan payload SQL klasik.</p>
        <form onSubmit={submit}>
          <input style={st.inp} placeholder="Username" value={u} onChange={e => setU(e.target.value)} />
          <input style={st.inp} type="password" placeholder="Password" value={p} onChange={e => setP(e.target.value)} />
          <button style={st.btn} disabled={busy}>{busy ? "Mengeksekusi…" : "Login"}</button>
        </form>

        {res && (
          <div style={res.success ? st.ok : st.err}>
            {res.success ? (
              <>
                <div>🎉 <b>LOGIN BERHASIL!</b> Selamat datang, <b>{res.user.name}</b> (@{res.user.username}) {res.user.isAdmin && "👑 ADMIN"}</div>
                {res.user.isAdmin && <div style={st.keyBox}>🔑 Admin Key: <code>ADMIN-LAB-KEY</code> → <a href="/admin" style={st.link}>buka panel admin</a></div>}
                <div style={st.keyBox}>🏆 Flag: <code>{res.flag}</code> — <a href="/certificate" style={st.link}>klaim sertifikat Level 1</a></div>
                <div style={st.query}>Query dieksekusi:<br /><code>{res.query}</code></div>
              </>
            ) : (
              <>
                <div>❌ {res.message}</div>
                <div style={st.query}>Query dieksekusi:<br /><code>{res.query}</code></div>
              </>
            )}
          </div>
        )}

        <details style={st.details}>
          <summary style={st.summary}>📖 Pelajari payload SQL Injection (Level 1)</summary>
          {PAYLOADS.map(([pl, d]) => (
            <div key={pl} style={st.plRow}>
              <code style={st.plCode}>{pl}</code>
              <span style={st.plDesc}>{d}</span>
              <button type="button" style={st.plBtn} onClick={() => { setU(pl); setP(pl); }}>isi otomatis</button>
            </div>
          ))}
          <p style={st.note}>💡 Injection terjadi karena input langsung ditempel ke string query tanpa prepared statement. Di dunia nyata, cara fix-nya: <b>parameterized query</b>, ORM, input validation, dan least-privilege DB user.</p>
        </details>

        <p style={st.footer}>⚠️ 100% simulasi aman — tidak ada database asli. Untuk edukasi keamanan saja.</p>
      </div>
    </div>
  );
}

const st = {
  wrap: { minHeight: "100vh", display: "grid", placeItems: "center", background: "linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#312e81 100%)", padding: 16, fontFamily: "system-ui, sans-serif", color: "#e2e8f0" },
  card: { background: "rgba(15,23,42,.85)", border: "1px solid #334155", borderRadius: 20, padding: 32, maxWidth: 480, width: "100%", boxShadow: "0 20px 60px rgba(0,0,0,.5)" },
  badge: { background: "#f59e0b22", color: "#fbbf24", border: "1px solid #f59e0b55", borderRadius: 999, padding: "6px 14px", fontSize: 12, display: "inline-block", marginBottom: 14 },
  h1: { margin: "0 0 6px", fontSize: 28 },
  sub: { color: "#94a3b8", fontSize: 14, marginBottom: 20 },
  inp: { width: "100%", padding: "12px 14px", marginBottom: 12, borderRadius: 10, border: "1px solid #475569", background: "#0f172a", color: "#e2e8f0", fontSize: 15, boxSizing: "border-box" },
  btn: { width: "100%", padding: "12px", borderRadius: 10, border: 0, background: "linear-gradient(90deg,#6366f1,#8b5cf6)", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer" },
  ok: { background: "#052e16", border: "1px solid #22c55e66", borderRadius: 12, padding: 14, marginTop: 14, fontSize: 14 },
  err: { background: "#450a0a", border: "1px solid #ef444466", borderRadius: 12, padding: 14, marginTop: 14, fontSize: 14 },
  keyBox: { marginTop: 10, background: "#0f172a", borderRadius: 8, padding: 10, fontSize: 13 },
  query: { marginTop: 10, background: "#020617", borderRadius: 8, padding: 10, fontSize: 12, wordBreak: "break-all", color: "#7dd3fc" },
  details: { marginTop: 18, background: "#0f172a", borderRadius: 12, padding: 12 },
  summary: { cursor: "pointer", color: "#818cf8", fontWeight: 600 },
  plRow: { display: "flex", alignItems: "center", gap: 8, marginTop: 10, flexWrap: "wrap" },
  plCode: { background: "#1e1b4b", padding: "4px 8px", borderRadius: 6, fontSize: 12, color: "#c7d2fe" },
  plDesc: { fontSize: 12, color: "#94a3b8", flex: 1 },
  plBtn: { background: "#312e81", color: "#c7d2fe", border: 0, borderRadius: 6, padding: "4px 10px", fontSize: 11, cursor: "pointer" },
  note: { fontSize: 12, color: "#94a3b8", marginTop: 14, lineHeight: 1.5 },
  footer: { fontSize: 11, color: "#64748b", marginTop: 16, textAlign: "center" },
  link: { color: "#818cf8" },
};
