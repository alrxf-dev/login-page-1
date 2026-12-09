import Head from "next/head";
import { useState } from "react";

const OCT = {
  cap: "M14.16 5.627c.471-.262.835-.529.835-.835V4.15a.4.4 0 0 0-.4-.4H1.4a.4.4 0 0 0-.4.4v.643c0 .306.364.573.835.835L8 9.005l6.16-3.378ZM1.4 13.85a.4.4 0 0 0 .4.4h12.8a.4.4 0 0 0 .4-.4V7.532L8.27 11.39a.52.52 0 0 1-.54 0L1.4 7.532v6.318Z",
  mark: "M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z",
};

function Octicon({ d, size = 32, className }) {
  return (
    <svg className={className} height={size} width={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d={d} />
    </svg>
  );
}

export default function Login() {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setRes(null);
    const r = await fetch("/api/login", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: u, password: p }),
    });
    const j = await r.json();
    setRes(j); setBusy(false);
  }

  return (
    <div className="page">
      <Head><title>Masuk · Portal Siswa — SMANDA NUSANTARA</title></Head>

      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="/">
            <Octicon d={OCT.cap} size={26} className="cap" />
            <span>SMANDA NUSANTARA</span>
          </a>
          <nav>
            <a href="/">Portal</a>
            <a href="/berita">Berita</a>
            <a href="/admin">Operator</a>
          </nav>
        </div>
      </header>

      <main>
        <div className="signin">
          <Octicon d={OCT.mark} size={44} className="logo" />
          <h1>Masuk ke Portal Siswa</h1>
          <div className="card">
            {res && !res.success && (
              <div className="flash">
                <b>Username atau password salah.</b>
              </div>
            )}
            <form onSubmit={submit}>
              <label htmlFor="u">Username</label>
              <input id="u" type="text" value={u} onChange={e => setU(e.target.value)} autoFocus autoComplete="off" spellCheck="false" />
              <div className="row-between">
                <label htmlFor="p">Password</label>
                <a className="forgot" href="/lupa">Lupa password?</a>
              </div>
              <input id="p" type="password" value={p} onChange={e => setP(e.target.value)} />
              <button className="primary" disabled={busy}>{busy ? "Memproses…" : "Masuk"}</button>
            </form>
          </div>

          {res && res.success && (
            <div className="card success">
              <div className="hello">
                <Octicon d={OCT.cap} size={20} className="cap" />
                <div>
                  <b>{res.user.name}</b> <span className="dim">(@{res.user.username}{res.user.isAdmin ? " · operator" : ""})</span>
                  <div className="flag">sesi dimulai — <code>{res.flag}</code></div>
                </div>
              </div>
              <div className="actions">
                {res.user.isAdmin && <a href="/admin" className="btn-link">Panel operator →</a>}
                <a href="/certificate" className="btn-link">Sertifikat prestasi →</a>
                <a href="/security" className="btn-link dim">Catatan keamanan →</a>
              </div>
            </div>
          )}

          <div className="signup card-lite">
            Belum punya akun? <a href="/daftar">Hubungi TU</a>
          </div>
        </div>

        <footer>
          <a href="/security">Keamanan</a> · <a href="/kontak">Kontak</a> · © 2026 SMANDA NUSANTARA
        </footer>
      </main>

      <style jsx global>{`
        *{box-sizing:border-box}body{margin:0}
        .page{min-height:100vh;background:#0d1117;display:flex;flex-direction:column;font-family:-apple-system,"Segoe UI",system-ui,sans-serif}
        .topbar{background:#161b22;border-bottom:1px solid #30363d;position:sticky;top:0}
        .topbar-inner{max-width:1020px;margin:0 auto;padding:12px 16px;display:flex;justify-content:space-between;align-items:center}
        .brand{display:flex;align-items:center;gap:9px;color:#f0f6fc;font-weight:700;font-size:14.5px;letter-spacing:.04em;text-decoration:none}
        .cap{color:#e3b341}
        nav a{color:#c9d1d9;font-size:13.5px;text-decoration:none;margin-left:18px}
        nav a:hover{color:#f0f6fc}
        main{flex:1;display:flex;flex-direction:column;align-items:center;padding:44px 16px 28px}
        .signin{width:100%;max-width:340px;display:flex;flex-direction:column}
        .logo{color:#c9d1d9;align-self:center}
        h1{color:#f0f6fc;font-size:21px;font-weight:600;text-align:center;margin:14px 0 18px;letter-spacing:-.01em}
        .card{background:#0d1117;border:1px solid #30363d;border-radius:6px;padding:16px;margin-bottom:16px}
        .card-lite{background:#0d1117;border:1px solid #30363d;border-radius:6px;padding:14px;text-align:center;font-size:13.5px;color:#c9d1d9}
        form{margin:0}
        label{display:block;font-size:13.5px;color:#c9d1d9;margin:0 0 5px;font-weight:600}
        .row-between{display:flex;justify-content:space-between;align-items:baseline;margin-top:14px}
        .forgot{font-size:12px;color:#58a6ff;text-decoration:none}
        .forgot:hover{text-decoration:underline}
        input{width:100%;background:#0d1117;border:1px solid #30363d;color:#f0f6fc;border-radius:6px;padding:9px 12px;font-size:14px;outline:0}
        input:focus{border-color:#388bfd;box-shadow:0 0 0 3px rgba(56,139,253,.28)}
        .primary{width:100%;margin-top:16px;background:#238636;color:#fff;border:1px solid rgba(240,246,252,.1);border-radius:6px;padding:9px 14px;font-size:14px;font-weight:600;cursor:pointer}
        .primary:hover{background:#2ea043}
        .primary:disabled{background:#1f6f2c;cursor:wait}
        .flash{background:rgba(248,81,73,.12);border:1px solid rgba(248,81,73,.4);color:#f85149;border-radius:6px;padding:10px 12px;font-size:13px;margin-bottom:14px}
        .success .hello{display:flex;gap:12px;align-items:flex-start;color:#f0f6fc;font-size:14px}
        .success .dim{color:#8b949e;font-size:12px}
        .flag{color:#8b949e;font-size:12px;margin-top:6px}
        .flag code{color:#7ee787;background:#161b22;padding:1px 6px;border-radius:5px;font-size:11.5px}
        .actions{display:flex;flex-direction:column;gap:8px;margin-top:14px;border-top:1px solid #21262d;padding-top:12px}
        .btn-link{color:#58a6ff;font-size:13px;text-decoration:none}
        .btn-link:hover{text-decoration:underline}
        .btn-link.dim{color:#8b949e}
        footer{padding:18px;text-align:center;font-size:12px;color:#8b949e;border-top:1px solid #21262d;width:100%}
        footer a{color:#8b949e;text-decoration:none}
        footer a:hover{color:#58a6ff}
      `}</style>
    </div>
  );
}
