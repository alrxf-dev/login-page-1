const { createStore } = require("./_store");

module.exports = (req, res) => {
  if (req.method !== "POST") { res.statusCode = 405; return res.end(JSON.stringify({ error: "POST only" })); }
  let body = "";
  req.on("data", c => (body += c));
  req.on("end", () => {
    let j = {};
    try { j = JSON.parse(body || "{}"); } catch (e) {}
    res.setHeader("Content-Type", "application/json");
    if (j.key !== "ADMIN-LAB-KEY") { res.statusCode = 403; return res.end(JSON.stringify({ error: "Admin key salah. Login SQLi sebagai admin untuk mendapatkannya." })); }
    const store = createStore();
    if (j.action === "stats") return res.end(JSON.stringify({ users: store.users(), log: store.log(), certs: store.certCount() }));
    if (j.action === "addUser") {
      if (!j.username || !j.password) { res.statusCode = 400; return res.end(JSON.stringify({ error: "username & password wajib" })); }
      store.addUser({ username: String(j.username).slice(0, 50), password: String(j.password).slice(0, 100), name: String(j.name || j.username).slice(0, 60), isAdmin: !!j.isAdmin });
      return res.end(JSON.stringify({ ok: true }));
    }
    if (j.action === "delUser") {
      if (!store.delUser(String(j.username || ""))) { res.statusCode = 400; return res.end(JSON.stringify({ error: "user tidak ada / admin utama dilindungi" })); }
      return res.end(JSON.stringify({ ok: true }));
    }
    if (j.action === "reset") { store.reset(); return res.end(JSON.stringify({ ok: true })); }
    if (j.action === "addCert") { store.addCert(String(j.name || "Anonim").slice(0, 60)); return res.end(JSON.stringify({ ok: true })); }
    res.statusCode = 400;
    res.end(JSON.stringify({ error: "unknown action" }));
  });
};
