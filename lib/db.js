// ============================================================
// EDUKASI KEAMANAN — Simulasi SQL Injection Lab
// Database dummy + "SQL engine" simulasi yang sengaja VULNERABLE.
// JANGAN PERNAH lakukan ini di produksi — ini sengaja untuk latihan.
// ============================================================

export let USERS = [
  { id: 1, username: "admin", password: "admin123", isAdmin: true, name: "Administrator" },
  { id: 2, username: "guru", password: "guru2026", isAdmin: false, name: "Bu Sari (Guru)" },
  { id: 3, username: "siswa", password: "siswa123", isAdmin: false, name: "Budi (Siswa)" },
  { id: 4, username: "hacker", password: "p@ssw0rd!", isAdmin: false, name: "Test User" },
];

export let QUERY_LOG = [];
export let CERTIFICATES = [];

export function addCertificate(c) {
  CERTIFICATES.unshift(c);
  CERTIFICATES = CERTIFICATES.slice(0, 50);
}

export function resetUsers() {
  USERS = [
    { id: 1, username: "admin", password: "admin123", isAdmin: true, name: "Administrator" },
    { id: 2, username: "guru", password: "guru2026", isAdmin: false, name: "Bu Sari (Guru)" },
    { id: 3, username: "siswa", password: "siswa123", isAdmin: false, name: "Budi (Siswa)" },
    { id: 4, username: "hacker", password: "p@ssw0rd!", isAdmin: false, name: "Test User" },
  ];
}

// ------------------------------------------------------------
// !!! SIMULASI SQL VULNERABLE — string concatenation seperti
// kode nyata: "SELECT * FROM users WHERE username='$u' AND password='$p'"
// ------------------------------------------------------------
export function vulnerableQuery(usernameInput, passwordInput) {
  const raw = `SELECT * FROM users WHERE username='${usernameInput}' AND password='${passwordInput}'`;
  // Komposisi kondisi (nilai ditempel mentah — di sinilah "injection" terjadi)
  let cond = `row.username == '${usernameInput}' && row.password == '${passwordInput}'`;
  // SQL comment `--` mematikan semua kondisi setelahnya (persis SQL asli)
  const ci = cond.indexOf("--");
  if (ci !== -1) cond = cond.slice(0, ci);
  // Terjemahan SQL -> JS agar payload klasik berperilaku seperti di SQL asli
  cond = cond
    .replace(/\bOR\b/gi, "||")
    .replace(/\bAND\b/gi, "&&")
    .replace(/(?<![=!<>])(=)(?!=)/g, "==");
  let matched = null;
  try {
    const matcher = new Function("row", `try { return (${cond}); } catch(e){ return false; }`);
    matched = USERS.find(matcher) || null;
  } catch (e) {
    matched = null;
  }
  const success = !!matched;
  QUERY_LOG.unshift({
    time: new Date().toISOString().slice(11, 19),
    query: raw,
    success,
    result: matched ? matched.username : "0 rows",
  });
  QUERY_LOG = QUERY_LOG.slice(0, 30);
  return { success, user: matched, query: raw };
}
