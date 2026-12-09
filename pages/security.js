import Head from "next/head";
import { useState } from "react";

const OCT_MARK = "M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z";

const PAYLOADS = [
  ["' OR '1'='1' --", "login sebagai admin"],
  ["admin' --", "bypass password"],
  ["' OR 1=1 --", "always true"],
  ["x' OR username='guru' --", "pilih user tertentu"],
];

export default function Security() {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [res, setRes] = useState(null);

  async function tryLogin() {
    const r = await fetch("/api/login", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: u, password: p }),
    });
    setRes(await r.json());
  }

  return (
    <div className="page">
      <Head><title>Catatan Keamanan — SMANDA NUSANTARA</title></Head>

      <header className="topbar"><div className="topbar-inner">
        <a className="brand" href="/">SMANDA NUSANTARA</a>
        <nav><a href="/">Portal</a></nav>
      </div></header>

      <main>
        <h1>Catatan Keamanan</h1>
        <p className="lede">Aplikasi pencarian kredensial pada portal ini belum menggunakan parameterized query, sehingga input pada kolom username diteruskan langsung ke evaluator. Contoh input yang dapat dicoba (klik untuk isi):</p>
        <ul className="list">
          {PAYLOADS.map(([pl, d]) => (
            <li key={pl}>
              <button type="button" onClick={() => { setU(pl); setP("apa saja"); }}>
                <code>{pl}</code><span>{d}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="card">
          <label>Username</label>
          <input value={u} onChange={e => setU(e.target.value)} spellCheck="false" />
          <label>Password (abaikan)</label>
          <input value={p} onChange={e => setP(e.target.value)} spellCheck="false" />
          <button className="primary" onClick={tryLogin}>Coba</button>
          {res && (
            <div className={"flash " + (res.success ? "ok" : "")}>
              {res.success ? `BERHASIL — masuk sebagai ${res.user.name} (@${res.user.username}) · ${res.flag}` : "Gagal — tidak ada baris yang cocok"}
              <div className="q">{res.query}</div>
            </div>
          )}
        </div>

        <h2>Perbaikan yang disarankan</h2>
        <pre>{`// parameterized query
db.query("SELECT * FROM users WHERE username = ? AND password = ?", [u, p]);`}</pre>
        <p className="lede">Lampiran teknis lengkap tersedia pada dokumentasi repositori.</p>
      </main>

      <style jsx global>{`
        *{box-sizing:border-box}body{margin:0}
        .page{min-height:100vh;background:#0d1117;font-family:-apple-system,"Segoe UI",system-ui,sans-serif;display:flex;flex-direction:column}
        .topbar{background:#161b22;border-bottom:1px solid #30363d}
        .topbar-inner{max-width:900px;margin:0 auto;padding:12px 16px;display:flex;justify-content:space-between;align-items:center}
        .brand{color:#f0f6fc;font-weight:700;font-size:14.5px;text-decoration:none}
        nav a{color:#c9d1d9;font-size:13.5px;text-decoration:none}
        main{flex:1;width:100%;max-width:760px;margin:0 auto;padding:36px 16px 40px;color:#c9d1d9}
        h1{color:#f0f6fc;font-size:24px;margin:0 0 10px}
        h2{color:#f0f6fc;font-size:18px;margin:28px 0 10px}
        .lede{font-size:14px;line-height:1.6}
        .list{list-style:none;padding:0;display:grid;gap:8px}
        .list button{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;cursor:pointer;
          background:#161b22;border:1px solid #30363d;border-radius:6px;padding:10px 13px;color:#c9d1d9;font-size:13px}
        .list button:hover{border-color:#58a6ff}
        .list code{color:#7ee787;font-size:13px}
        .list span{color:#8b949e;font-size:12px}
        .card{background:#0d1117;border:1px solid #30363d;border-radius:6px;padding:16px;margin:20px 0}
        label{display:block;font-size:13px;font-weight:600;margin:0 0 5px;color:#c9d1d9}
        input{width:100%;background:#0d1117;border:1px solid #30363d;color:#f0f6fc;border-radius:6px;padding:9px 12px;font-size:14px;margin-bottom:12px;outline:0}
        input:focus{border-color:#388bfd}
        .primary{background:#238636;color:#fff;border:1px solid rgba(240,246,252,.1);border-radius:6px;padding:9px 18px;font-size:14px;font-weight:600;cursor:pointer}
        .flash{margin-top:14px;border:1px solid rgba(248,81,73,.4);background:rgba(248,81,73,.12);color:#f85149;border-radius:6px;padding:10px 12px;font-size:13px}
        .flash.ok{border-color:rgba(46,160,67,.4);background:rgba(46,160,67,.12);color:#7ee787}
        .q{margin-top:8px;font-size:11.5px;color:#8b949e;word-break:break-all}
        pre{background:#161b22;border:1px solid #30363d;border-radius:6px;padding:14px;color:#7ee787;font-size:13px;overflow:auto}
      `}</style>
    </div>
  );
}
