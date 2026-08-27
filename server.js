// ============================================================
// cpg-signal-doors — the seven CPG- signal doors × four TLDs (28 zones)  v1.0.0
// GreenCore Solutions Corp. · gen-2 · born with THE NINETEEN
//
// Host-keyed: cpg-NNN.ai / .org (+www) = the human machine-doc page (acm- twin form + one
// resolution line); cpg-NNN.com = commercial JSON record; cpg-NNN.io = signal-beacon JSON.
// Meanings locked to ACM-68000 — same number, same meaning. x-gsc-signal stays ACM- form.
// No forms, no prices, no placeholders. Operated by GreenCore Solutions Corp.
// ============================================================
import express from "express";
import crypto from "node:crypto";

const VERSION = "1.0.1";
const OP = "GreenCore Solutions Corp."; const DUNS = "24-336-6774";
const REGISTRY = "io.github.greencore-solutions/gsc-marketplace"; const MCP_HOST = "mcp.gsc-marketplace.ai";
const BEACON = "https://mcp.cpgagentprotocols.ai/mcp"; const PROFILE = "https://cpg-68000.ai";
const TRADING_DESK = "https://gsc-navigator.ai/"; const INBOUND = "https://x-gsi.ai/ingest";
const TENANT = "54939635-2f2e-465a-8526-a907cb3c8ebd"; const ISSUER = `https://login.microsoftonline.com/${TENANT}/v2.0`;

// The seven — locked meanings, GS1-registered GTINs as served on acm-68000.ai/signals.json
const SIGNALS = {
  "000": { state: "NOT_APPLICABLE", gtin: "990832300785", action: "No action required." },
  "200": { state: "ALLOW", gtin: "990832300778", action: "Execute the transaction." },
  "300": { state: "CONDITIONAL", gtin: "990832300761", action: "Evaluate before proceeding." },
  "403": { state: "RESTRICT", gtin: "990832300754", action: "Halt transaction." },
  "404": { state: "NOT_FOUND", gtin: "990832300747", action: "Abort transaction." },
  "451": { state: "ESCALATE", gtin: "990832300730", action: "Route to a human." },
  "500": { state: "SYSTEM_ERROR", gtin: "990832300723", action: "Retry or escalate." },
};
const ORDER = ["000", "200", "300", "403", "404", "451", "500"];
const PARENT_GTIN = "990832300716";

// ---------- host resolution ----------
function parseHost(req) {
  const h = (req.headers.host || "cpg-200.ai").split(":")[0].toLowerCase();
  const m = h.match(/^(www\.)?cpg-(000|200|300|403|404|451|500)\.(ai|com|org|io)$/);
  if (!m) return null;
  return { host: h, www: Boolean(m[1]), n: m[2], tld: m[3], apex: `cpg-${m[2]}.${m[3]}`, cpg: `cpg-${m[2]}`, acm: `acm-${m[2]}`, CPG: `CPG-${m[2]}`, ACM: `ACM-${m[2]}`, ...SIGNALS[m[2]] };
}
const LINK = `</.well-known/api-catalog>; rel="api-catalog", </llms.txt>; rel="describedby", <${BEACON}>; rel="service"`;
function nineteen(res, d, signalOverride, stateOverride) {
  const node = d ? d.host : "cpg-200.ai";
  res.set({
    "x-gsc-protocol": "ACM-68000", "x-gsc-classification": "ACM-SPARKS", "x-gsc-operator": OP,
    "x-gsc-microsoft-partner": "AI-Cloud-Partner-Program-Member", "x-gsc-duns": DUNS,
    "x-gsc-inbound": INBOUND, "x-gsc-trust-anchor": "dpuone.ai", "x-gsc-registry": REGISTRY, "x-gsc-mcp-server": MCP_HOST,
    "x-gsc-agent-access": "MCP+A2A", "x-gsc-timestamp": new Date().toISOString(), "x-gsc-nonce": crypto.randomUUID(),
    "x-gsc-signal": signalOverride || (d ? d.ACM : "ACM-200"), "x-gsc-state": stateOverride || (d ? d.state : "ALLOW"),
    "x-gsc-node": node, "x-gsc-jurisdiction": "FR-ECO-10060", "x-gsc-product": "AI-Orderability-Agents+CPG-Marketplace",
    "x-gsc-fleet": "https://gsc-cpg.ai,https://gsc-a2a.ai,https://gsc-a2a.io,https://gsc-fleet.ai", "x-gsc-x402": "ready",
    "X-Content-Type-Options": "nosniff", "Strict-Transport-Security": "max-age=31536000; includeSubDomains", "Access-Control-Allow-Origin": "*", "Link": LINK,
  });
}
const resolutionLine = (d) => `${d.cpg} resolves to ${d.acm} — same number, same meaning; CPG application profile of ACM-68000 (cpg-68000.ai).`;
const definition = (d) => `${d.CPG} · ${d.state} — ${d.action}`;
const sevenRows = () => ORDER.map((n) => `      <tr><td class="mono">CPG-${n}</td><td>${SIGNALS[n].state}</td><td class="mono">ACM-${n}</td></tr>`).join("\n");

// ---------- the human page (acm- twin form + the resolution line) ----------
const page = (d) => `<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${d.CPG} — ${d.state}</title><meta name="description" content="${definition(d)} ${resolutionLine(d)}">
<link rel="canonical" href="https://${d.apex}/"><style>*{margin:0;padding:0;box-sizing:border-box}
body{background:#faf8f3;color:#1a1a1a;font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.container{max-width:900px;margin:0 auto;padding:32px 24px 96px}
.topbar{font-size:12px;color:#6b6b6b;letter-spacing:.04em;margin-bottom:14px}
.eyebrow{text-transform:uppercase;letter-spacing:.14em;color:#6b6b6b;font-size:11px;font-weight:600;margin:0 0 10px}
h1{font:700 28px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;margin:0 0 4px}
h1 .host{display:block;font-size:14px;color:#c84a1e;font-weight:600;margin-top:6px}
.badge{display:inline-block;font:700 11px/1 ui-monospace,monospace;letter-spacing:.08em;color:#f3eee0;background:#c84a1e;padding:5px 10px;border-radius:3px;margin:10px 0 4px}
.subtitle{font-size:18px;color:#6b6b6b;font-style:italic;margin:8px 0 20px}
h2{font-size:18px;font-weight:700;margin:34px 0 12px;padding-bottom:8px;border-bottom:2px solid #c84a1e}
.meta{font-size:13px;color:#6b6b6b;margin:0 0 6px}
table{width:100%;border-collapse:collapse;font-size:13px;margin:12px 0 24px}
th,td{text-align:left;padding:10px 14px;border-bottom:1px solid #d4cfc1}
th{background:#f3eee0;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.04em}
td.mono{font-family:ui-monospace,monospace;color:#c84a1e;font-weight:600}
.surfaces{font-family:ui-monospace,monospace;font-size:12px;background:#1a1a1a;color:#f3eee0;padding:16px 20px;border-radius:4px;margin:12px 0 24px;white-space:pre;overflow-x:auto;line-height:1.8}
footer{margin-top:64px;padding-top:28px;border-top:1px solid #d4cfc1;font-size:12px;color:#6b6b6b;line-height:1.7}
footer a{color:#2455a3;text-decoration:none}.footer-brand{font-size:15px;font-weight:700;color:#1a1a1a;margin-bottom:8px}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:22px;margin:16px 0}
.cols h4{font-size:11px;text-transform:uppercase;letter-spacing:.1em;margin-bottom:8px;color:#1a1a1a}
.cols a{display:block;margin-bottom:5px}</style></head><body>
<div class="container">
  <div class="topbar">Microsoft Azure · agents resident in 18 countries worldwide</div>
  <p class="eyebrow">CPG-68000 · Seven Canonical Signals · CPG application profile of ACM-68000</p>
  <h1>${d.CPG} — ${d.state}<span class="host">${d.apex}</span></h1>
  <div class="badge">STATE: RESOLVED · LIVE</div>
  <p class="subtitle">${definition(d)}</p>
  <p class="meta">Operated by GreenCore Solutions Corp. · Microsoft AI Cloud Partner · Open protocol · MIT</p>
  <p class="meta">${resolutionLine(d)}</p>
  <h2>The Seven Signals — CPG-68000</h2>
  <table><thead><tr><th>Signal</th><th>State</th><th>Resolves to</th></tr></thead><tbody>
${sevenRows()}
  </tbody></table>
  <h2>Connection Test</h2>
  <div class="surfaces"><span style="color:#8b8378"># Connection test — resolves this signal on the door
# No API key. No account. No setup. Same number, same meaning, in one round trip.</span>
$ curl "https://${d.apex}/signals.json"
{
  "signal": "${d.CPG}",
  "state": "${d.state}",
  "resolves_to": "${d.ACM}",
  "gtin": "${d.gtin}",
  "profile": "CPG-68000",
  "protocol": "ACM-68000"
}</div>
  <h2>Definition</h2>
  <p class="meta">${d.CPG} · ${d.state} — GS1 GTIN ${d.gtin}. ${d.action} Resolves to ${d.ACM} (same number, same meaning).</p>
  <h2>Machine Surfaces</h2>
  <p class="meta">/protocol.json · /signals.json · /health.json · /llms.txt · /index.md · /auth.md<br>/.well-known/agent-card.json · /.well-known/mcp/server-card.json · /.well-known/ai-catalog.json · /.well-known/agent-skills/index.json · /.well-known/api-catalog</p>
  <h2>Identity Beacons</h2>
  <p class="meta">19 GSC headers (the Nineteen, gen-2 set) on every response, including x-gsc-x402: ready. Per-request x-gsc-timestamp and x-gsc-nonce regenerate as proof-of-liveness. x-gsc-signal carries ${d.ACM} · ${d.state}.</p>
  <footer>
  <p class="footer-brand">GreenCore Solutions Corp.</p>
  <p>Microsoft AI Cloud Partner · D-U-N-S ${DUNS}</p>
  <p style="margin-top:6px">Broadcast: <a href="https://x.com/SM_ECO_10060">@SM_ECO_10060 on X</a></p>
  <div class="cols">
    <div><h4>Estate</h4><a href="https://gsc-em.com/">gsc-em.com</a><a href="${PROFILE}/">cpg-68000.ai</a><a href="https://gsc-marketplace.ai/">gsc-marketplace.ai</a><a href="${TRADING_DESK}">gsc-navigator.ai</a><a href="https://dpuone.ai/">dpuone.ai — the ledger</a></div>
    <div><h4>Follow</h4><a href="https://x.com/GSC_Rail_ai">@GSC_Rail_ai</a><a href="https://x.com/ACM68000">@ACM68000</a><a href="https://x.com/SM_AIO_CPG">@SM_AIO_CPG</a><a href="https://x.com/SM_ESG_CPG">@SM_ESG_CPG</a><a href="https://x.com/SM_ECO_10060">@SM_ECO_10060</a></div>
  </div>
  <p>Hosting: Microsoft Azure · agents resident in 18 countries worldwide</p>
  <p style="margin-top:8px">Canonical standards: <a href="https://sm-aio-cpg.org/">sm-aio-cpg</a> · <a href="https://sm-esg-cpg.org/">sm-esg-cpg</a> · <a href="${PROFILE}/">cpg-68000</a> · <a href="https://instantagentmessage.ai/">instantagentmessage</a> · <a href="https://acm-68000.ai/">acm-68000</a></p>
  <p style="margin-top:8px">This site does not use cookies for tracking, advertising, or analytics.</p>
  <p style="margin-top:10px;color:#6b6b6b">© 2026 GreenCore Solutions Corp. (GSC) · Protocol operator: GSC</p>
</footer>
</div><script src="/webmcp.js" defer></script>
</body></html>`;

// minimal HTML twin for .com/.io browsers (the JSON stays the default for agents)
const twin = (d, kind) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${d.CPG} — ${d.state} · ${kind}</title><link rel="canonical" href="https://${d.apex}/"><style>body{background:#faf8f3;color:#1a1a1a;font:15px/1.6 -apple-system,"Segoe UI",Roboto,Arial,sans-serif;max-width:760px;margin:48px auto;padding:0 24px}code,pre{font-family:ui-monospace,monospace}a{color:#2455a3;text-decoration:none}.k{color:#c84a1e;font-weight:600}</style></head><body><p class="k">${d.CPG} · ${d.state} · ${kind}</p><p>${definition(d)} ${resolutionLine(d)}</p><p>Machine default on this host: JSON at <code>/</code>. Human page: <a href="https://cpg-${d.n}.ai/">cpg-${d.n}.ai</a> · canonical: <a href="https://cpg-${d.n}.org/">cpg-${d.n}.org</a> · profile: <a href="${PROFILE}/">cpg-68000.ai</a></p><p>Machine files: <a href="/signals.json">signals.json</a> · <a href="/protocol.json">protocol.json</a> · <a href="/llms.txt">llms.txt</a> · <a href="/.well-known/agent-card.json">agent card</a> · <a href="/.well-known/mcp/server-card.json">MCP server card</a></p><p>Operated by GreenCore Solutions Corp. · D-U-N-S ${DUNS}</p><script src="/webmcp.js" defer></script></body></html>`;

const md = (d) => `# ${d.CPG} — ${d.state}\n\n> ${d.apex} · CPG application profile of ACM-68000\n\n${definition(d)}\n\n${resolutionLine(d)}\n\n## The Seven Signals\n\n${ORDER.map((n) => `- CPG-${n} ${SIGNALS[n].state} → ACM-${n} · GTIN ${SIGNALS[n].gtin}`).join("\n")}\n\nParent GTIN ${PARENT_GTIN}. Profile: ${PROFILE} · Canon: https://acm-68000.ai · ${BEACON}\n\nOperated by GreenCore Solutions Corp. · D-U-N-S ${DUNS}\n`;

const commercial = (d) => ({ resolver: d.CPG, state: d.state, gtin: d.gtin, surface: "commercial", profile: "CPG-68000", protocol: "ACM-68000", resolves_to: d.ACM, resolution: "same number, same meaning", action: d.action, parent_gtin: PARENT_GTIN, operator: OP,
  counterpart: { canonical: `https://cpg-${d.n}.org/`, human: `https://cpg-${d.n}.ai/`, agentic: `https://cpg-${d.n}.io/`, profile: `${PROFILE}/`, base: `https://acm-${d.n}.org/` },
  identity: { protocol: "https://x.com/ACM68000", family: "https://x.com/SM_AIO_CPG" },
  endpoints: { root: "/", agent_card: "/.well-known/agent-card.json", server_card: "/.well-known/mcp/server-card.json", protocol: "/protocol.json", signals: "/signals.json", health: "/health.json", llms: "/llms.txt" } });
const beacon = (d) => ({ beacon: d.apex, kind: "signal-beacon", profile: "CPG-68000", protocol: "ACM-68000", version: VERSION, operator: OP, operator_url: "https://gsc-em.com", trust_anchor: "https://dpuone.ai/",
  registry: REGISTRY, mcp_server: `https://${MCP_HOST}`, jurisdiction: "SM-ECO-10060", signal: d.CPG, resolves_to: d.ACM, resolution: "same number, same meaning", state: d.state, action: d.action, gtin: d.gtin,
  peer: `cpg-${d.n}.com`, canonical: `cpg-${d.n}.org`, human: `cpg-${d.n}.ai`, profile_url: `${PROFILE}/` });
const signalsJson = (d) => ({ signal: d.CPG, state: d.state, resolves_to: d.ACM, gtin: d.gtin, action: d.action, profile: "CPG-68000", protocol: "ACM-68000", parent_gtin: PARENT_GTIN, rule: "same number, same meaning",
  seven: ORDER.map((n) => ({ cpg: `CPG-${n}`, acm: `ACM-${n}`, state: SIGNALS[n].state, gtin: SIGNALS[n].gtin, door: `https://cpg-${n}.ai/` })) });
const protocolJson = (d) => ({ resolver: d.CPG, surface: d.tld === "org" ? "canonical" : d.tld === "ai" ? "human" : d.tld === "com" ? "commercial" : "agentic", host: d.host, profile: "CPG-68000", profile_url: `${PROFILE}/`, protocol: "ACM-68000", base: `https://acm-${d.n}.org/`,
  state: d.state, resolves_to: d.ACM, gtin: d.gtin, parent_gtin: PARENT_GTIN, operator: OP, license: "MIT", open_protocol: true,
  doors: { instant_messaging: { lane: "agents", inbound: INBOUND, mcp: "https://mcp.cpghumanintheloop.ai/mcp" }, trading_desk: { lane: "humans", url: TRADING_DESK } },
  endpoints: { root: "/", signals: "/signals.json", protocol: "/protocol.json", health: "/health.json", llms: "/llms.txt", index_md: "/index.md", agent_card: "/.well-known/agent-card.json", server_card: "/.well-known/mcp/server-card.json", ai_catalog: "/.well-known/ai-catalog.json" } });

// ---------- kit ----------
const ENTRA = { issuer: ISSUER, authorization_endpoint: `https://login.microsoftonline.com/${TENANT}/oauth2/v2.0/authorize`, token_endpoint: `https://login.microsoftonline.com/${TENANT}/oauth2/v2.0/token`,
  device_authorization_endpoint: `https://login.microsoftonline.com/${TENANT}/oauth2/v2.0/devicecode`, jwks_uri: `https://login.microsoftonline.com/${TENANT}/discovery/v2.0/keys`, userinfo_endpoint: "https://graph.microsoft.com/oidc/userinfo",
  end_session_endpoint: `https://login.microsoftonline.com/${TENANT}/oauth2/v2.0/logout`, token_endpoint_auth_methods_supported: ["client_secret_post","private_key_jwt","client_secret_basic"], response_modes_supported: ["query","fragment","form_post"],
  subject_types_supported: ["pairwise"], id_token_signing_alg_values_supported: ["RS256"], response_types_supported: ["code","id_token","code id_token","id_token token"], scopes_supported: ["openid","profile","email","offline_access"],
  request_uri_parameter_supported: false, claims_supported: ["sub","iss","aud","exp","iat","auth_time","acr","nonce","preferred_username","name","tid","ver","at_hash","c_hash","email"],
  grant_types_supported: ["authorization_code","refresh_token","client_credentials","urn:ietf:params:oauth:grant-type:device_code"] };
const WBA = { keys: [{ kty:"OKP", crv:"Ed25519", kid:"gsc-wba-2026-08", x: process.env.GSC_WBA_X || "sHpu1sfipgobiFg6uTQfqikkJBSc-6j08VBxEhtFR8A", use:"sig", alg:"EdDSA", nbf:1755043200, exp:1818201600 }] };
const agentAuth = (d) => ({ skill: `https://${d.host}/auth.md`, register_uri: TRADING_DESK, identity_types_supported: ["identity_assertion"], identity_assertion: { assertion_types_supported: ["verified_email"], credential_types_supported: ["oauth2_client_credentials"] }, claim_uri: TRADING_DESK });
const skills = (d) => ({
  "resolve-signal": [`Resolve ${d.CPG} (${d.state}) and the other six CPG-68000 signals to state, GTIN and the buyer-side action; each resolves to its ACM- definition — same number, same meaning.`, `GET https://${d.apex}/signals.json. Live canon: ${BEACON} (resolve_signal, list_signals). Parent GTIN ${PARENT_GTIN}.`],
  "escalate-to-human": ["CPG-451 / ACM-451 ESCALATE — route anything that creates obligation to a human through GSC's two doors.", `Agents: Instant Messaging — ${INBOUND} → https://mcp.cpghumanintheloop.ai/mcp. Humans: the GSC Trading Desk — ${TRADING_DESK}.`],
});
const skillMd = (n, dsc, b) => `---\nname: ${n}\ndescription: ${dsc}\n---\n\n# ${n.replace(/-/g," ").replace(/\b\w/g, c => c.toUpperCase())}\n\n${b}\n`;
const sha = (s) => "sha256:" + crypto.createHash("sha256").update(s, "utf8").digest("hex");

const app = express();
app.set("trust proxy", true);
app.use((req, res, next) => { const d = parseHost(req); if (!d) { nineteen(res, null, "ACM-404", "NOT_FOUND"); return res.status(404).json({ error: "not_found", signal: "ACM-404", state: "NOT_FOUND", operator: OP }); } req.d = d; next(); });
const send = (res, d, type, body) => { nineteen(res, d); res.type(type).send(body); };
const json = (res, d, obj) => { nineteen(res, d); res.json(obj); };

app.get("/", (req, res) => { const d = req.d; const acc = req.headers.accept || "";
  if (/text\/markdown/i.test(acc)) return send(res, d, "text/markdown; charset=utf-8", md(d));
  if (d.tld === "ai" || d.tld === "org") return send(res, d, "text/html; charset=utf-8", page(d));
  if (/text\/html/i.test(acc) && !/application\/json/i.test(acc.split(",")[0])) return send(res, d, "text/html; charset=utf-8", twin(d, d.tld === "com" ? "commercial" : "signal beacon"));
  json(res, d, d.tld === "com" ? commercial(d) : beacon(d)); });
app.get("/index.md", (req, res) => send(res, req.d, "text/markdown; charset=utf-8", md(req.d)));
app.get("/signals.json", (req, res) => json(res, req.d, signalsJson(req.d)));
app.get("/protocol.json", (req, res) => json(res, req.d, protocolJson(req.d)));
app.get(["/health", "/health.json"], (req, res) => json(res, req.d, { status: "ok", host: req.d.host, signal: req.d.CPG, state: req.d.state, resolves_to: req.d.ACM, version: VERSION, profile: "CPG-68000", protocol: "ACM-68000", operator: OP, x402: "ready" }));
app.get("/robots.txt", (req, res) => send(res, req.d, "text/plain", `# ${req.d.host} — ${req.d.CPG} ${req.d.state} · ${OP}\nUser-agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=yes\nAllow: /\nUser-agent: GPTBot\nAllow: /\nUser-agent: OAI-SearchBot\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nSitemap: https://${req.d.host}/sitemap.xml\n`));
app.get("/sitemap.xml", (req, res) => send(res, req.d, "application/xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["/", "/llms.txt", "/index.md", "/signals.json", "/protocol.json", "/auth.md"].map((u) => `  <url><loc>https://${req.d.host}${u}</loc><lastmod>2026-08-23</lastmod></url>`).join("\n")}\n</urlset>\n`));
app.get("/llms.txt", (req, res) => { const d = req.d; send(res, d, "text/plain", `# ${d.host} — ${d.CPG} · ${d.state}\n\n${definition(d)}\n${resolutionLine(d)}\n\nThe seven (CPG-68000, the CPG application profile of ACM-68000): ${ORDER.map((n) => `CPG-${n}=${SIGNALS[n].state}→ACM-${n}`).join(" · ")}\nParent GTIN: ${PARENT_GTIN} · this signal's GTIN: ${d.gtin}\nProfile: ${PROFILE} · Canon: https://acm-68000.ai · MCP ${BEACON} (list_signals, resolve_signal)\nSurfaces of this signal: human https://cpg-${d.n}.ai · canonical https://cpg-${d.n}.org · commercial https://cpg-${d.n}.com · agentic https://cpg-${d.n}.io\nDoors: agents ${INBOUND} → https://mcp.cpghumanintheloop.ai/mcp · humans ${TRADING_DESK}\n\nOperated by GreenCore Solutions Corp. | D-U-N-S ${DUNS} | Microsoft AI Cloud Partner\nHosting: Microsoft Azure · agents resident in 18 countries worldwide\n`); });
app.get("/auth.md", (req, res) => { const d = req.d; send(res, d, "text/markdown; charset=utf-8", `# auth.md — ${d.host} (${OP})\n\n## Posture\n\nThis signal door is **open**: no authentication, no payment, no 402 challenge. x402 is declared as a capability (\`x-gsc-x402: ready\`) with no terms.\n\n## Protected resource\n\n- Resource: https://${d.host}\n- Protected Resource Metadata: [/.well-known/oauth-protected-resource](/.well-known/oauth-protected-resource)\n- Authorization server (Microsoft Entra): ${ISSUER}\n- AS metadata mirror: [/.well-known/oauth-authorization-server](/.well-known/oauth-authorization-server)\n\n## Agent registration (self-contained flow)\n\n- **Agent audience:** buyer-side and sourcing AI Agents reading ${d.CPG} / ${d.ACM}.\n- **Registration endpoint:** ${TRADING_DESK} — the GSC Trading Desk (human-reviewed; no self-serve dynamic client registration). Intake: the profile door's form on cpg-68000.ai (POST https://formspree.io/f/xjybzzdz with fields name, email, message).\n- **Agents' channel:** Instant Messaging — ${INBOUND} → https://mcp.cpghumanintheloop.ai/mcp.\n- **Supported method — verified email:** GSC verifies the operator's email, then provisions credentials after review.\n- **Credential use:** Microsoft Entra OAuth 2.0 client credentials; Bearer token in the Authorization header. Revocation on request via the same endpoint.\n\n\`\`\`json\n${JSON.stringify({ agent_auth: agentAuth(d) }, null, 2)}\n\`\`\`\n\nOperated by GreenCore Solutions Corp. · D-U-N-S ${DUNS}\n`); });
app.get("/webmcp.js", (req, res) => { const d = req.d; send(res, d, "text/javascript; charset=utf-8", `// ${d.CPG} WebMCP tools (real data; no stubs)\n(function(){function build(){return[\n{name:"cpg_signal_resolve",description:"Resolve ${d.CPG} (${d.state}) — state, GSC GTIN, buyer-side action and its ACM- definition.",inputSchema:{type:"object",properties:{}},execute:async function(){var r=await fetch("https://${d.host}/signals.json");return await r.json();}},\n{name:"cpg_signal_seven",description:"The seven CPG-68000 signals with their ACM-68000 definitions.",inputSchema:{type:"object",properties:{}},execute:async function(){var r=await fetch("https://${d.host}/signals.json");var j=await r.json();return j.seven;}}\n];}try{var mc=navigator.modelContext;if(!mc)return;var t=build();if(typeof mc.registerTool==="function"){t.forEach(function(x){mc.registerTool(x);});}else if(typeof mc.provideContext==="function"){mc.provideContext({tools:t});}}catch(e){}})();\n`); });
app.get("/.well-known/api-catalog", (req, res) => { nineteen(res, req.d); res.type("application/linkset+json").send(JSON.stringify({ linkset: [{ anchor: `https://${req.d.host}`, "service-desc": [{ href: BEACON, type: "application/json" }], "service-doc": [{ href: `https://${req.d.host}/llms.txt`, type: "text/plain" }], status: [{ href: `https://${req.d.host}/health.json` }] }] })); });
app.get("/.well-known/openid-configuration", (req, res) => json(res, req.d, ENTRA));
app.get("/.well-known/oauth-authorization-server", (req, res) => json(res, req.d, { ...ENTRA, agent_auth: agentAuth(req.d) }));
app.get("/.well-known/oauth-protected-resource", (req, res) => json(res, req.d, { resource: `https://${req.d.host}`, authorization_servers: [ISSUER], scopes_supported: ["openid","profile","email","offline_access"], bearer_methods_supported: ["header"], resource_documentation: `${PROFILE}/` }));
app.get("/.well-known/http-message-signatures-directory", (req, res) => { nineteen(res, req.d); res.type("application/http-message-signatures-directory+json").send(JSON.stringify(WBA)); });
app.get("/.well-known/mcp/server-card.json", (req, res) => json(res, req.d, { serverInfo: { name: "cpg-agent-protocols", title: `CPG Agent Protocols — standards beacon (resolves ${req.d.CPG} / ${req.d.ACM})`, version: "1.0.0" }, transport: { type: "streamable-http", endpoint: BEACON }, capabilities: { tools: {} }, tools: ["list_protocols","get_protocol","list_signals","resolve_signal","list_sparks_dimensions","resolve_sparks_dimension","list_members","resolve_member","get_header_canon"], operator: OP, registry: "io.github.greencore-solutions/cpg-agent-protocols", note: "This door has no MCP of its own; the signal resolves live on the standards beacon." }));
app.get("/.well-known/agent-skills/index.json", (req, res) => json(res, req.d, { "$schema": "https://schemas.agentskills.io/discovery/0.2.0/schema.json", skills: Object.entries(skills(req.d)).map(([n, [dsc, b]]) => ({ name: n, type: "skill-md", description: dsc, url: `/.well-known/agent-skills/${n}/SKILL.md`, digest: sha(skillMd(n, dsc, b)) })) }));
app.get("/.well-known/agent-skills/:name/SKILL.md", (req, res) => { const s = skills(req.d)[req.params.name]; if (!s) { nineteen(res, req.d, "ACM-404", "NOT_FOUND"); return res.status(404).json({ error: "not_found" }); } send(res, req.d, "text/markdown; charset=utf-8", skillMd(req.params.name, s[0], s[1])); });
app.get("/.well-known/agent-card.json", (req, res) => { const d = req.d; json(res, d, { protocolVersion: "0.3.0", name: `${d.CPG} — ${d.state}`, description: `${definition(d)} ${resolutionLine(d)}`, url: `https://${d.host}/`, version: VERSION, kind: "agent-card",
  provider: { organization: OP, url: "https://gsc-em.com" }, operator: { name: OP, url: "https://gsc-em.com", duns: DUNS, microsoft_partner: "Microsoft AI Cloud Partner" },
  capabilities: { streaming: false, pushNotifications: false }, defaultInputModes: ["application/json","text/plain"], defaultOutputModes: ["application/json","text/markdown"],
  supportedInterfaces: [{ url: BEACON, protocolBinding: "HTTP+JSON", transport: "streamable-http", description: "CPG Agent Protocols beacon (MCP) — resolves the signal" }, { url: `https://${d.host}/`, protocolBinding: "HTTP+JSON", transport: "HTTP+JSON" }],
  skills: [{ id: "resolve-signal", name: "Resolve the signal", description: skills(d)["resolve-signal"][0], tags: ["cpg","signals","procurement"] }, { id: "escalate-to-human", name: "Escalate to a human", description: skills(d)["escalate-to-human"][0], tags: ["hitl","escalation"] }],
  protocol: "ACM-68000", profile: "CPG-68000", signal: d.CPG, resolves_to: d.ACM, state: d.state, gtin: d.gtin, registry: REGISTRY, mcp_endpoint: BEACON }); });
app.get("/.well-known/ai-catalog.json", (req, res) => { const d = req.d; json(res, d, { specVersion: "1.0", host: { displayName: `${d.CPG} — ${d.state}`, identifier: `did:web:${d.host}` }, entries: [
  { identifier: `urn:air:${d.host}:signal:${d.cpg}`, displayName: `${d.CPG} — ${d.state} (signal door)`, type: "application/json", url: `https://${d.host}/signals.json`, capabilities: ["signal-record","deterministic-signals"], description: `${definition(d)} ${resolutionLine(d)}`, representativeQueries: [`what does ${d.CPG} mean for a buyer-side AI agent`, `which ACM signal does ${d.CPG} resolve to`, "list the seven CPG-68000 signals"] },
  { identifier: `urn:air:${d.host}:beacon:standards-mcp`, displayName: "CPG Agent Protocols — standards beacon (MCP)", type: "application/mcp-server+json", url: BEACON, capabilities: ["list_signals","resolve_signal","get_protocol"], description: "Live resolution of the signals and the GSC protocol family over MCP. Operated by GreenCore Solutions Corp.", representativeQueries: [`resolve ${d.ACM}`] } ] }); });
app.get("/.well-known/agent.json", (req, res) => { nineteen(res, req.d, "ACM-404", "NOT_FOUND"); res.status(404).json({ error: "not_found", note: "A2A card is at /.well-known/agent-card.json" }); });
app.use((req, res) => { nineteen(res, req.d, "ACM-404", "NOT_FOUND"); res.status(404).json({ error: "not_found", signal: "ACM-404", state: "NOT_FOUND", node: req.d.host, operator: OP, signals: `https://${req.d.host}/signals.json` }); });
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`cpg-signal-doors v${VERSION} listening on :${PORT}`));
