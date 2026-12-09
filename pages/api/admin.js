import { USERS, QUERY_LOG, addCertificate, CERTIFICATES, resetUsers } from "../../lib/db";

export default function handler(req, res) {
  const { action, key } = req.body || {};
  // Admin key sederhana (flag dari login admin FLAG{SQLI_ADMIN_LEVEL_1})
  if (key !== "ADMIN-LAB-KEY") return res.status(403).json({ error: "Admin key salah. Login SQLi sebagai admin untuk mendapatkannya." });

  if (action === "stats") {
    return res.json({ users: USERS.map(u => ({ username: u.username, name: u.name, isAdmin: u.isAdmin })), log: QUERY_LOG, certs: CERTIFICATES.length });
  }
  if (action === "addUser") {
    const { username, password, name, isAdmin } = req.body;
    if (!username || !password) return res.status(400).json({ error: "username & password wajib" });
    USERS.push({ id: USERS.length + 1, username: String(username).slice(0, 50), password: String(password).slice(0, 100), name: String(name || username).slice(0, 60), isAdmin: !!isAdmin });
    return res.json({ ok: true });
  }
  if (action === "delUser") {
    const { username } = req.body;
    const i = USERS.findIndex(u => u.username === username);
    if (i === -1) return res.status(404).json({ error: "user tidak ada" });
    if (USERS[i].username === "admin") return res.status(400).json({ error: "admin utama tidak boleh dihapus" });
    USERS.splice(i, 1);
    return res.json({ ok: true });
  }
  if (action === "reset") {
    resetUsers();
    return res.json({ ok: true });
  }
  if (action === "addCert") {
    addCertificate({ name: String(req.body.name || "Anonim").slice(0, 60), at: new Date().toISOString() });
    return res.json({ ok: true });
  }
  return res.status(400).json({ error: "unknown action" });
}
