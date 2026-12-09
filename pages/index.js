import Head from "next/head";
import { useState } from "react";

const PAYLOADS = [
  ["' OR '1'='1' --", "login sebagai admin"],
  ["admin' --", "bypass password"],
  ["' OR 1=1 --", "always true"],
  ["x' OR username='guru' --", "pilih user"],
];

export default function Login() {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const [showP, setShowP] = useState(false);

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
    <div className="desk">
      <Head><title>LOGIN-PAGE-1 — SQL Injection Lab</title></Head>

      <div className="console">
        <span className="screw tl" /><span className="screw tr" /><span className="screw bl" /><span className="screw br" />

        <div className="plate">
          <div className="plaque">
            <div className="plaque-top">SECURITY TRAINING UNIT · MODEL 1</div>
            <h1>SQL INJECTION</h1>
            <div className="plaque-bottom">LEVEL ONE — AUTHENTICATION</div>
          </div>

          <form onSubmit={submit}>
            <label className="lbl">OPERATOR</label>
            <div className="well">
              <input placeholder="username" value={u} onChange={e => setU(e.target.value)} autoComplete="off" spellCheck="false" />
            </div>
            <label className="lbl">ACCESS CODE</label>
            <div className="well">
              <input type="password" placeholder="••••••••" value={p} onChange={e => setP(e.target.value)} />
            </div>
            <button className="key" disabled={busy}>{busy ? "PROCESSING…" : "ENGAGE"}</button>
          </form>

          {res && (
            <div className={"panel " + (res.success ? "ok" : "fail")}>
              <div className="led" />
              {res.success ? (
                <>
                  <div className="line big">ACCESS GRANTED</div>
                  <div className="line">{res.user.name} · @{res.user.username}{res.user.isAdmin ? " · OWNER" : ""}</div>
                  <div className="line dim">flag {res.flag}</div>
                  <div className="line links">
                    {res.user.isAdmin && <a href="/admin">administration →</a>}
                    <a href="/certificate">claim certificate →</a>
                  </div>
                </>
              ) : (
                <>
                  <div className="line big">ACCESS DENIED</div>
                  <div className="line dim">0 rows returned</div>
                </>
              )}
              <div className="query">{res.query}</div>
            </div>
          )}

          <button type="button" className="slot" onClick={() => setShowP(!showP)}>
            <span>PAYLOAD CARDS</span><span className="chev">{showP ? "▾" : "▸"}</span>
          </button>
          {showP && (
            <div className="cards">
              {PAYLOADS.map(([pl, d]) => (
                <button type="button" key={pl} className="card" onClick={() => { setU(pl); setP(pl); setShowP(false); }}>
                  <code>{pl}</code><span>{d}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <style jsx global>{`
        *{box-sizing:border-box}
        body{margin:0}
        .desk{
          min-height:100vh;display:grid;place-items:center;padding:40px 16px;
          background:
            radial-gradient(1200px 600px at 50% -10%, rgba(255,240,210,.10), transparent 60%),
            radial-gradient(1000px 700px at 50% 120%, rgba(0,0,0,.55), transparent 60%),
            repeating-linear-gradient(90deg, rgba(0,0,0,.05) 0 2px, transparent 2px 7px),
            repeating-linear-gradient(0deg, rgba(255,255,255,.025) 0 1px, transparent 1px 6px),
            linear-gradient(155deg,#4a3324,#3a2417 45%,#2b1a10);
          font-family:"Segoe UI",system-ui,sans-serif;
        }
        .console{
          position:relative;width:100%;max-width:470px;padding:26px 22px 30px;border-radius:24px;
          background:linear-gradient(180deg,#e7eaee,#c3c9d2 42%,#a5adba 100%);
          border:1px solid #6d7480;
          box-shadow:
            0 40px 70px rgba(0,0,0,.6), 0 10px 20px rgba(0,0,0,.45),
            inset 0 2px 0 rgba(255,255,255,.85), inset 0 -2px 0 rgba(60,68,80,.45);
        }
        .console::after{
          content:"";position:absolute;inset:8px;border-radius:18px;pointer-events:none;
          border:1px solid rgba(255,255,255,.35);box-shadow:inset 0 0 0 1px rgba(70,78,90,.12);
        }
        .screw{position:absolute;width:11px;height:11px;border-radius:50%;
          background:radial-gradient(circle at 35% 30%,#f4f6f8,#9aa2ae 55%,#6d7480);
          box-shadow:inset 0 1px 1px rgba(255,255,255,.8), 0 1px 2px rgba(0,0,0,.5);}
        .screw::after{content:"";position:absolute;inset:2px 1px;border-top:1.5px solid rgba(50,55,64,.65);transform:rotate(38deg);border-radius:50%}
        .tl{top:11px;left:11px}.tr{top:11px;right:11px}.bl{bottom:11px;left:11px}.br{bottom:11px;right:11px}
        .plate{padding:6px 4px 0}
        .plaque{
          margin:0 0 24px;padding:16px 10px 14px;text-align:center;border-radius:8px;
          background:linear-gradient(180deg,#2e3440,#242a34 55%,#1c2129);
          box-shadow:inset 0 1px 0 rgba(255,255,255,.14), inset 0 -2px 6px rgba(0,0,0,.6), 0 2px 0 rgba(255,255,255,.35), 0 4px 10px rgba(0,0,0,.28);
          color:#d9c48a;
        }
        .plaque h1{margin:6px 0 4px;font-size:26px;letter-spacing:.22em;font-weight:800;
          color:#e9d6a3;text-shadow:0 1px 0 rgba(0,0,0,.9), 0 -1px 0 rgba(255,240,200,.18);}
        .plaque-top,.plaque-bottom{font-size:9.5px;letter-spacing:.24em;color:#8d97a5;font-weight:600}
        .lbl{display:block;font-size:10px;letter-spacing:.22em;color:#5c6472;font-weight:700;margin:14px 2px 6px;
          text-shadow:0 1px 0 rgba(255,255,255,.75)}
        .well{
          border-radius:9px;padding:3px;
          background:linear-gradient(180deg,#9aa2ae,#c6ccd4);
          box-shadow:inset 0 2px 5px rgba(0,0,0,.45), 0 1px 0 rgba(255,255,255,.7);
        }
        .well input{
          width:100%;border:0;outline:0;border-radius:6px;padding:12px 13px;font-size:15px;
          color:#20242b;background:linear-gradient(180deg,#f4f6f8,#e6e9ee);
          box-shadow:inset 0 1px 3px rgba(0,0,0,.18);
          font-family:ui-monospace,Menlo,Consolas,monospace;letter-spacing:.03em;
        }
        .well input::placeholder{color:#9aa2ae}
        .key{
          width:100%;margin-top:22px;padding:15px;border-radius:10px;border:1px solid #8a6a1e;cursor:pointer;
          font-size:13px;font-weight:800;letter-spacing:.26em;color:#2f2408;
          background:linear-gradient(180deg,#f6df9b,#e3b94f 46%,#c99a2e);
          box-shadow:0 5px 0 #8a6a1e, 0 8px 16px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.8), inset 0 -1px 0 rgba(120,88,20,.4);
          text-shadow:0 1px 0 rgba(255,255,255,.5);
          transition:transform .18s ease, box-shadow .18s ease, filter .18s ease;
        }
        .key:hover{filter:brightness(1.05)}
        .key:active{transform:translateY(4px);box-shadow:0 1px 0 #8a6a1e, 0 3px 8px rgba(0,0,0,.35), inset 0 3px 8px rgba(90,66,16,.45)}
        .key:disabled{filter:grayscale(.4) brightness(.95);cursor:wait}
        .panel{
          position:relative;margin-top:22px;padding:14px 14px 12px 34px;border-radius:10px;
          background:
            repeating-linear-gradient(0deg, rgba(255,255,255,.03) 0 1px, transparent 1px 3px),
            linear-gradient(180deg,#0d120e,#080b09);
          box-shadow:inset 0 3px 12px rgba(0,0,0,.9), inset 0 -1px 0 rgba(255,255,255,.06), 0 1px 0 rgba(255,255,255,.35);
          color:#79f89b;font-family:ui-monospace,Menlo,Consolas,monospace;overflow:hidden;
        }
        .panel.fail{color:#ff8d7a}
        .panel .led{position:absolute;left:13px;top:16px;width:8px;height:8px;border-radius:50%;background:currentColor;
          box-shadow:0 0 8px currentColor, 0 0 2px currentColor;animation:blink 1.6s infinite}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:.35}}
        .panel .line{font-size:12.5px;line-height:1.65;text-shadow:0 0 6px rgba(121,248,155,.25)}
        .panel.fail .line{text-shadow:0 0 6px rgba(255,141,122,.25)}
        .line.big{font-size:15px;font-weight:800;letter-spacing:.18em}
        .line.dim{opacity:.72;font-size:11.5px}
        .line.links{display:flex;gap:16px;margin-top:4px}
        .line a{color:inherit;text-decoration:none;border-bottom:1px dotted currentColor;font-size:11.5px}
        .query{margin-top:10px;padding:8px 10px;border-radius:6px;background:rgba(0,0,0,.45);
          font-size:10.5px;line-height:1.5;color:#c8f7d4;word-break:break-all;box-shadow:inset 0 1px 4px rgba(0,0,0,.8)}
        .panel.fail .query{color:#ffd2c8}
        .slot{
          margin-top:22px;width:100%;display:flex;justify-content:space-between;align-items:center;
          padding:11px 14px;border-radius:8px;border:1px solid #8f97a3;cursor:pointer;
          background:linear-gradient(180deg,#dde1e7,#bcc2cb);color:#4b5361;
          font-size:10.5px;font-weight:800;letter-spacing:.2em;
          box-shadow:0 2px 0 #8f97a3, inset 0 1px 0 rgba(255,255,255,.8);
          text-shadow:0 1px 0 rgba(255,255,255,.7);
        }
        .slot:active{transform:translateY(2px);box-shadow:0 0 0 #8f97a3, inset 0 2px 5px rgba(0,0,0,.2)}
        .chev{font-size:12px}
        .cards{margin-top:12px;display:grid;gap:8px}
        .card{
          display:flex;justify-content:space-between;align-items:center;gap:12px;cursor:pointer;text-align:left;
          padding:11px 13px;border-radius:8px;border:1px solid #b3a179;
          background:
            repeating-linear-gradient(90deg, rgba(120,100,60,.05) 0 1px, transparent 1px 9px),
            linear-gradient(180deg,#f7f0dc,#efe5c9);
          box-shadow:0 2px 4px rgba(0,0,0,.25), inset 0 1px 0 rgba(255,255,255,.85);
          color:#4a3f28;font-size:11px;
        }
        .card:hover{filter:brightness(1.03)}
        .card:active{transform:translateY(1px);box-shadow:inset 0 2px 5px rgba(0,0,0,.2)}
        .card code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11.5px;font-weight:700;color:#3b2f18}
        .card span{color:#7a6c4c;white-space:nowrap;font-size:10px;letter-spacing:.06em}
      `}</style>
    </div>
  );
}
