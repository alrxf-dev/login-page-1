import { vulnerableQuery, USERS, QUERY_LOG } from "../../lib/db";

export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const { username = "", password = "" } = req.body || {};
  const u = String(username).slice(0, 200);
  const p = String(password).slice(0, 200);
  const r = vulnerableQuery(u, p);
  if (r.success) {
    return res.json({
      success: true,
      query: r.query,
      user: { username: r.user.username, name: r.user.name, isAdmin: !!r.user.isAdmin },
      flag: r.user.isAdmin ? "FLAG{SQLI_ADMIN_LEVEL_1}" : "FLAG{SQLI_USER_LEVEL_1}",
    });
  }
  return res.json({ success: false, query: r.query, message: "Login gagal — 0 rows returned" });
}
