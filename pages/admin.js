import Head from "next/head";
import { useState } from "react";

export default function Admin() {
  const [key, setKey] = useState("");
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState("");
  const [nu, setNu] = useState({ username: "", password: "", name: "", isAdmin: false });

  async function call(action, extra = {}) {
    const r = await fetch("/api/admin", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, key, ...extra }),
    });
    const j = await r.json();
    if (j.error) { setMsg("REJECTED — " + j.error); return j; }
    setMsg("ACCEPTED");
    if (j.users) setData(j);
    return j;
  }

  return (
    <div className="desk">
      <Head><title>Administration — LOGIN-PAGE-1</title></Head>

      <div className="console">
        <span className="screw tl" /><span className="screw tr" /><span className="screw bl" /><span className="screw br" />

        <div className="plate">
          <div className="plaque">
            <div className="plaque-top">RESTRICTED TERMINAL</div>
            <h1>ADMINISTRATION</h1>
            <div className="plaque-bottom">LOGIN-PAGE-1 · CONTROL UNIT</div>
          </div>

          <label className="lbl">MASTER KEY</label>
          <div className="well">
            <input type="password" placeholder="enter master key" value={key} onChange={e => setKey(e.target.value)} />
          </div>
          <button className="key" onClick={() => call("stats")}>UNLOCK</button>
          {msg && <div className={"status " + (msg === "ACCEPTED" ? "sok" : "sno")}>{msg}</div>}

          {data && (
            <>
              <div className="lbl sec">OPERATOR ROSTER — {data.users.length}</div>
              {data.users.map(u => (
                <div className="row" key={u.username}>
                  <span className="id">{u.username}</span>
                  <span className="nm">{u.name}{u.isAdmin ? " · OWNER" : ""}</span>
                  <button className="del" onClick={() => call("delUser", { username: u.username })}>PURGE</button>
                </div>
              ))}

              <div className="lbl sec">ENROLL OPERATOR</div>
              <div className="grid">
                <div className="well sm"><input placeholder="username" value={nu.username} onChange={e => setNu({ ...nu, username: e.target.value })} /></div>
                <div className="well sm"><input placeholder="access code" value={nu.password} onChange={e => setNu({ ...nu, password: e.target.value })} /></div>
                <div className="well sm"><input placeholder="full name" value={nu.name} onChange={e => setNu({ ...nu, name: e.target.value })} /></div>
                <label className="chk"><input type="checkbox" checked={nu.isAdmin} onChange={e => setNu({ ...nu, isAdmin: e.target.checked })} /><span>owner</span></label>
                <button className="key sm" onClick={() => call("addUser", nu)}>ENROLL</button>
                <button className="key sm warn" onClick={() => call("reset")}>FACTORY RESET</button>
              </div>

              <div className="lbl sec">TRANSMISSION LOG</div>
              <div className="panel">
                {data.log.map((l, i) => (
                  <div className="lr" key={i}>
                    <span className={"dot " + (l.success ? "g" : "r")} />{l.time}
                    <code>{l.query}</code>
                    <b>{l.success ? "→ " + l.result : "→ 0 rows"}</b>
                  </div>
                ))}
                {!data.log.length && <div className="lr dim">— no transmissions recorded —</div>}
              </div>
              <div className="lbl sec">CERTIFICATES ISSUED — {data.certs}</div>
            </>
          )}
          <p className="back"><a href="/">◂ return to console</a></p>
        </div>
      </div>

      <style jsx global>{`
        *{box-sizing:border-box}body{margin:0}
        .desk{
          min-height:100vh;display:grid;place-items:start center;padding:40px 16px;
          background:
            radial-gradient(1200px 600px at 50% -10%, rgba(255,240,210,.10), transparent 60%),
            radial-gradient(1000px 700px at 50% 120%, rgba(0,0,0,.55), transparent 60%),
            repeating-linear-gradient(90deg, rgba(0,0,0,.05) 0 2px, transparent 2px 7px),
            linear-gradient(155deg,#4a3324,#3a2417 45%,#2b1a10);
          font-family:"Segoe UI",system-ui,sans-serif;
        }
        .console{
          position:relative;width:100%;max-width:560px;padding:26px 22px 24px;border-radius:24px;
          background:linear-gradient(180deg,#e7eaee,#c3c9d2 42%,#a5adba 100%);
          border:1px solid #6d7480;
          box-shadow:0 40px 70px rgba(0,0,0,.6), 0 10px 20px rgba(0,0,0,.45),
            inset 0 2px 0 rgba(255,255,255,.85), inset 0 -2px 0 rgba(60,68,80,.45);
        }
        .console::after{content:"";position:absolute;inset:8px;border-radius:18px;pointer-events:none;
          border:1px solid rgba(255,255,255,.35);box-shadow:inset 0 0 0 1px rgba(70,78,90,.12)}
        .screw{position:absolute;width:11px;height:11px;border-radius:50%;
          background:radial-gradient(circle at 35% 30%,#f4f6f8,#9aa2ae 55%,#6d7480);
          box-shadow:inset 0 1px 1px rgba(255,255,255,.8), 0 1px 2px rgba(0,0,0,.5)}
        .screw::after{content:"";position:absolute;inset:2px 1px;border-top:1.5px solid rgba(50,55,64,.65);transform:rotate(38deg);border-radius:50%}
        .tl{top:11px;left:11px}.tr{top:11px;right:11px}.bl{bottom:11px;left:11px}.br{bottom:11px;right:11px}
        .plaque{margin:0 0 20px;padding:14px 10px 12px;text-align:center;border-radius:8px;
          background:linear-gradient(180deg,#2e3440,#242a34 55%,#1c2129);
          box-shadow:inset 0 1px 0 rgba(255,255,255,.14), inset 0 -2px 6px rgba(0,0,0,.6), 0 2px 0 rgba(255,255,255,.35), 0 4px 10px rgba(0,0,0,.28)}
        .plaque h1{margin:6px 0 4px;font-size:22px;letter-spacing:.24em;font-weight:800;color:#e9d6a3;
          text-shadow:0 1px 0 rgba(0,0,0,.9), 0 -1px 0 rgba(255,240,200,.18)}
        .plaque-top,.plaque-bottom{font-size:9px;letter-spacing:.24em;color:#8d97a5;font-weight:600}
        .lbl{display:block;font-size:10px;letter-spacing:.22em;color:#5c6472;font-weight:700;margin:16px 2px 6px;text-shadow:0 1px 0 rgba(255,255,255,.75)}
        .well{border-radius:9px;padding:3px;background:linear-gradient(180deg,#9aa2ae,#c6ccd4);
          box-shadow:inset 0 2px 5px rgba(0,0,0,.45), 0 1px 0 rgba(255,255,255,.7)}
        .well input{width:100%;border:0;outline:0;border-radius:6px;padding:11px 13px;font-size:14px;
          color:#20242b;background:linear-gradient(180deg,#f4f6f8,#e6e9ee);box-shadow:inset 0 1px 3px rgba(0,0,0,.18);
          font-family:ui-monospace,Menlo,Consolas,monospace}
        .well.sm input{padding:8px 10px;font-size:12px}
        .key{width:100%;margin-top:16px;padding:13px;border-radius:10px;border:1px solid #8a6a1e;cursor:pointer;
          font-size:12px;font-weight:800;letter-spacing:.24em;color:#2f2408;
          background:linear-gradient(180deg,#f6df9b,#e3b94f 46%,#c99a2e);
          box-shadow:0 4px 0 #8a6a1e, 0 6px 12px rgba(0,0,0,.3), inset 0 1px 0 rgba(255,255,255,.8);
          text-shadow:0 1px 0 rgba(255,255,255,.5);transition:transform .16s ease, box-shadow .16s ease}
        .key:active{transform:translateY(3px);box-shadow:0 1px 0 #8a6a1e, inset 0 3px 8px rgba(90,66,16,.45)}
        .key.sm{width:auto;padding:9px 16px;font-size:10.5px;margin-top:0;letter-spacing:.16em}
        .key.warn{background:linear-gradient(180deg,#e8b1a1,#c96a52 46%,#a34832);border-color:#7e2f1c;
          box-shadow:0 4px 0 #7e2f1c, 0 6px 12px rgba(0,0,0,.3), inset 0 1px 0 rgba(255,255,255,.6);color:#33130a}
        .status{margin-top:12px;font-size:10.5px;letter-spacing:.2em;font-weight:800;font-family:ui-monospace,monospace}
        .sok{color:#1d7a35}.sno{color:#a3352b}
        .row{display:flex;align-items:center;gap:10px;padding:9px 12px;margin-bottom:6px;border-radius:8px;
          background:repeating-linear-gradient(90deg, rgba(120,100,60,.05) 0 1px, transparent 1px 9px),linear-gradient(180deg,#f7f0dc,#efe5c9);
          border:1px solid #b3a179;box-shadow:0 2px 4px rgba(0,0,0,.22), inset 0 1px 0 rgba(255,255,255,.85);font-size:12px}
        .id{font-family:ui-monospace,monospace;font-weight:800;color:#3b2f18}
        .nm{flex:1;color:#7a6c4c;font-size:11px}
        .del{padding:5px 10px;border-radius:6px;border:1px solid #8d5b4b;background:linear-gradient(180deg,#e8b1a1,#c96a52);
          color:#33130a;font-size:9px;font-weight:800;letter-spacing:.14em;cursor:pointer;
          box-shadow:0 2px 0 #8d5b4b, inset 0 1px 0 rgba(255,255,255,.6);text-shadow:0 1px 0 rgba(255,255,255,.4)}
        .del:active{transform:translateY(2px);box-shadow:none}
        .grid{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
        .grid .well.sm{flex:1;min-width:120px}
        .chk{display:flex;align-items:center;gap:6px;font-size:10px;letter-spacing:.14em;color:#5c6472;font-weight:700}
        .panel{position:relative;padding:12px;border-radius:10px;max-height:240px;overflow-y:auto;
          background:repeating-linear-gradient(0deg, rgba(255,255,255,.03) 0 1px, transparent 1px 3px),linear-gradient(180deg,#0d120e,#080b09);
          box-shadow:inset 0 3px 12px rgba(0,0,0,.9), 0 1px 0 rgba(255,255,255,.35);
          color:#79f89b;font-family:ui-monospace,Menlo,Consolas,monospace}
        .lr{font-size:11px;margin-bottom:9px;word-break:break-all;position:relative;padding-left:16px;line-height:1.5;text-shadow:0 0 6px rgba(121,248,155,.22)}
        .lr.dim{color:#5f8f6e;opacity:.7}
        .dot{position:absolute;left:0;top:4px;width:7px;height:7px;border-radius:50%}
        .dot.g{background:#79f89b;box-shadow:0 0 6px #79f89b}.dot.r{background:#ff8d7a;box-shadow:0 0 6px #ff8d7a}
        .lr code{display:block;color:#c8f7d4;font-size:10px}
        .lr b{font-weight:700}
        .back{text-align:center;margin:18px 0 0;font-size:11px}
        .back a{color:#5c6472;text-decoration:none;letter-spacing:.16em;font-weight:700;text-shadow:0 1px 0 rgba(255,255,255,.75)}
      `}</style>
    </div>
  );
}
