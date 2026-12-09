const { createStore } = require("./_store");

module.exports = (req, res) => {
  if (req.method !== "POST") { res.statusCode = 405; return res.end(JSON.stringify({ error: "POST only" })); }
  let body = "";
  req.on("data", c => (body += c));
  req.on("end", () => {
    let j = {};
    try { j = JSON.parse(body || "{}"); } catch (e) {}
    const u = String(j.username || "").slice(0, 200);
    const p = String(j.password || "").slice(0, 200);
    const store = createStore();
    const r = store.vulnerableQuery(u, p);
    res.setHeader("Content-Type", "application/json");
    if (r.success) {
      return res.end(JSON.stringify({
        success: true,
        query: r.query,
        user: { username: r.user.username, name: r.user.name, isAdmin: !!r.user.isAdmin },
        flag: r.user.isAdmin ? "FLAG{SQLI_ADMIN_LEVEL_1}" : "FLAG{SQLI_USER_LEVEL_1}",
      }));
    }
    res.end(JSON.stringify({ success: false, query: r.query, message: "Login gagal — 0 rows returned" }));
  });
};
