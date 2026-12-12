import assert from "node:assert/strict";
import test from "node:test";
import { call, googleSession, makeEnv, ORIGIN } from "./harness.mjs";

const sess = async (env, email = "me@example.com") => (await googleSession(env, { email })).cookie;
const send = (env, cookie, method, path, body, h = {}) => call(env, path, { method, headers: { cookie, "content-type": "application/json", ...h }, body: body === undefined ? undefined : JSON.stringify(body) });
const newKey = async (env, cookie, scope, description = "Assistant") => { const r = await send(env, cookie, "POST", "/api/keys", { description, days: 30, ...(scope ? { scope } : {}) }); return { status: r.status, ...(await r.json()) }; };
const rpc = (env, key, body, h = {}) => call(env, "/mcp", { method: "POST", headers: { "content-type": "application/json", ...(key ? { authorization: "Bearer " + key } : {}), ...h }, body: typeof body === "string" ? body : JSON.stringify(body) });
const tool = async (env, key, name, args = {}) => { const r = await (await rpc(env, key, { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } })).json(); return { isError: !!(r.result && r.result.isError), rpcError: r.error, text: r.result && r.result.content[0].text, json: () => JSON.parse(r.result.content[0].text) }; };
const get = (env, key, path, h = {}) => call(env, path, { headers: { authorization: "Bearer " + key, ...h } });

function seed(env, email) {
  const dive = (id, startedAt, dur, depth, mode, device, loc, extra) => env.DB.raw.prepare("INSERT INTO dives (user_email, fingerprint, started_at, mode, duration_sec, max_depth_m, o2_percent, header_hex, profile_hex, location, device, extra) VALUES (?,?,?,?,?,?,?,'','',?,?,?)")
    .run(email, id, startedAt, mode, dur, depth, mode === "freedive" ? null : 32, loc, device, JSON.stringify(extra || { n: 1, t: 27.5, iv: 10, s: [[10, 0, 29], [20, 12.4, 28], [30, depth, 27.5]] }));
  dive("aaaaaaaaaa01", "2025-03-14T09:30:00", 2520, 18.1, "scuba", "peregrine", "Komodo");
  dive("aaaaaaaaaa02", "2025-03-14T09:31:00", 2500, 18.0, "scuba", "cosmiq", "Komodo", { n: 7, t: 27 });          // the same dive on a second computer
  dive("aaaaaaaaaa03", "2025-03-15T10:00:00", 3000, 25.5, "scuba", "peregrine", "Komodo");
  dive("aaaaaaaaaa04", "2025-12-14T08:00:00", 120, 30, "freedive", "peregrine", "Banda");
  env.DB.raw.prepare("INSERT INTO places (user_email, k, name, lat, lon) VALUES (?,?,?,?,?)").run(email, "komodo", "Komodo", -8.5, 119.5);
  env.DB.raw.prepare("INSERT INTO profiles (user_email, full_name, dan_number, dan_plan, dan_valid_until, latest_cert_id) VALUES (?,?,?,?,?,?)").run(email, "Togar Hugo", "3417918", "Local", "2099-01-01", "");
  const cert = (id, label, kind, on) => env.DB.raw.prepare("INSERT INTO certs (id, user_email, label, number, kind, certified_on, filename, mime, size, data) VALUES (?,?,?,?,?,?,?,?,?,?)").run(id, email, label, "N-" + id.slice(0, 3), kind, on, "scan.png", "image/png", 99, "SECRETSCANBYTES");
  cert("c1c1c1c1c1c1c1c1", "PADI Open Water", "cert", "2019-05-01"); cert("c2c2c2c2c2c2c2c2", "PADI Advanced Open Water", "cert", "2023-02-03"); cert("d1d1d1d1d1d1d1d1", "DAN card", "dan", "");
  env.DB.raw.prepare("INSERT INTO regulators (user_email, name, type, baseline, since, serviced, limit_dives, limit_months, history) VALUES (?,?,?,?,?,?,?,?,?)").run(email, "Apeks XTX50", "Balanced piston", 40, "", "2025-01", 90, 12, JSON.stringify([{ m: "2024-01", dives: 85, at: "2024-01-20" }]));
}
const trip = (over = {}) => ({ title: "Komodo trip", destination: "Labuan Bajo", start: "2025-03-13", end: "2025-03-16", limits: { dive: 23, carry: 7, total: null },
  groups: [{ id: "grp00001", name: "Core scuba kit", items: [{ id: "itm00001", name: "BCD", kg: 3.2, bag: "dive", packed: true }, { id: "itm00002", name: "Computer", kg: 0.2, bag: "carry", packed: false }] }], ...over });

test("mcp: the key is checked first (header or x-api-key); only POST; CORS; notifications and batches", async () => {
  const env = makeEnv(), me = await sess(env), k = await newKey(env, me, "all");
  const none = await rpc(env, null, { jsonrpc: "2.0", id: 1, method: "ping" }); assert.equal(none.status, 401); assert.match(none.headers.get("www-authenticate"), /^Bearer/); assert.equal((await none.json()).error, "missing_key");
  assert.equal((await rpc(env, "dm_" + "x".repeat(43), { jsonrpc: "2.0", id: 1, method: "ping" })).status, 401, "a wrong key"); assert.equal((await rpc(env, "nope", { jsonrpc: "2.0", id: 1, method: "ping" })).status, 401);
  assert.equal((await call(env, "/mcp", { headers: { cookie: me } })).status, 405, "GET is not served, and a signed-in cookie is no key"); assert.equal((await call(env, "/mcp", { method: "POST", headers: { cookie: me, "content-type": "application/json" }, body: "{}" })).status, 401, "cookies do not work here");
  const opt = await call(env, "/mcp", { method: "OPTIONS" }); assert.equal(opt.status, 204); assert.equal(opt.headers.get("access-control-allow-origin"), "*"); assert.match(opt.headers.get("access-control-allow-headers"), /x-api-key/);
  const viaHeader = await call(env, "/mcp", { method: "POST", headers: { "x-api-key": k.key, "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 5, method: "ping" }) }); assert.deepEqual(await viaHeader.json(), { jsonrpc: "2.0", id: 5, result: {} }, "the key in x-api-key works too");
  assert.equal((await call(env, "/mcp/", { method: "POST", headers: { authorization: "Bearer " + k.key }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "ping" }) })).status, 200, "a trailing slash is fine");
  const note = await rpc(env, k.key, { jsonrpc: "2.0", method: "notifications/initialized" }); assert.equal(note.status, 202); assert.equal(await note.text(), "", "a notification gets no body");
  const batch = await (await rpc(env, k.key, [{ jsonrpc: "2.0", id: 1, method: "ping" }, { jsonrpc: "2.0", method: "notifications/initialized" }, { jsonrpc: "2.0", id: 2, method: "nope" }])).json(); assert.equal(batch.length, 2); assert.equal(batch[1].error.code, -32601);
  assert.equal((await rpc(env, k.key, "{not json")).status, 400); assert.equal((await (await rpc(env, k.key, "{not json")).json()).error.code, -32700); assert.equal((await (await rpc(env, k.key, { hello: 1 })).json()).error.code, -32600); assert.equal((await rpc(env, k.key, [])).status, 400);
  await send(env, me, "POST", `/api/keys/${k.item.id}/revoke`); const rev = await rpc(env, k.key, { jsonrpc: "2.0", id: 1, method: "ping" }); assert.equal(rev.status, 401); assert.equal((await rev.json()).error, "key_revoked");
});

test("mcp: initialize and tools/list; a dive-log key sees the dive tools, an everything key sees all of them", async () => {
  const env = makeEnv(), me = await sess(env), dives = await newKey(env, me), all = await newKey(env, me, "all", "Everything");
  assert.equal(dives.item.scope, "dives", "the default is the dive log only"); assert.equal(all.item.scope, "all"); assert.equal((await newKey(env, me, "nonsense")).status, 400);
  const init = await (await rpc(env, all.key, { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1" } } })).json();
  assert.equal(init.result.protocolVersion, "2025-06-18"); assert.equal(init.result.serverInfo.name, "dive-manager"); assert.deepEqual(Object.keys(init.result.capabilities), ["tools"]); assert.match(init.result.instructions, /read only/i);
  assert.equal((await (await rpc(env, all.key, { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "1999-01-01" } })).json()).result.protocolVersion, "2025-06-18", "an unknown version gets the newest one we speak");
  const names = async (k) => (await (await rpc(env, k, { jsonrpc: "2.0", id: 2, method: "tools/list" })).json()).result.tools.map((t) => t.name);
  assert.deepEqual(await names(dives.key), ["get_overview", "dive_statistics", "list_dives", "get_dive"]);
  assert.deepEqual(await names(all.key), ["get_overview", "dive_statistics", "list_dives", "get_dive", "list_places", "get_profile", "list_certificates", "get_regulator", "list_trips", "get_trip"]);
  const tl = (await (await rpc(env, all.key, { jsonrpc: "2.0", id: 2, method: "tools/list" })).json()).result.tools; for (const t of tl) { assert.equal(t.inputSchema.type, "object"); assert.equal(t.annotations.readOnlyHint, true); assert.ok(t.description.length > 20, t.name); }
  const denied = await tool(env, dives.key, "get_profile"); assert.equal(denied.isError, true); assert.match(denied.text, /dive log only/);
  assert.equal((await tool(env, all.key, "no_such_tool")).rpcError.code, -32602); assert.equal((await (await rpc(env, all.key, { jsonrpc: "2.0", id: 3, method: "resources/list" })).json()).error.code, -32601, "no resources");
  const rest = await get(env, dives.key, "/api/v1/profile"); assert.equal(rest.status, 403, "the REST API holds the same line"); assert.equal((await rest.json()).error, "forbidden");
  assert.equal((await (await get(env, all.key, "/api/v1/ping")).json()).key.canRead, "everything"); assert.equal((await (await get(env, dives.key, "/api/v1/ping")).json()).key.canRead, "the dive log only");
});

test("mcp: the tools read every part of the app, each dive counted once, and nothing secret", async () => {
  const env = makeEnv(), me = await sess(env), all = await newKey(env, me, "all"), dk = await newKey(env, me, "dives", "dives"); seed(env, "me@example.com");
  const today = new Date(), key = (add) => { const d = new Date(today); d.setUTCDate(d.getUTCDate() + add); return d.toISOString().slice(0, 10); };
  assert.equal((await send(env, me, "PUT", "/api/trips/trip0001", trip())).status, 200); assert.equal((await send(env, me, "PUT", "/api/trips/trip0002", trip({ title: "Next one", start: key(10), end: key(17) }))).status, 200);
  const k = all.key;
  const ov = (await tool(env, k, "get_overview")).json(); assert.equal(ov.dives, 3, "four records, three dives"); assert.equal(ov.name, "Togar Hugo"); assert.equal(ov.latestCertification, "PADI Advanced Open Water"); assert.equal(ov.danStatus, "ok"); assert.equal(ov.nextTrip.title, "Next one"); assert.equal(ov.nextTrip.when.daysToGo, 10); assert.equal(ov.deepest.maxDepthM, 30); assert.equal(ov.regulator.divesSinceService, 40 + 2, "40 before + 2 scuba dives counted once");
  const dov = (await tool(env, dk.key, "get_overview")).json(); assert.equal(dov.dives, 3); assert.equal(dov.name, undefined, "a dive-log key gets the dive totals only"); assert.equal(dov.nextTrip, undefined);
  const st = (await tool(env, dk.key, "dive_statistics")).json(); assert.equal(st.dives, 3); assert.equal(st.duplicatesLeftOut, 1); assert.equal(st.recordsInLog, 4); assert.deepEqual(st.byKind.freedive, { dives: 1, seconds: 120, deepestM: 30 }); assert.deepEqual(st.byYear.map((y) => [y.year, y.dives]), [["2025", 3]]);
  assert.deepEqual(st.topPlaces.map((p) => [p.place, p.dives]), [["Komodo", 2], ["Banda", 1]]); assert.equal(st.byComputer.peregrine.records, 3); assert.equal(st.byComputer.cosmiq.records, 1); assert.equal(st.longest.id, "aaaaaaaaaa03"); assert.equal(st.firstDiveAt, "2025-03-14T09:30:00");
  const list = (await tool(env, k, "list_dives", { limit: 2 })).json(); assert.equal(list.count, 2); assert.ok(list.nextCursor); const page2 = (await tool(env, k, "list_dives", { limit: 2, cursor: list.nextCursor })).json(); assert.equal(page2.count, 2); assert.equal(list.dives.length + page2.dives.length, 4, "the list shows every record");
  assert.deepEqual((await tool(env, k, "list_dives", { kind: "freedive" })).json().dives.map((d) => d.id), ["aaaaaaaaaa04"]); assert.equal((await tool(env, k, "list_dives", { from: "2025-03-15", to: "2025-03-15" })).json().count, 1);
  const bad = await tool(env, k, "list_dives", { from: "yesterday" }); assert.equal(bad.isError, true); assert.match(bad.text, /date like 2025-03-14/); assert.equal((await tool(env, k, "list_dives", { limit: 5000 })).isError, true);
  const d1 = (await tool(env, k, "get_dive", { id: "aaaaaaaaaa01" })).json(); assert.equal(d1.samples, undefined, "no samples unless asked"); assert.equal(d1.sampleCount, 3); const d2 = (await tool(env, k, "get_dive", { id: "aaaaaaaaaa01", include_samples: true })).json(); assert.equal(d2.samples.length, 3); assert.equal(d2.location, "Komodo"); assert.deepEqual(d2.position, { lat: -8.5, lon: 119.5 });
  const nf = await tool(env, k, "get_dive", { id: "zz" }); assert.equal(nf.isError, true); assert.match(nf.text, /No such dive/);
  const pl = (await tool(env, k, "list_places")).json().places; assert.deepEqual(pl.map((p) => [p.place, p.dives]), [["Komodo", 2], ["Banda", 1]]); assert.deepEqual(pl[0].position, { lat: -8.5, lon: 119.5 }); assert.equal(pl[1].position, null);
  const pr = (await tool(env, k, "get_profile")).json(); assert.deepEqual([pr.name, pr.dan.number, pr.dan.plan, pr.dan.status, pr.latestCertification.label], ["Togar Hugo", "3417918", "Local", "ok", "PADI Advanced Open Water"]);
  const ce = (await tool(env, k, "list_certificates")).json().certificates; assert.equal(ce.length, 3); assert.deepEqual(ce.filter((c) => c.isMain).map((c) => c.label), ["PADI Advanced Open Water"]); assert.ok(ce.some((c) => c.kind === "dan-document"));
  const rg = (await tool(env, k, "get_regulator")).json().regulator; assert.equal(rg.name, "Apeks XTX50"); assert.equal(rg.divesSinceService, 42); assert.equal(rg.serviceEveryDives, 90); assert.equal(rg.history[0].serviceMonth, "2024-01"); assert.ok(["ok", "orange", "red"].includes(rg.status));
  const tr = (await tool(env, k, "list_trips")).json().trips; assert.deepEqual(tr.map((t) => t.title), ["Next one", "Komodo trip"], "coming first, then past"); const past = tr[1]; assert.equal(past.when.state, "ended"); assert.deepEqual([past.divesDuringTrip.dives, past.divesDuringTrip.deepestM, past.divesDuringTrip.places], [2, 25.5, ["Komodo"]], "the dives of the trip dates, each once");
  assert.deepEqual(past.baggage, { diveBagKg: 3.2, carryOnKg: 0.2, totalKg: 3.4, limits: { diveBagKg: 23, carryOnKg: 7, totalKg: null }, diveBagLeftKg: 19.8, carryOnLeftKg: 6.8, totalLeftKg: null }); assert.deepEqual(past.packing, { packed: 1, items: 2 });
  const t1 = (await tool(env, k, "get_trip", { id: "trip0001" })).json(); assert.deepEqual(t1.packingLists[0].items.map((i) => [i.name, i.kg, i.bag, i.packed]), [["BCD", 3.2, "dive bag", true], ["Computer", 0.2, "camera carry-on", false]]); assert.equal((await tool(env, k, "get_trip", { id: "nope" })).isError, true);
  for (const name of ["get_overview", "dive_statistics", "list_dives", "list_places", "get_profile", "list_certificates", "get_regulator", "list_trips"]) { const t = (await tool(env, k, name)).text; assert.ok(!/SECRETSCANBYTES|avatar|pw_hash|totp|key_hash|dm_[A-Za-z0-9_-]{43}/.test(t), name + " leaks nothing secret"); }
});

test("mcp: one person's key never reaches another person's data", async () => {
  const env = makeEnv(), me = await sess(env), other = await sess(env, "other@example.com"); seed(env, "me@example.com");
  const ok = await newKey(env, other, "all", "theirs"); const empty = (await tool(env, ok.key, "get_overview")).json(); assert.equal(empty.dives, 0); assert.equal((await tool(env, ok.key, "list_dives")).json().count, 0);
  assert.equal((await tool(env, ok.key, "get_dive", { id: "aaaaaaaaaa01" })).isError, true, "another person's dive is not found"); assert.deepEqual((await tool(env, ok.key, "list_places")).json().places, []); assert.equal((await tool(env, ok.key, "get_profile")).json().name, null);
  await send(env, other, "PUT", "/api/trips/trip0009", trip({ title: "Theirs" })); assert.deepEqual((await tool(env, (await newKey(env, me, "all")).key, "list_trips")).json().trips, [], "my trips are separate from theirs"); assert.equal((await tool(env, ok.key, "get_trip", { id: "trip0009" })).json().title, "Theirs");
});
