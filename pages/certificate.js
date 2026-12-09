import Head from "next/head";
import { useState } from "react";

function certSvg(name, dateStr) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const n = esc(name || "Peserta");
  const id = "LVL1-" + Date.now().toString(36).toUpperCase();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1160" height="820" viewBox="0 0 1160 820">
<defs>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n"/><feColorMatrix in="n" type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0.055"/></feComponentTransfer><feComposite operator="over" in2="SourceGraphic"/></filter>
<linearGradient id="paper" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0%" stop-color="#fbf7ec"/><stop offset="60%" stop-color="#f4ecda"/><stop offset="100%" stop-color="#ece1c8"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#d9b558"/><stop offset="45%" stop-color="#a8842f"/><stop offset="55%" stop-color="#c9a445"/><stop offset="100%" stop-color="#7d5f1e"/></linearGradient>
<radialGradient id="wax" cx="0.35" cy="0.3" r="0.85"><stop offset="0%" stop-color="#b8452f"/><stop offset="55%" stop-color="#8e2a1a"/><stop offset="100%" stop-color="#5e170d"/></radialGradient>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#2a1c0c" flood-opacity="0.35"/></filter>
<filter id="emboss"><feDropShadow dx="0" dy="1" stdDeviation="0" flood-color="#ffffff" flood-opacity="0.7"/><feDropShadow dx="0" dy="1.6" stdDeviation="0" flood-color="#6b5220" flood-opacity="0.35"/></filter>
</defs>
<g filter="url(#soft)"><rect x="30" y="26" width="1100" height="768" rx="8" fill="url(#paper)"/></g>
<rect x="30" y="26" width="1100" height="768" rx="8" fill="url(#paper)" filter="url(#grain)" opacity="0.9"/>
<rect x="58" y="54" width="1044" height="712" fill="none" stroke="url(#gold)" stroke-width="5"/>
<rect x="72" y="68" width="1016" height="684" fill="none" stroke="#7d5f1e" stroke-width="1.2" opacity="0.6"/>
<g stroke="url(#gold)" stroke-width="3" fill="none">
<path d="M58 108 H108 V58"/><path d="M1102 108 H1052 V58"/><path d="M58 712 V762 H108"/><path d="M1102 712 V762 H1052"/>
</g>
<g fill="url(#gold)"><circle cx="108" cy="58" r="4"/><circle cx="1052" cy="58" r="4"/><circle cx="108" cy="762" r="4"/><circle cx="1052" cy="762" r="4"/></g>
<text x="580" y="150" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="15" letter-spacing="8" fill="#8a6b2a" filter="url(#emboss)">ALRECT SECURITY ACADEMY</text>
<line x1="440" y1="172" x2="720" y2="172" stroke="url(#gold)" stroke-width="1.2"/>
<text x="580" y="238" text-anchor="middle" font-family="Georgia, serif" font-size="52" letter-spacing="7" fill="#3d2c14" filter="url(#emboss)">CERTIFICATE</text>
<text x="580" y="274" text-anchor="middle" font-family="Georgia, serif" font-size="17" letter-spacing="6" fill="#7a5f33">OF ACHIEVEMENT</text>
<text x="580" y="340" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="16" fill="#6d5836">awarded to</text>
<text x="580" y="408" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="56" fill="#2b1e0c">${n}</text>
<line x1="300" y1="440" x2="860" y2="440" stroke="#b99a52" stroke-width="1" stroke-dasharray="2 4"/>
<text x="580" y="492" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-weight="bold" fill="#3d2c14">SQL INJECTION — LEVEL ONE</text>
<text x="580" y="528" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" fill="#6d5836">for successfully exploiting an authentication bypass through SQL injection</text>
<text x="580" y="550" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" fill="#6d5836">and demonstrating mitigation with parameterized queries</text>
<g>
<circle cx="196" cy="646" r="46" fill="url(#wax)"/>
<circle cx="196" cy="646" r="38" fill="none" stroke="#f0c9b8" stroke-width="1.5" opacity="0.55"/>
<text x="196" y="642" text-anchor="middle" font-family="Georgia, serif" font-size="24" font-weight="bold" fill="#f6dfd2">L1</text>
<text x="196" y="662" text-anchor="middle" font-family="Georgia, serif" font-size="8" letter-spacing="2" fill="#f0c9b8">VERIFIED</text>
<path d="M168 684 L156 740 L172 726 L184 744 Z" fill="#7c2414" opacity="0.9"/>
<path d="M224 684 L236 740 L220 726 L208 744 Z" fill="#7c2414" opacity="0.9"/>
</g>
<text x="196" y="704" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#8a6b2a" letter-spacing="2">ISSUED ${dateStr}</text>
<line x1="760" y1="668" x2="980" y2="668" stroke="#8a6b2a" stroke-width="1.1"/>
<text x="870" y="694" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="19" fill="#3d2c14">Alrect</text>
<text x="870" y="712" text-anchor="middle" font-family="Georgia, serif" font-size="9.5" letter-spacing="2.5" fill="#8a6b2a">ALRECT BUG HUNTER</text>
<text x="580" y="746" text-anchor="middle" font-family="Georgia, serif" font-size="9" letter-spacing="3" fill="#a08a5e">CERTIFICATE ${id}</text>
<g opacity="0.08"><text x="580" y="600" text-anchor="middle" font-family="Georgia, serif" font-size="110" letter-spacing="18" fill="#3d2c14">ALRECT</text></g>
</svg>`;
}

export default function Certificate() {
  const [name, setName] = useState("");
  const [svg, setSvg] = useState(null);

  function gen() {
    if (!name.trim()) return;
    const d = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    setSvg(certSvg(name.trim(), d));
    fetch("/api/admin", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "addCert", name: name.trim(), key: "ADMIN-LAB-KEY" }),
    }).catch(() => {});
  }
  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    a.download = "certificate-sqli-level-1-" + name.trim().replace(/\s+/g, "-").toLowerCase() + ".svg";
    a.click();
  }

  return (
    <div className="desk">
      <Head><title>Sertifikat Prestasi — SMANDA NUSANTARA</title></Head>

      <div className="console">
        <span className="screw tl" /><span className="screw tr" /><span className="screw bl" /><span className="screw br" />

        <div className="plaque">
          <div className="plaque-top">SMANDA NUSANTARA · E-CERTIFICATE</div>
          <h1>SERTIFIKAT PRESTASI</h1>
          <div className="plaque-bottom">SQL INJECTION — LEVEL ONE</div>
        </div>

        <label className="lbl">RECIPIENT NAME</label>
        <div className="well">
          <input placeholder="type full name" value={name} onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === "Enter" && gen()} />
        </div>
        <button className="key" onClick={gen}>EMBOSS CERTIFICATE</button>

        {svg && (
          <>
            <div className="paper" dangerouslySetInnerHTML={{ __html: svg }} />
            <button className="key dark" onClick={download}>SAVE AS SVG</button>
          </>
        )}
        <p className="back"><a href="/">◂ return to console</a></p>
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
          position:relative;width:100%;max-width:780px;padding:26px 22px 24px;border-radius:24px;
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
        .plaque{margin:0 0 20px;padding:13px 10px 11px;text-align:center;border-radius:8px;
          background:linear-gradient(180deg,#2e3440,#242a34 55%,#1c2129);
          box-shadow:inset 0 1px 0 rgba(255,255,255,.14), inset 0 -2px 6px rgba(0,0,0,.6), 0 2px 0 rgba(255,255,255,.35), 0 4px 10px rgba(0,0,0,.28)}
        .plaque h1{margin:5px 0 3px;font-size:21px;letter-spacing:.26em;font-weight:800;color:#e9d6a3;
          text-shadow:0 1px 0 rgba(0,0,0,.9), 0 -1px 0 rgba(255,240,200,.18)}
        .plaque-top,.plaque-bottom{font-size:9px;letter-spacing:.24em;color:#8d97a5;font-weight:600}
        .lbl{display:block;font-size:10px;letter-spacing:.22em;color:#5c6472;font-weight:700;margin:14px 2px 6px;text-shadow:0 1px 0 rgba(255,255,255,.75)}
        .well{border-radius:9px;padding:3px;background:linear-gradient(180deg,#9aa2ae,#c6ccd4);
          box-shadow:inset 0 2px 5px rgba(0,0,0,.45), 0 1px 0 rgba(255,255,255,.7)}
        .well input{width:100%;border:0;outline:0;border-radius:6px;padding:12px 13px;font-size:15px;
          color:#20242b;background:linear-gradient(180deg,#f4f6f8,#e6e9ee);box-shadow:inset 0 1px 3px rgba(0,0,0,.18);
          font-family:Georgia,serif;font-style:italic}
        .well input::placeholder{color:#9aa2ae;font-style:italic}
        .key{width:100%;margin-top:16px;padding:14px;border-radius:10px;border:1px solid #8a6a1e;cursor:pointer;
          font-size:12px;font-weight:800;letter-spacing:.24em;color:#2f2408;
          background:linear-gradient(180deg,#f6df9b,#e3b94f 46%,#c99a2e);
          box-shadow:0 5px 0 #8a6a1e, 0 8px 16px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.8);
          text-shadow:0 1px 0 rgba(255,255,255,.5);transition:transform .16s ease, box-shadow .16s ease}
        .key:active{transform:translateY(4px);box-shadow:0 1px 0 #8a6a1e, inset 0 3px 8px rgba(90,66,16,.45)}
        .key.dark{margin-top:0;color:#dfe3ea;border-color:#4b5361;
          background:linear-gradient(180deg,#5b6472,#3c434f 55%,#2c323c);
          box-shadow:0 5px 0 #232830, 0 8px 16px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.18);
          text-shadow:0 -1px 0 rgba(0,0,0,.5)}
        .key.dark:active{transform:translateY(4px);box-shadow:0 1px 0 #232830, inset 0 3px 8px rgba(0,0,0,.5)}
        .paper{margin-top:22px;border-radius:6px;overflow:hidden;
          box-shadow:0 22px 40px rgba(0,0,0,.5), 0 4px 10px rgba(0,0,0,.35)}
        .paper svg{display:block;width:100%;height:auto}
        .back{text-align:center;margin:18px 0 0;font-size:11px}
        .back a{color:#5c6472;text-decoration:none;letter-spacing:.16em;font-weight:700;text-shadow:0 1px 0 rgba(255,255,255,.75)}
      `}</style>
    </div>
  );
}
