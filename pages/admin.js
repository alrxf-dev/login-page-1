import Head from "next/head";
import { useState } from "react";

export default function Admin() {
  const [key, setKey] = useState("");
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState("");
  const [nu, setNu] = useState({ username: "", password: "", name: "", isAdmin: false });

  async function call(action, extra = {}) {
    const r = await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, key, ...extra }) });
    const j = await r.json();
    if (j.error) { setMsg("⚠️ " + j.error); return j; }
    setMsg("✅ OK");
    if (j.users) setData(j);
    return j;
  }

  return (
    <div style={st.wrap}>
      <Head><title>Admin — LOGIN-PAGE-1</title></Head>
      <div style={st.card}>
        <div style={st.badge}>👑 ADMIN PANEL</div>
        <h1 style={st.h1}>LOGIN-PAGE-1 Admin</h1>
        <input style={st.inp} placeholder="Admin Key (FLAG admin)" value={key} onChange={e => setKey(e.target.value)} type="password" />
        <button style={st.btn} onClick={() => call("stats")}>Masuk</button>
        {msg && <div style={st.msg}>{msg}</div>}

        {data && (
          <>
            <h2 style={st.h2}>👤 Users ({data.users.length})</h2>
            {data.users.map(u => (
              <div key={u.username} style={st.row}>
                <span><b>@{u.username}</b> — {u.name} {u.isAdmin && "👑"}</span>
                <button style={st.del} onClick={() => call("delUser", { username: u.username })}>hapus</button>
              </div>
            ))}
            <h2 style={st.h2}>➕ Tambah User</h2>
            <div style={st.grid}>
              <input style={st.inp2} placeholder="username" value={nu.username} onChange={e => setNu({ ...nu, username: e.target.value })} />
              <input style={st.inp2} placeholder="password" value={nu.password} onChange={e => setNu({ ...nu, password: e.target.value })} />
              <input style={st.inp2} placeholder="nama" value={nu.name} onChange={e => setNu({ ...nu, name: e.target.value })} />
              <label style={st.label}><input type="checkbox" checked={nu.isAdmin} onChange={e => setNu({ ...nu, isAdmin: e.target.checked })} /> admin</label>
              <button style={st.btn2} onClick={() => call("addUser", nu)}>tambah</button>
              <button style={st.reset} onClick={() => call("reset")}>♻️ reset lab</button>
            </div>
            <h2 style={st.h2}>📜 Query Log (terbaru)</h2>
            <div style={st.log}>
              {data.log.map((l, i) => (
                <div key={i} style={st.logRow}>
                  <span style={{ color: l.success ? "#22c55e" : "#ef4444" }}>{l.time}</span>
                  <code style={st.logCode}>{l.query}</code>
                  <b>{l.success ? "→ " + l.result : "→ 0 rows"}</b>
                </div>
              ))}
            </div>
            <p style={st.note}>🏆 Sertifikat diklaim: <b>{data.certs}</b></p>
          </>
        )}
        <p style={st.footer}><a href="/" style={st.link}>← kembali ke login</a></p>
      </div>
    </div>
  );
}

const st = {
  wrap: { minHeight: "100vh", background: "linear-gradient(135deg,#0f172a,#1e1b4b)", padding: 24, fontFamily: "system-ui, sans-serif", color: "#e2e8f0", display: "grid", placeItems: "start center" },
  card: { background: "rgba(15,23,42,.9)", border: "1px solid #334155", borderRadius: 20, padding: 28, maxWidth: 640, width: "100%" },
  badge: { background: "#7c3aed22", color: "#c4b5fd", border: "1px solid #7c3aed55", borderRadius: 999, padding: "6px 14px", fontSize: 12, display: "inline-block", marginBottom: 10 },
  h1: { margin: "0 0 16px", fontSize: 24 }, h2: { fontSize: 16, marginTop: 22, marginBottom: 8, color: "#a5b4fc" },
  inp: { width: "100%", padding: 12, borderRadius: 10, border: "1px solid #475569", background: "#0f172a", color: "#e2e8f0", marginBottom: 10, boxSizing: "border-box" },
  inp2: { padding: 8, borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#e2e8f0", fontSize: 13 },
  btn: { width: "100%", padding: 12, borderRadius: 10, border: 0, background: "#7c3aed", color: "#fff", fontWeight: 700, cursor: "pointer" },
  btn2: { padding: "8px 14px", borderRadius: 8, border: 0, background: "#059669", color: "#fff", cursor: "pointer" },
  reset: { padding: "8px 14px", borderRadius: 8, border: 0, background: "#b45309", color: "#fff", cursor: "pointer" },
  del: { padding: "4px 10px", borderRadius: 6, border: "1px solid #ef444466", background: "transparent", color: "#f87171", fontSize: 11, cursor: "pointer" },
  msg: { marginTop: 10, fontSize: 13, color: "#a5b4fc" },
  row: { display: "flex", justifyContent: "space-between", alignItems: "center", background: "#0f172a", borderRadius: 8, padding: "8px 12px", marginBottom: 6, fontSize: 14 },
  grid: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" },
  label: { fontSize: 13, color: "#94a3b8" },
  log: { background: "#020617", borderRadius: 10, padding: 12, maxHeight: 260, overflowY: "auto" },
  logRow: { fontSize: 11, marginBottom: 8, wordBreak: "break-all" },
  logCode: { color: "#7dd3fc", display: "block" },
  note: { fontSize: 13, color: "#94a3b8" },
  footer: { fontSize: 13, marginTop: 20 }, link: { color: "#818cf8" },
};
