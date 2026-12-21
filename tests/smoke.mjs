import assert from "node:assert/strict";
import { createHash, randomInt } from "node:crypto";
import { readFileSync } from "node:fs";
import site from "../worker/index.js";

const base = "https://bento-sync.example";
const code = String(randomInt(100000, 1000000));
const records = new Map();
const bucket = {
  async get(key) {
    if (!records.has(key)) return null;
    return { text: async () => records.get(key) };
  },
  async put(key, value) { records.set(key, String(value)); },
  async delete(key) { records.delete(key); },
};
const env = {
  BENTO_SYNC_PASSWORD_SHA256: createHash("sha256").update(code).digest("hex"),
  BENTO_SYNC_SESSION_KEY: "local-tests-only-signing-key-not-for-production",
  BENTO_SYNC_UPDATE_TOKEN: "local-tests-only-editor-token",
  BENTO_SYNC_MCP_OWNER_EMAIL: "owner@example.test",
  BUCKET: bucket,
};

async function visit(path, options) {
  return site.fetch(new Request(base + path, options), env);
}

const unauthenticated = await visit("/");
assert.equal(unauthenticated.status, 200);
const loginPage = await unauthenticated.text();
assert.match(loginPage, /Code d’accès/);
assert.match(loginPage, /6 chiffres/);
assert.match(loginPage, /inputmode="numeric"/);
assert.match(loginPage, /target="_blank"/);
assert.match(loginPage, /login-hero/);
assert.match(loginPage, /apple-mobile-web-app-title" content="Bento Sync"/);
assert.match(loginPage, /Ouvrir Bento Sync/);
assert.match(loginPage, /Accès privé — Bento Sync/);
assert.match(loginPage, /class="brand-icon"/);
assert.match(loginPage, /rel="apple-touch-icon" sizes="180x180"/);
assert.match(loginPage, /href="\/brand\/bento-sync-mark.svg"/);
const mark = await visit("/brand/bento-sync-mark.svg");
assert.equal(mark.status, 200);
assert.match(mark.headers.get("content-type"), /image\/svg\+xml/);
const markSVG = await mark.text();
assert.equal(markSVG, readFileSync(new URL("../assets/bento-sync-mark.svg",import.meta.url), "utf8").trim());
const shapes = markSVG.split("</title>")[1].split("</svg>")[0];
assert.ok(loginPage.includes(shapes));
for (const variant of ["app-icon", "lockup-dark"]) {
  assert.ok(readFileSync(new URL("../assets/bento-sync-" + variant + ".svg",import.meta.url), "utf8").includes(shapes));
}
assert.match(markSVG, /viewBox="0 0 112 124"/);
assert.match(markSVG, /fill="#FFD728"/);
assert.match(markSVG, /fill="#58BFFA"/);
const iPadIcon = await visit("/apple-touch-icon.png");
assert.equal(iPadIcon.status, 200);
assert.equal(iPadIcon.headers.get("content-type"), "image/png");
assert.deepEqual(Buffer.from(await iPadIcon.arrayBuffer()),readFileSync(new URL("../assets/bento-sync-app-icon.png",import.meta.url)));
const iPadIconHead = await visit("/apple-touch-icon.png",{method:"HEAD"});
assert.equal(iPadIconHead.status, 200);
assert.equal(await iPadIconHead.text(), "");
assert.equal((await visit("/p/atlas")).status, 200);
assert.doesNotMatch(await (await visit("/p/atlas")).text(), /Historique et décisions/);

const failed = await visit("/login", {
  method: "POST",
  headers: { "content-type": "application/x-www-form-urlencoded" },
  body: "code=wrong",
});
assert.equal(failed.status, 401);
for (let i = 0; i < 8; i++) {
  await visit("/login", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", "x-real-ip": "blocked-test-ip" },
    body: "code=000000",
  });
}
const limited = await visit("/login", {
  method: "POST",
  headers: { "content-type": "application/x-www-form-urlencoded", "x-real-ip": "blocked-test-ip" },
  body: "code=" + code,
});
assert.equal(limited.status, 429);

const login = await visit("/login", {
  method: "POST",
  headers: { "content-type": "application/x-www-form-urlencoded" },
  body: "code=" + encodeURIComponent(code),
});
assert.equal(login.status, 303);
assert.equal(login.headers.get("location"), "/");
const cookie = login.headers.get("set-cookie").split(";")[0];
assert.match(cookie, /^bento_sync_session=/);
// A deployment can switch its hosting settings one at a time.
const previousBindings = Object.fromEntries(Object.entries(env).map(([key, value]) =>
  [key.replace(/^BENTO_SYNC_/, "PROJECT_OS_"), value]));
const readWith = (bindings) => site.fetch(new Request(base + "/", { headers: { cookie } }), bindings);
assert.match(await (await readWith(previousBindings)).text(), /Vue d’ensemble — Bento Sync/);
assert.match(await (await readWith({...previousBindings, BENTO_SYNC_SESSION_KEY:"test-only-rotation"})).text(), /Accès privé — Bento Sync/);
assert.match(login.headers.get("set-cookie"), /HttpOnly; Secure/);
assert.match(login.headers.get("set-cookie"), /SameSite=None; Partitioned/);

const headers = { cookie };
const home = await visit("/", { headers });
const homepage = await home.text();
assert.equal(home.status, 200);
assert.match(homepage, /Vue d’ensemble — Bento Sync/);
assert.ok(homepage.includes(shapes));
assert.match(homepage, /Actualiser/);
assert.match(homepage, /href="\/p\/atlas"/);
assert.doesNotMatch(homepage, /<script/i);
assert.match(homepage, /class="console"/);
assert.match(homepage, /class="brand-icon"/);
assert.match(homepage, /class="topnote">V0\.11/);
assert.match(homepage, /L’essentiel en un coup d’œil/);
assert.match(homepage, /dashboard-stats/);
assert.match(homepage, /tile-icon/);
assert.match(homepage, /progress-strips empty/);
assert.match(homepage, /project-tile blue/);
assert.match(homepage, /project-tile orange/);
assert.match(homepage, /project-tile yellow/);
assert.match(homepage, /project-tile red/);
assert.match(homepage, /project-tile purple/);
assert.match(homepage, /href="\/p\/lanterne"/);
assert.equal((homepage.match(/class="tile-stack"/g) || []).length, 2);
assert.match(homepage, /\.tile-stack \{width:50%;float:left;\}/);
assert.match(homepage, /\.tile-stack,\.detail-left,\.detail-right,\.content-col \{float:none;width:100%;\}/);
assert.match(homepage, /class="tile-stack"><div class="tile-col"><a class="project-tile blue"/);
assert.match(homepage, /class="tile-stack"><div class="tile-col"><a class="project-tile orange"/);
assert.ok(homepage.indexOf('href="/p/atlas"') < homepage.indexOf('href="/p/escale"'));
assert.ok(homepage.indexOf('href="/p/escale"') < homepage.indexOf('href="/p/lanterne"'));
assert.ok(homepage.indexOf('href="/p/canopee"') < homepage.indexOf('href="/p/boussole"'));
assert.match(homepage, /href="\/\?refresh=1"/);
assert.doesNotMatch(homepage, /display\s*:\s*grid/i);
assert.doesNotMatch(homepage, /<link\s+[^>]*stylesheet/i);

const emptyAtlas = await visit("/p/atlas", { headers });
assert.match(await emptyAtlas.text(), /En attente de la première synthèse/);
const snapshot = {
  schema_version: "1.0",
  project_id: "atlas",
  as_of: "2026-11-16T12:00:00+01:00",
  source_label: "Suivi — test local",
  phase: "MVP bêta",
  summary: "Préparer une première version de démonstration.",
  next_action: "Tester le parcours complet",
  milestones: [
    {id:"setup",title:"Fondations",status:"done",note:"Validé"},
    {id:"beta",title:"Version bêta",status:"in_progress",note:"Test de bout en bout"},
  ],
  changes: ["Premier test de données"],
  decisions: ["Un itinéraire pour le lancement"],
  blockers: ["Vérifier la carte"],
};
const denied = await visit("/internal/update/atlas", {
  method:"POST", headers:{"content-type":"application/json"}, body:JSON.stringify(snapshot)
});
assert.equal(denied.status,401);
const invalid = await visit("/internal/update/atlas", {
  method:"POST",
  headers:{"content-type":"application/json","authorization":"Bearer local-tests-only-editor-token"},
  body:JSON.stringify({...snapshot, project_id:"wrong"})
});
assert.equal(invalid.status,422);
const updated = await visit("/internal/update/atlas", {
  method:"POST",
  headers:{"content-type":"application/json","authorization":"Bearer local-tests-only-editor-token"},
  body:JSON.stringify(snapshot)
});
assert.equal(updated.status,200);
assert.deepEqual((await updated.json()).ok,true);
const live = await visit("/p/atlas?refresh=1", { headers });
const liveHTML = await live.text();
assert.match(liveHTML,/Tester le parcours complet/);
assert.match(liveHTML,/Premier test de données/);
assert.match(liveHTML,/Actualisation effectuée/);
assert.match(liveHTML,/hero-panel" style="background:#58bffa"/);
assert.match(liveHTML,/1 \/ 2/);
assert.match(liveHTML,/>jalon validé</);
assert.match(liveHTML,/>point signalé</);
assert.match(liveHTML,/Décisions confirmées/);
assert.match(liveHTML,/Source des informations/);
assert.match(liveHTML,/État au 16\/11\/2026/);
assert.match(liveHTML,/Dernier état disponible relu sur le serveur : 16\/11\/2026/);
assert.match(liveHTML,/état produit le 16\/11\/2026/);
assert.doesNotMatch(liveHTML,/État au 2026-11-16/);
assert.match(liveHTML,/En 3 points/);
assert.match(liveHTML,/Étapes clés/);
assert.match(liveHTML,/Historique et décisions/);
assert.match(liveHTML,/href="#historique"/);
const refreshedHome = await (await visit("/?refresh=1", { headers })).text();
assert.match(refreshedHome,/Actualisation effectuée/);
assert.match(refreshedHome,/Tester le parcours complet/);
assert.match(refreshedHome,/1 projet synchronisé sur 5/);
snapshot.next_action = "Action modifiée sans republication";
const updatedAgain = await visit("/internal/update/atlas", {
  method:"POST",
  headers:{"content-type":"application/json","authorization":"Bearer local-tests-only-editor-token"},
  body:JSON.stringify(snapshot)
});
assert.equal(updatedAgain.status,200);
const latestHTML = await (await visit("/p/atlas?refresh=1", { headers })).text();
assert.match(latestHTML,/Action modifiée sans republication/);
assert.doesNotMatch(latestHTML,/Tester le parcours complet/);

async function mcp(method, params, identity) {
  return visit("/mcp", {
    method: "POST",
    headers: { "content-type": "application/json", ...(identity || {}) },
    body: JSON.stringify({ jsonrpc: "2.0", id: 42, method, params })
  });
}
const discover = await mcp("server/discover");
assert.equal(discover.status, 200);
assert.deepEqual((await discover.json()).result.supportedVersions,["2026-07-28"]);
const listed = await mcp("tools/list");
const tools = (await listed.json()).result.tools;
for (const tool of tools) assert.match(tool.description, /Bento Sync/);
assert.ok(tools[0].description.includes("Lanterne"));
assert.deepEqual(tools.map(tool => tool.name),["update_project_status","get_project_status"]);
const ownerIdentity = {
  "oai-authenticated-user-email": "owner@example.test",
  "oai-authenticated-user-id": "site-scoped-owner-id"
};
snapshot.next_action = "Mise à jour par ChatGPT, puis actualisation sur iPad";
const updateParams = {name:"update_project_status",arguments:{project_id:"atlas",snapshot}};
const withoutIdentity = await mcp("tools/call",updateParams);
assert.equal((await withoutIdentity.json()).result.isError,true);
assert.doesNotMatch(records.get("project-states/atlas.json"),/Mise à jour par ChatGPT/);
const someoneElse = await mcp("tools/call",updateParams,{
  ...ownerIdentity,"oai-authenticated-user-email":"visitor@example.test"
});
assert.equal((await someoneElse.json()).result.isError,true);
const missingId = await mcp("tools/call",updateParams,{
  "oai-authenticated-user-email":"owner@example.test"
});
assert.equal((await missingId.json()).result.isError,true);
const wrongProject = await mcp("tools/call",{
  name:"update_project_status",arguments:{project_id:"canopee",snapshot}
},ownerIdentity);
assert.equal((await wrongProject.json()).result.isError,true);
const malformed = await mcp("tools/call",{
  name:"update_project_status",arguments:{project_id:"atlas",snapshot:{...snapshot,changes:"invalid"}}
},ownerIdentity);
assert.equal((await malformed.json()).result.isError,true);
const mcpUpdated = await mcp("tools/call",updateParams,ownerIdentity);
assert.equal(mcpUpdated.status,200);
assert.equal((await mcpUpdated.json()).result.structuredContent.ok,true);
const mcpRead = await mcp("tools/call",{name:"get_project_status",arguments:{}},ownerIdentity);
assert.equal((await mcpRead.json()).result.structuredContent.snapshot.next_action,snapshot.next_action);
const mcpDeniedRead = await mcp("tools/call",{name:"get_project_status",arguments:{} });
assert.equal((await mcpDeniedRead.json()).result.isError,true);
const mcpRefreshHTML = await (await visit("/p/atlas?refresh=1",{headers})).text();
assert.match(mcpRefreshHTML,/Mise à jour par ChatGPT, puis actualisation sur iPad/);
assert.doesNotMatch(mcpRefreshHTML,/Action modifiée sans republication/);
env.BENTO_SYNC_MCP_OWNER_USER_ID = "site-scoped-owner-id";
const wrongScopedId = await mcp("tools/call",updateParams,{
  ...ownerIdentity,"oai-authenticated-user-id":"other-site-user-id"
});
assert.equal((await wrongScopedId.json()).result.isError,true);
delete env.BENTO_SYNC_MCP_OWNER_USER_ID;

for (const id of ["canopee", "escale", "boussole", "lanterne"]) {
  const page = await visit("/p/" + id, { headers });
  assert.equal(page.status, 200);
  const text = await page.text();
  assert.match(text, /Étapes clés \/ Exemple/);
  assert.match(text, /Non synchronisé/);
  assert.match(text, /Progression réelle/);
  const refreshed = await visit("/p/" + id + "?refresh=1", { headers });
  assert.match(await refreshed.text(), /Actualisation demandée/);
}

// Une deuxième fiche réelle doit être indépendante d'Atlas et privée à l'écriture.
const canopeeBefore = await mcp("tools/call",{
  name:"get_project_status",arguments:{project_id:"canopee"}
},ownerIdentity);
assert.equal((await canopeeBefore.json()).result.structuredContent.snapshot,null);
const canopeeSnapshot = {
  ...snapshot,
  project_id:"canopee",phase:"Newsletter / marque en préparation",
  summary:"Promesse et cadre éditorial validés. Identité de marque en travail.",
  next_action:"Choisir le nom de la newsletter Canopée.",
  source_label:"Suivi Canopée — test local",
  milestones:[
    {id:"positionnement",title:"Positionnement",status:"done",note:"Partager les dates des ateliers"},
    {id:"branding",title:"Identité de marque",status:"in_progress"}
  ],
  changes:["Le numéro zéro est préparé."],
  decisions:["Un numéro chaque mois."],
  blockers:["Nom définitif à choisir."]
};
const canopeeUpdateParams = {name:"update_project_status",arguments:{project_id:"canopee",snapshot:canopeeSnapshot}};
const canopeeDenied = await mcp("tools/call",canopeeUpdateParams);
assert.equal((await canopeeDenied.json()).result.isError,true);
assert.equal(records.has("project-states/canopee.json"),false);
const canopeeUpdated = await mcp("tools/call",canopeeUpdateParams,ownerIdentity);
assert.equal((await canopeeUpdated.json()).result.structuredContent.project_id,"canopee");
assert.match(records.get("project-states/canopee.json"),/Choisir le nom/);
const canopeeRead = await mcp("tools/call",{name:"get_project_status",arguments:{project_id:"canopee"}},ownerIdentity);
assert.equal((await canopeeRead.json()).result.structuredContent.snapshot.next_action,canopeeSnapshot.next_action);
const atlasAfterCanopée = await mcp("tools/call",{name:"get_project_status",arguments:{}},ownerIdentity);
const atlasAfterCanopéeJSON = await atlasAfterCanopée.json();
assert.equal(atlasAfterCanopéeJSON.result.structuredContent.snapshot.project_id,"atlas");
assert.equal(atlasAfterCanopéeJSON.result.structuredContent.snapshot.next_action,snapshot.next_action);
const liveCanopée = await (await visit("/p/canopee?refresh=1",{headers})).text();
assert.match(liveCanopée,/Choisir le nom de la newsletter Canopée/);
assert.match(liveCanopée,/Dernières évolutions/);
assert.match(liveCanopée,/Actualisation effectuée/);
assert.doesNotMatch(liveCanopée,/Données fictives/);
const twoProjects = await (await visit("/?refresh=1",{headers})).text();
assert.match(twoProjects,/2 projets synchronisés sur 5/);
assert.match(twoProjects,/Choisir le nom de la newsletter Canopée/);
assert.match(twoProjects,/Mise à jour par ChatGPT, puis actualisation sur iPad/);
assert.match(twoProjects,/project-tile yellow/);
assert.match(twoProjects,/project-tile purple/);

// Les trois autres fiches utilisent les mêmes outils MCP, chacune avec sa clé R2.
for (const id of ["escale", "boussole", "lanterne"]) {
  const payload = {
    ...canopeeSnapshot,
    project_id:id,
    phase:"Phase réelle " + id,
    next_action:"Action propre à " + id,
  };
  const result = await mcp("tools/call",{
    name:"update_project_status",arguments:{project_id:id,snapshot:payload}
  },ownerIdentity);
  assert.equal((await result.json()).result.structuredContent.project_id,id);
  const read = await mcp("tools/call",{
    name:"get_project_status",arguments:{project_id:id}
  },ownerIdentity);
  assert.equal((await read.json()).result.structuredContent.snapshot.next_action,payload.next_action);
  const detail = await (await visit("/p/" + id + "?refresh=1",{headers})).text();
  assert.match(detail,new RegExp("Action propre à " + id));
  assert.match(detail,/Actualisation effectuée/);
}
const fiveProjects = await (await visit("/?refresh=1",{headers})).text();
assert.match(fiveProjects,/5 projets synchronisés sur 5/);
assert.match(fiveProjects,/Action propre à lanterne/);
const originalAtlas = await mcp("tools/call",{
  name:"get_project_status",arguments:{project_id:"atlas"}
},ownerIdentity);
assert.equal((await originalAtlas.json()).result.structuredContent.snapshot.next_action,snapshot.next_action);
const badProject = await mcp("tools/call",{
  name:"update_project_status",arguments:{project_id:"../secrets",snapshot:canopeeSnapshot}
},ownerIdentity);
assert.equal((await badProject.json()).result.isError,true);
assert.deepEqual([...records.keys()].filter(key=>key.startsWith("project-states/")).sort(),[
  "project-states/atlas.json","project-states/boussole.json",
  "project-states/canopee.json","project-states/escale.json","project-states/lanterne.json"
]);
const legacyRejectsCanopée = await visit("/internal/update/atlas", {
  method:"POST",headers:{"content-type":"application/json","authorization":"Bearer local-tests-only-editor-token"},
  body:JSON.stringify(canopeeSnapshot)
});
assert.equal(legacyRejectsCanopée.status,422);

const tampered = await visit("/", { headers: { cookie: cookie + "bad" } });
assert.match(await tampered.text(), /Code d’accès/);
const missing = await visit("/p/nonexistent", { headers });
assert.equal(missing.status, 404);
const logout = await visit("/logout", { method: "POST", headers });
assert.equal(logout.status, 303);
assert.match(logout.headers.get("set-cookie"), /Max-Age=0/);
console.log("Tests OK: Bento Sync iOS 9, PIN, R2 cinq projets, API Atlas rétrocompatible, MCP owner-only et actualisation.");
