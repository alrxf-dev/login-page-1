// ============================================================
// EDUKASI KEAMANAN — Simulasi SQL Injection Lab (zero-dependency)
// Database dummy + "SQL engine" simulasi sengaja VULNERABLE.
// JANGAN PERNAH lakukan ini di produksi — untuk latihan saja.
// ============================================================

module.exports.createStore = () => {
  const DEFAULT_USERS = () => [
    { id: 1, username: "admin", password: "admin123", isAdmin: true, name: "Administrator" },
    { id: 2, username: "guru", password: "guru2026", isAdmin: false, name: "Bu Sari (Guru)" },
    { id: 3, username: "siswa", password: "siswa123", isAdmin: false, name: "Budi (Siswa)" },
    { id: 4, username: "hacker", password: "p@ssw0rd!", isAdmin: false, name: "Test User" },
  ];
  let USERS = DEFAULT_USERS();
  const QUERY_LOG = [];
  const CERTS = [];

  // !!! SIMULASI SQL VULNERABLE — string concatenation seperti kode nyata
  function vulnerableQuery(usernameInput, passwordInput) {
    const raw = `SELECT * FROM users WHERE username='${usernameInput}' AND password='${passwordInput}'`;
    let cond = `row.username == '${usernameInput}' && row.password == '${passwordInput}'`;
    const ci = cond.indexOf("--");
    if (ci !== -1) cond = cond.slice(0, ci); // SQL comment mematikan kondisi setelahnya
    cond = cond
      .replace(/\bOR\b/gi, "||")
      .replace(/\bAND\b/gi, "&&")
      .replace(/(?<![=!<>])(=)(?!=)/g, "==");
    let matched = null;
    try {
      const matcher = new Function("row", `try { return (${cond}); } catch(e){ return false; }`);
      matched = USERS.find(matcher) || null;
    } catch (e) { matched = null; }
    QUERY_LOG.unshift({
      time: new Date().toISOString().slice(11, 19),
      query: raw,
      success: !!matched,
      result: matched ? matched.username : "0 rows",
    });
    if (QUERY_LOG.length > 30) QUERY_LOG.pop();
    return { success: !!matched, user: matched, query: raw };
  }

  return {
    vulnerableQuery,
    users: () => USERS.map(u => ({ username: u.username, name: u.name, isAdmin: u.isAdmin })),
    log: () => QUERY_LOG,
    certCount: () => CERTS.length,
    addUser(u) { USERS.push(Object.assign({ id: USERS.length + 1 }, u)); },
    delUser(username) {
      const i = USERS.findIndex(u => u.username === username);
      if (i === -1) return false;
      if (USERS[i].username === "admin") return false;
      USERS.splice(i, 1);
      return true;
    },
    reset() { USERS = DEFAULT_USERS(); },
    addCert(name) { CERTS.unshift({ name, at: new Date().toISOString() }); if (CERTS.length > 50) CERTS.pop(); },
  };
};
