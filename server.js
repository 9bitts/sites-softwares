import { createServer } from "node:http";
import { lookup } from "node:dns/promises";
import { createReadStream, existsSync, statSync } from "node:fs";
import { isIP } from "node:net";
import { extname, join, normalize, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { Resend } from "resend";

const ROOT = resolve(fileURLToPath(new URL(".", import.meta.url)));
const PORT = Number(process.env.PORT) || 8080;
const FROM = process.env.RESEND_FROM || "9bitts <propostas@send.9bitts.dev>";
const NOTIFY = process.env.NOTIFY_EMAIL || "diegoalbs@proton.me";
const MAX_BODY = 16 * 1024;

const BASES = new Set(["entrada", "institucional", "automacao", "sistema", "personalizado"]);
const ADDONS = new Set(["loja", "api"]);

const PLANS = {
  entrada: { price: 90, quote: false },
  institucional: { price: 150, quote: false },
  automacao: { price: 390, quote: false },
  sistema: { price: 690, quote: false },
  personalizado: { price: 1200, floor: true },
  loja: { price: 290, quote: false },
  api: { price: 290, quote: false },
};

const TITLES = {
  pt: {
    entrada: "Entrada",
    institucional: "Site institucional",
    automacao: "Automação",
    sistema: "Sistema em base pronta",
    personalizado: "Personalizado",
    loja: "Loja",
    api: "API que roda todo dia",
  },
  en: {
    entrada: "Entry",
    institucional: "Institutional website",
    automacao: "Automation",
    sistema: "System on an existing base",
    personalizado: "Custom",
    loja: "Store",
    api: "API that runs every day",
  },
  de: {
    entrada: "Einstieg",
    institucional: "Unternehmenswebsite",
    automacao: "Automatisierung",
    sistema: "System auf fertiger Basis",
    personalizado: "Individuell",
    loja: "Shop",
    api: "API, die jeden Tag läuft",
  },
};

const COPY = {
  pt: {
    lang: "pt-BR",
    perMonth: "/mês",
    from: "a partir de",
    toQuote: "A avaliar",
    visitorTitle: "Sua proposta",
    ownerTitle: "Nova proposta",
    greeting: (name) => `Olá, ${name}.`,
    introVisitor: "Esta é a proposta que você montou no site da 9bitts.",
    introOwner: "Alguém montou uma proposta no site 9bitts.",
    nameLabel: "Nome",
    emailLabel: "E-mail",
    langLabel: "Idioma do site",
    itemsHeader: "Plano selecionado",
    totalLabel: "Mensalidade",
    termNote:
      "Prazo de 12 meses. Criação inclusa. Domínio .com.br: R$ 40 por ano, no nome do cliente. Hora além do plano: R$ 280, sem acumular.",
    replyVisitor: "Para seguir, responda este e-mail.",
    replyOwner: "Responder este e-mail fala direto com a pessoa.",
    visitorSubject: "Sua proposta 9bitts",
    ownerSubject: (name) => `Proposta 9bitts - ${name}`,
  },
  en: {
    lang: "en",
    perMonth: "/mo",
    from: "starting from",
    toQuote: "To be quoted",
    visitorTitle: "Your proposal",
    ownerTitle: "New proposal",
    greeting: (name) => `Hello, ${name}.`,
    introVisitor: "This is the proposal you built on the 9bitts website.",
    introOwner: "Someone built a proposal on the 9bitts website.",
    nameLabel: "Name",
    emailLabel: "Email",
    langLabel: "Site language",
    itemsHeader: "Selected plan",
    totalLabel: "Monthly fee",
    termNote:
      "12-month term. Creation included. .com.br domain: R$ 40 a year, in the client name. Hour beyond the plan: R$ 280, and it does not roll over.",
    replyVisitor: "Reply to this email to continue.",
    replyOwner: "Replying to this email reaches the person directly.",
    visitorSubject: "Your 9bitts proposal",
    ownerSubject: (name) => `9bitts proposal - ${name}`,
  },
  de: {
    lang: "de",
    perMonth: "/Monat",
    from: "ab",
    toQuote: "Nach Bewertung",
    visitorTitle: "Ihr Angebot",
    ownerTitle: "Neues Angebot",
    greeting: (name) => `Guten Tag, ${name}.`,
    introVisitor: "Dies ist das Angebot, das Sie auf der 9bitts-Website zusammengestellt haben.",
    introOwner: "Jemand hat auf der 9bitts-Website ein Angebot zusammengestellt.",
    nameLabel: "Name",
    emailLabel: "E-Mail",
    langLabel: "Sprache der Website",
    itemsHeader: "Gewählter Plan",
    totalLabel: "Monatszahlung",
    termNote:
      "Laufzeit 12 Monate. Erstellung inklusive. .com.br-Domain: R$ 40 im Jahr, auf den Namen des Kunden. Stunde über dem Plan: R$ 280, ohne Übertrag.",
    replyVisitor: "Antworten Sie auf diese E-Mail, um fortzufahren.",
    replyOwner: "Eine Antwort auf diese E-Mail erreicht die Person direkt.",
    visitorSubject: "Ihr 9bitts-Angebot",
    ownerSubject: (name) => `9bitts-Angebot - ${name}`,
  },
};

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

const BLOCKED = new Set(["server.js", "package.json", "package-lock.json", "railway.toml"]);
const hits = new Map();
const auditHits = new Map();

function json(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Content-Length": Buffer.byteLength(payload),
  });
  res.end(payload);
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
  ));
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}

function formatBRL(value) {
  return "R$ " + Number(value).toLocaleString("pt-BR");
}

function clientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length) return forwarded.split(",")[0].trim();
  return req.socket.remoteAddress || "unknown";
}

function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function readBody(req) {
  return new Promise((resolveBody, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reject(Object.assign(new Error("too_large"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolveBody(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function lineAmount(plan, copy) {
  if (plan.floor) return copy.from + " " + formatBRL(plan.price) + copy.perMonth;
  if (plan.quote) return copy.toQuote;
  return formatBRL(plan.price) + copy.perMonth;
}

function buildProposal(lang, keys) {
  const copy = COPY[lang];
  const titles = TITLES[lang];
  let monthly = 0;
  let floor = 0;
  let quote = false;
  const lines = keys.map((key) => {
    const plan = PLANS[key];
    if (plan.floor) floor += plan.price;
    else if (plan.quote) quote = true;
    else monthly += plan.price;
    return { title: titles[key], amount: lineAmount(plan, copy) };
  });
  const sum = monthly + floor;
  const prefix = floor > 0 ? copy.from + " " : "";
  let total = prefix + formatBRL(sum) + copy.perMonth;
  if (quote && sum > 0) total = copy.toQuote + " + " + prefix + formatBRL(sum) + copy.perMonth;
  else if (quote) total = copy.toQuote;
  return { lines, total };
}

function emailHtml({ lang, title, greeting, intro, rows, itemsHeader, lines, totalLabel, total, note, reply }) {
  const itemHtml = lines
    .map((line) => `<li style="margin:0 0 8px;">${esc(line.title)} — ${esc(line.amount)}</li>`)
    .join("");
  const rowHtml = rows
    .map((row) => `<p style="margin:0 0 6px;"><strong>${esc(row.label)}:</strong> ${esc(row.value)}</p>`)
    .join("");
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <title>${esc(title)}</title>
</head>
<body style="margin:0;padding:0;background:#f4f6f8;">
  <div lang="${lang}" dir="ltr" style="max-width:560px;margin:0 auto;padding:32px 24px;font-family:Arial,Helvetica,sans-serif;color:#12141a;line-height:1.5;">
    <p style="margin:0 0 8px;font-size:13px;letter-spacing:0.08em;color:#3d4654;">9BITTS</p>
    <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#12141a;">${esc(title)}</h1>
    <p style="margin:0 0 12px;">${esc(greeting)}</p>
    <p style="margin:0 0 16px;">${esc(intro)}</p>
    ${rowHtml}
    <h2 style="margin:20px 0 8px;font-size:16px;color:#12141a;">${esc(itemsHeader)}</h2>
    <ul style="margin:0 0 16px;padding-left:18px;">${itemHtml}</ul>
    <p style="margin:0 0 12px;"><strong>${esc(totalLabel)}:</strong> ${esc(total)}</p>
    <p style="margin:0 0 12px;">${esc(note)}</p>
    <p style="margin:0;">${esc(reply)}</p>
  </div>
</body>
</html>`;
}

function emailText({ greeting, intro, rows, lines, itemsHeader, totalLabel, total, note, reply }) {
  const details = rows.map((row) => `${row.label}: ${row.value}`).join("\n");
  const items = lines.map((line) => `- ${line.title}: ${line.amount}`).join("\n");
  return [greeting, "", intro, "", details, "", itemsHeader, items, "", `${totalLabel}: ${total}`, note, "", reply].join("\n");
}

async function sendBatch(resend, emails, idempotencyKey) {
  const waits = [0, 600, 1800];
  let lastError = null;
  for (let attempt = 0; attempt < waits.length; attempt += 1) {
    if (waits[attempt]) await new Promise((r) => setTimeout(r, waits[attempt]));
    const { data, error } = await resend.batch.send(emails, { idempotencyKey });
    if (!error) return { data };
    lastError = error;
    const retryable = error.name === "rate_limit_exceeded"
      || error.name === "api_error"
      || error.name === "concurrent_idempotent_requests";
    if (!retryable) break;
  }
  return { error: lastError };
}

async function handleProposal(req, res) {
  if (!process.env.RESEND_API_KEY) {
    json(res, 503, { error: "unconfigured" });
    return;
  }
  if (limited(clientIp(req))) {
    json(res, 429, { error: "rate" });
    return;
  }

  let payload;
  try {
    payload = JSON.parse(await readBody(req));
  } catch (err) {
    json(res, err.status || 400, { error: "invalid" });
    return;
  }

  if (payload && payload.company) {
    json(res, 200, { ok: true });
    return;
  }

  const name = String(payload?.name || "").trim().replace(/\s+/g, " ");
  const email = String(payload?.email || "").trim().toLowerCase();
  const lang = COPY[payload?.lang] ? payload.lang : "pt";
  const requestId = String(payload?.requestId || "");
  const keys = Array.isArray(payload?.items) ? payload.items.map((item) => String(item)) : [];

  if (name.length < 2 || name.length > 80 || !validEmail(email)) {
    json(res, 400, { error: "invalid" });
    return;
  }
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestId)) {
    json(res, 400, { error: "invalid" });
    return;
  }

  const unique = [...new Set(keys)];
  const bases = unique.filter((key) => BASES.has(key));
  const addons = unique.filter((key) => ADDONS.has(key));
  if (bases.length !== 1 || bases.length + addons.length !== unique.length) {
    json(res, 400, { error: "invalid" });
    return;
  }
  const ordered = [bases[0], ...addons.filter((key) => ADDONS.has(key))];

  const visitorCopy = COPY[lang];
  const ownerCopy = COPY.pt;
  const proposal = buildProposal(lang, ordered);
  const ownerProposal = buildProposal("pt", ordered);

  const visitorRows = [{ label: visitorCopy.nameLabel, value: name }];
  const ownerRows = [
    { label: ownerCopy.nameLabel, value: name },
    { label: ownerCopy.emailLabel, value: email },
    { label: ownerCopy.langLabel, value: lang },
  ];

  const visitor = {
    from: FROM,
    to: [email],
    replyTo: NOTIFY,
    subject: visitorCopy.visitorSubject,
    html: emailHtml({
      lang: visitorCopy.lang,
      title: visitorCopy.visitorTitle,
      greeting: visitorCopy.greeting(name),
      intro: visitorCopy.introVisitor,
      rows: visitorRows,
      itemsHeader: visitorCopy.itemsHeader,
      lines: proposal.lines,
      totalLabel: visitorCopy.totalLabel,
      total: proposal.total,
      note: visitorCopy.termNote,
      reply: visitorCopy.replyVisitor,
    }),
    text: emailText({
      greeting: visitorCopy.greeting(name),
      intro: visitorCopy.introVisitor,
      rows: visitorRows,
      lines: proposal.lines,
      itemsHeader: visitorCopy.itemsHeader,
      totalLabel: visitorCopy.totalLabel,
      total: proposal.total,
      note: visitorCopy.termNote,
      reply: visitorCopy.replyVisitor,
    }),
    tags: [{ name: "email_type", value: "proposta-cliente" }],
  };

  const owner = {
    from: FROM,
    to: [NOTIFY],
    replyTo: email,
    subject: ownerCopy.ownerSubject(name),
    html: emailHtml({
      lang: ownerCopy.lang,
      title: ownerCopy.ownerTitle,
      greeting: ownerCopy.greeting(name),
      intro: ownerCopy.introOwner,
      rows: ownerRows,
      itemsHeader: ownerCopy.itemsHeader,
      lines: ownerProposal.lines,
      totalLabel: ownerCopy.totalLabel,
      total: ownerProposal.total,
      note: ownerCopy.termNote,
      reply: ownerCopy.replyOwner,
    }),
    text: emailText({
      greeting: ownerCopy.greeting(name),
      intro: ownerCopy.introOwner,
      rows: ownerRows,
      lines: ownerProposal.lines,
      itemsHeader: ownerCopy.itemsHeader,
      totalLabel: ownerCopy.totalLabel,
      total: ownerProposal.total,
      note: ownerCopy.termNote,
      reply: ownerCopy.replyOwner,
    }),
    tags: [{ name: "email_type", value: "proposta-interna" }],
  };

  const emails = email === NOTIFY.toLowerCase() ? [owner] : [visitor, owner];
  const resend = new Resend(process.env.RESEND_API_KEY);
  const sent = await sendBatch(resend, emails, `batch-proposta/${requestId}`);
  if (sent.error) {
    console.error("resend:", sent.error.name, sent.error.message);
    json(res, 502, { error: "send_failed" });
    return;
  }
  json(res, 200, { ok: true });
}

function filePath(urlPath) {
  let pathname = "/";
  try {
    pathname = decodeURIComponent(new URL(urlPath, "http://localhost").pathname);
  } catch {
    return null;
  }
  if (pathname.includes("\0")) return null;
  const cleaned = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const full = resolve(ROOT, normalize(cleaned));
  const rel = relative(ROOT, full);
  if (rel.startsWith("..") || rel.includes(`..${sep}`) || rel.split(sep).some((part) => part.startsWith("."))) {
    return null;
  }
  if (BLOCKED.has(rel) || rel.split(sep).includes("node_modules")) return null;
  return full;
}

function isPrivateIp(raw) {
  let ip = String(raw || "").toLowerCase().replace(/^\[|\]$/g, "");
  if (ip.startsWith("::ffff:")) ip = ip.slice(7);
  if (ip === "::1" || ip === "::" || ip.startsWith("fe80:") || ip.startsWith("fc") || ip.startsWith("fd")) return true;
  if (ip.includes(":")) return false;
  const parts = ip.split(".");
  if (parts.length !== 4) return true;
  const nums = parts.map((part) => Number(part));
  if (nums.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return true;
  const [a, b] = nums;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a >= 224) return true;
  return false;
}

function auditLimited(ip) {
  const now = Date.now();
  const recent = (auditHits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 8) {
    auditHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  auditHits.set(ip, recent);
  return false;
}

function parseAuditTarget(raw) {
  let value = String(raw || "").trim();
  if (!value || value.length > 200) return null;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) value = `https://${value}`;
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.username || url.password) return null;
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  if (url.port && url.port !== "80" && url.port !== "443") return null;
  const host = url.hostname.toLowerCase().replace(/\.$/, "");
  if (!host || host === "localhost" || host.endsWith(".local") || host.endsWith(".internal") || host.endsWith(".localhost")) {
    throw Object.assign(new Error("private"), { code: "private" });
  }
  const ipKind = isIP(host);
  if (ipKind && isPrivateIp(host)) {
    throw Object.assign(new Error("private"), { code: "private" });
  }
  if (!ipKind && !host.includes(".")) return null;
  url.hash = "";
  return url;
}

async function assertPublicHost(url) {
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (isIP(host)) {
    if (isPrivateIp(host)) {
      throw Object.assign(new Error("private"), { code: "private" });
    }
    return;
  }
  let records;
  try {
    records = await lookup(host, { all: true, verbatim: true });
  } catch {
    throw Object.assign(new Error("dns"), { code: "unreachable" });
  }
  if (!records.length || records.some((rec) => isPrivateIp(rec.address))) {
    throw Object.assign(new Error("private"), { code: records.length ? "private" : "unreachable" });
  }
}

async function readHtmlSample(response) {
  const type = response.headers.get("content-type") || "";
  if (!type.includes("text/html") || !response.body) {
    await response.body?.cancel();
    return "";
  }
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  while (size < 48000) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    chunks.push(value);
  }
  await reader.cancel();
  return Buffer.concat(chunks).toString("utf8").slice(0, 48000).toLowerCase();
}

async function inspectSite(raw) {
  let current = parseAuditTarget(raw);
  if (!current) throw Object.assign(new Error("invalid"), { code: "invalid" });
  const started = Date.now();
  for (let hop = 0; hop < 4; hop += 1) {
    await assertPublicHost(current);
    let response;
    try {
      response = await fetch(current, {
        method: "GET",
        redirect: "manual",
        signal: AbortSignal.timeout(6000),
        headers: {
          "User-Agent": "9bitts-site-audit",
          Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
        },
      });
    } catch (err) {
      if (err?.name === "TimeoutError" || err?.name === "AbortError") {
        throw Object.assign(new Error("timeout"), { code: "timeout" });
      }
      throw Object.assign(new Error("unreachable"), { code: "unreachable" });
    }
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const loc = response.headers.get("location");
      await response.body?.cancel();
      if (!loc) throw Object.assign(new Error("unreachable"), { code: "unreachable" });
      current = parseAuditTarget(new URL(loc, current).href);
      if (!current) throw Object.assign(new Error("private"), { code: "private" });
      continue;
    }
    const html = await readHtmlSample(response);
    return {
      host: current.hostname,
      https: current.protocol === "https:",
      status: response.status,
      ms: Date.now() - started,
      hsts: Boolean(response.headers.get("strict-transport-security")),
      viewport: html.includes("name=\"viewport\"") || html.includes("name='viewport'"),
      contact: html.includes("<form") || html.includes("wa.me") || html.includes("whatsapp") || html.includes("mailto:"),
    };
  }
  throw Object.assign(new Error("unreachable"), { code: "unreachable" });
}

async function handleAudit(req, res) {
  if (auditLimited(clientIp(req))) {
    json(res, 429, { error: "rate" });
    return;
  }
  const requestUrl = new URL(req.url || "/", "http://localhost");
  try {
    const facts = await inspectSite(requestUrl.searchParams.get("url"));
    json(res, 200, facts);
  } catch (err) {
    const code = err?.code;
    if (code === "invalid") json(res, 400, { error: "invalid" });
    else if (code === "private") json(res, 400, { error: "private" });
    else if (code === "timeout") json(res, 504, { error: "timeout" });
    else json(res, 502, { error: "unreachable" });
  }
}

function serveStatic(req, res) {
  const target = filePath(req.url || "/");
  if (!target || !existsSync(target)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }
  const file = statSync(target).isDirectory() ? join(target, "index.html") : target;
  if (!existsSync(file) || !statSync(file).isFile()) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }
  const type = TYPES[extname(file).toLowerCase()] || "application/octet-stream";
  res.writeHead(200, { "Content-Type": type, "X-Content-Type-Options": "nosniff" });
  createReadStream(file).pipe(res);
}

const server = createServer((req, res) => {
  const pathOnly = (req.url || "/").split("?")[0];
  if (req.method === "GET" && pathOnly === "/api/audit") {
    handleAudit(req, res).catch((err) => {
      console.error(err);
      if (!res.headersSent) json(res, 500, { error: "unreachable" });
    });
    return;
  }
  if (req.method === "POST" && pathOnly === "/api/proposta") {
    handleProposal(req, res).catch((err) => {
      console.error(err);
      if (!res.headersSent) json(res, 500, { error: "send_failed" });
    });
    return;
  }
  if (req.method === "GET" || req.method === "HEAD") {
    serveStatic(req, res);
    return;
  }
  res.writeHead(405, { Allow: "GET, HEAD, POST" });
  res.end();
});

server.listen(PORT, () => {
  console.log(`9bitts listening on ${PORT}`);
});
