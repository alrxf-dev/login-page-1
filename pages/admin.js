import Head from "next/head";
import { useState } from "react";

export default function Admin() {
  const [key, setKey] = useState("");
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState(null);
  const [nu, setNu] = useState({ username: "", password: "", name: "", isAdmin: false });

  async function call(action, extra = {}) {
    const r = await fetch("/api/admin", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, key, ...extra }),
    });
    const j = await r.json();
    if (j.error) { setMsg({ ok: false, text: j.error }); return j; }
    setMsg({ ok: true, text: "OK" });
    if (j.users) setData(j);
    return j;
  }

  return (
    <div className="page">
      <Head><title>Panel Operator — SMANDA NUSANTARA</title></Head>

      <header className="topbar"><div className="topbar-inner">
        <a className="brand" href="/">SMANDA NUSANTARA</a>
        <nav><a href="/">← Portal</a></nav>
      </div></header>

      <main>
        <div className="signin">
          <h1>Panel Operator</h1>
          <div className="card">
            {msg && !msg.ok && <div className="flash"><b>Akses ditolak — {msg.text}</b></div>}
            <label>Kunci utama</label>
            <input type="password" value={key} onChange={e => setKey(e.target.value)} />
            <button className="primary" onClick={() => call("stats")}>Buka panel</button>
            {data && (
              <>
                <h3>Pengguna ({data.users.length})</h3>
                {data.users.map(x => (
                  <div className="row" key={x.username}>
                    <span><b>{x.username}</b> <span className="dim">{x.name}{x.isAdmin ? " · operator" : ""}</span></span>
                    <button className="danger" onClick={() => call("delUser", { username: x.username })}>Hapus</button>
                  </div>
                ))}
                <h3>Tambah pengguna</h3>
                <input placeholder="username" value={nu.username} onChange={e => setNu({ ...nu, username: e.target.value })} />
                <input placeholder="password" value={nu.password} onChange={e => setNu({ ...nu, password: e.target.value })} />
                <input placeholder="nama lengkap" value={nu.name} onChange={e => setNu({ ...nu, name: e.target.value })} />
                <label className="chk"><input type="checkbox" checked={nu.isAdmin} onChange={e => setNu({ ...nu, isAdmin: e.target.checked })} /> jadikan operator</label>
                <button className="primary" onClick={() => call("addUser", nu)}>Simpan</button>
                <button className="ghost" onClick={() => call("reset")}>Reset data awal</button>
                {msg && msg.ok && <div className="flash ok">{msg.text}</div>}

                <h3>Log aktivitas login ({data.log.length})</h3>
                <div className="log">
                  {data.log.map((l, i) => (
                    <div className="lr" key={i}>
                      <span className={"dot " + (l.success ? "g" : "r")} />
                      <span className="t">{l.time}</span>
                      <code>{l.query}</code>
                      <b>{l.success ? "→ " + l.result : "→ 0 baris"}</b>
                    </div>
                  ))}
                  {!data.log.length && <div className="lr dim">belum ada aktivitas</div>}
                </div>
                <h3>Sertifikat terbit: {data.certs}</h3>
              </>
            )}
          </div>
        </div>
        <footer>© 2026 SMANDA NUSANTARA</footer>
      </main>

      <style jsx global>{`
        *{box-sizing:border-box}body{margin:0}
        .page{min-height:100vh;background:#0d1117;display:flex;flex-direction:column;font-family:-apple-system,"Segoe UI",system-ui,sans-serif}
        .topbar{background:#161b22;border-bottom:1px solid #30363d}
        .topbar-inner{max-width:900px;margin:0 auto;padding:12px 16px;display:flex;justify-content:space-between;align-items:center}
        .brand{color:#f0f6fc;font-weight:700;font-size:14.5px;text-decoration:none}
        nav a{color:#c9d1d9;font-size:13.5px;text-decoration:none}
        main{flex:1;display:flex;flex-direction:column;align-items:center;padding:40px 16px}
        .signin{width:100%;max-width:460px}
        h1{color:#f0f6fc;font-size:21px;text-align:center;margin:0 0 18px}
        .card{background:#0d1117;border:1px solid #30363d;border-radius:6px;padding:16px}
        h3{color:#f0f6fc;font-size:14px;border-top:1px solid #21262d;padding-top:16px;margin:16px 0 8px}
        label{display:block;font-size:13px;color:#c9d1d9;margin:0 0 5px;font-weight:600}
        input{width:100%;background:#0d1117;border:1px solid #30363d;color:#f0f6fc;border-radius:6px;padding:9px 12px;font-size:14px;margin-bottom:10px;outline:0}
        input:focus{border-color:#388bfd}
        .chk{display:flex;gap:8px;align-items:center;font-weight:400;margin-bottom:12px}
        .primary{background:#238636;color:#fff;border:1px solid rgba(240,246,252,.1);border-radius:6px;padding:9px 14px;font-size:14px;font-weight:600;cursor:pointer;margin-right:8px}
        .primary:hover{background:#2ea043}
        .ghost{background:transparent;color:#c9d1d9;border:1px solid #30363d;border-radius:6px;padding:9px 14px;font-size:14px;cursor:pointer}
        .row{display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid #21262d;font-size:13.5px;color:#f0f6fc}
        .dim{color:#8b949e;font-size:12px}
        .danger{background:transparent;color:#f85149;border:1px solid rgba(248,81,73,.4);border-radius:6px;padding:4px 10px;font-size:12px;cursor:pointer}
        .flash{border:1px solid rgba(248,81,73,.4);background:rgba(248,81,73,.12);color:#f85149;border-radius:6px;padding:9px 12px;font-size:13px;margin-bottom:12px}
        .flash.ok{border-color:rgba(46,160,67,.4);background:rgba(46,160,67,.12);color:#7ee787;margin-top:12px;margin-bottom:0}
        .log{max-height:220px;overflow-y:auto;background:#161b22;border:1px solid #30363d;border-radius:6px;padding:10px;font-family:ui-monospace,Menlo,Consolas,monospace}
        .lr{font-size:11px;margin-bottom:8px;word-break:break-all;color:#c9d1d9;position:relative;padding-left:14px;line-height:1.5}
        .lr.dim{color:#8b949e}
        .dot{position:absolute;left:0;top:5px;width:6px;height:6px;border-radius:50%}
        .dot.g{background:#7ee787}.dot.r{background:#f85149}
        .t{color:#8b949e;margin-right:8px;font-size:10px}
        .lr code{display:block;color:#7ee787;font-size:10.5px}
        footer{padding:18px;text-align:center;font-size:12px;color:#8b949e;width:100%}
      `}</style>
    </div>
  );
}
