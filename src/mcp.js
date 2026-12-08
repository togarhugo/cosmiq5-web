// MCP server (Model Context Protocol, "Streamable HTTP", stateless): lets an AI assistant read your data in this app.
//   POST /mcp   JSON-RPC 2.0, authenticated with an API key (Authorization: Bearer <key>, or the same key in an x-api-key header)
// Read only. Every tool calls the same read-only API as /api/v1 (see apikeys.js), so a key can never reach more here than there: a key made for
// "the dive log only" sees the dive tools, a key made for "everything" sees all tools. Nothing here can add, change or delete anything.
import { handleApiV1 } from "./apikeys.js";
import { VERSION } from "./version.js";

const PROTOCOLS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const CORS = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, x-api-key, content-type, mcp-protocol-version, mcp-session-id", "access-control-allow-methods": "POST, OPTIONS", "access-control-max-age": "86400", "vary": "origin" };
const reply = (o, status = 200, extra = {}) => new Response(o === null ? null : JSON.stringify(o), { status, headers: { ...(o === null ? {} : { "content-type": "application/json" }), "cache-control": "no-store", ...CORS, ...extra } });
const rpcError = (id, code, message) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });
const MAX_TEXT = 90_000;

const INSTRUCTIONS = [
  "This server reads one person's dive log and related data from the Dive Manager app. Everything is read only.",
  "Units: depth in metres, durations in seconds, temperature in degrees C. A dive's startedAt is its dive computer's own clock (no time zone).",
  "Dive computers: cosmiq (Deepblu Cosmiq+), peregrine and perdix (Shearwater), garmin. A dive recorded by two computers appears as two records in list_dives (see `device`); get_overview, dive_statistics, list_places and list_trips count each dive once, so prefer them for totals.",
  "list_dives is paged: pass the returned nextCursor to get the next page. Use get_dive for one dive's depth profile.",
  "Start with get_overview, then use the other tools to answer. Do not guess numbers: call a tool.",
].join("\n");

const dateProp = (what) => ({ type: "string", description: `${what} as YYYY-MM-DD (included).`, pattern: "^\\d{4}-\\d{2}-\\d{2}$" });
const TOOLS = [
  { name: "get_overview", scope: "dives", description: "A summary of the whole log: number of dives, total dive time, the last dive and the deepest dive. With a key that can read everything it also has the diver's name, latest certification, DAN status, regulator status and the next trip.",
    schema: { type: "object", properties: {} }, call: () => ["/overview", {}] },
  { name: "dive_statistics", scope: "dives", description: "Statistics over all dives, each counted once: totals, scuba and freedive, per year, the top places, the deepest and longest dive, and the number of records per dive computer.",
    schema: { type: "object", properties: {} }, call: () => ["/stats", {}] },
  { name: "list_dives", scope: "dives", description: "List dives, newest first (set order to asc for oldest first), with optional filters. Returns at most `limit` dives and a nextCursor for the next page. A dive recorded by two computers appears twice (see device).",
    schema: { type: "object", properties: { from: dateProp("First day"), to: dateProp("Last day"), device: { type: "string", enum: ["cosmiq", "peregrine", "perdix", "garmin"] }, kind: { type: "string", enum: ["scuba", "freedive"] }, location: { type: "string", description: "A place name, as written in the log (capital letters do not matter)." },
      order: { type: "string", enum: ["desc", "asc"] }, limit: { type: "integer", minimum: 1, maximum: 100, description: "Dives per page (default 25)." }, cursor: { type: "string", description: "The nextCursor of the previous page." } } },
    call: (a) => ["/dives", { from: a.from, to: a.to, device: a.device, kind: a.kind, location: a.location, order: a.order, cursor: a.cursor, limit: a.limit || 25 }] },
  { name: "get_dive", scope: "dives", description: "One dive by its id (from list_dives), optionally with the depth profile (time, depth and temperature samples).",
    schema: { type: "object", properties: { id: { type: "string", description: "The dive's id." }, include_samples: { type: "boolean", description: "Add the depth profile samples (default false)." } }, required: ["id"] },
    call: (a) => ["/dives/" + encodeURIComponent(String(a.id || "")), { include: "samples" }], post: (body, a) => { if (a.include_samples !== true && body && body.samples) { body.sampleCount = body.samples.length; delete body.samples; } return body; } },
  { name: "list_places", scope: "all", description: "The places dived, with the number of dives, first and last dive and the position on the map.", schema: { type: "object", properties: {} }, call: () => ["/places", {}] },
  { name: "get_profile", scope: "all", description: "The diver's name, DAN membership (number, plan, validity and status) and latest certification.", schema: { type: "object", properties: {} }, call: () => ["/profile", {}] },
  { name: "list_certificates", scope: "all", description: "The certification cards and DAN documents that were added (details only, never the scanned files), and which one is the main one.", schema: { type: "object", properties: {} }, call: () => ["/certificates", {}] },
  { name: "get_regulator", scope: "all", description: "The regulator service tracker: dives and months since the last service, the limits, the status and the service history.", schema: { type: "object", properties: {} }, call: () => ["/regulator", {}] },
  { name: "list_trips", scope: "all", description: "Dive trips with dates, countdown, baggage weights against the limits, packing progress and the dives logged during the trip.", schema: { type: "object", properties: {} }, call: () => ["/trips", {}] },
  { name: "get_trip", scope: "all", description: "One trip (id from list_trips) with its full packing lists: every item, its weight in kg, its bag and whether it is packed.",
    schema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] }, call: (a) => ["/trips/" + encodeURIComponent(String(a.id || "")), {}] },
];

async function v1(request, env, path, params) {
  const url = new URL("/api/v1" + path, request.url); for (const [k, v] of Object.entries(params || {})) if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
  const res = await handleApiV1(new Request(url, { method: "GET", headers: request.headers }), url, env);
  let body = null; try { body = await res.json(); } catch { body = null; }
  return { status: res.status, body };
}
const textResult = (text, isError) => ({ content: [{ type: "text", text }], ...(isError ? { isError: true } : {}) });

async function handleOne(msg, request, env, canAll) {
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return rpcError(msg && msg.id, -32600, "Invalid request");
  const id = msg.id;
  if (id === undefined || msg.method.startsWith("notifications/")) return null;                              // notifications get no answer
  switch (msg.method) {
    case "initialize": {
      const asked = msg.params && msg.params.protocolVersion;
      return { jsonrpc: "2.0", id, result: { protocolVersion: PROTOCOLS.includes(asked) ? asked : PROTOCOLS[0], capabilities: { tools: { listChanged: false } }, serverInfo: { name: "dive-manager", title: "Dive Manager", version: VERSION }, instructions: INSTRUCTIONS } };
    }
    case "ping": return { jsonrpc: "2.0", id, result: {} };
    case "tools/list": return { jsonrpc: "2.0", id, result: { tools: TOOLS.filter((t) => canAll || t.scope === "dives").map((t) => ({ name: t.name, description: t.description, inputSchema: t.schema, annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } })) } };
    case "tools/call": {
      const name = msg.params && msg.params.name, args = (msg.params && msg.params.arguments) || {}, tool = TOOLS.find((t) => t.name === name);
      if (!tool) return rpcError(id, -32602, "Unknown tool: " + String(name).slice(0, 60));
      if (typeof args !== "object" || Array.isArray(args)) return rpcError(id, -32602, "arguments must be an object");
      if (tool.scope === "all" && !canAll) return { jsonrpc: "2.0", id, result: textResult("This key can read the dive log only. Make a key that can read everything in the app: Account, API & MCP.", true) };
      const [path, params] = tool.call(args), r = await v1(request, env, path, params);
      if (r.status !== 200) return { jsonrpc: "2.0", id, result: textResult((r.body && r.body.message) || "The request failed (" + r.status + ").", true) };
      const body = tool.post ? tool.post(r.body, args) : r.body, text = JSON.stringify(body, null, 1);
      if (text.length > MAX_TEXT) return { jsonrpc: "2.0", id, result: textResult("The answer is too large (" + text.length + " characters). Ask for less: a shorter date range (from, to), a place, or a smaller limit.", true) };
      return { jsonrpc: "2.0", id, result: textResult(text) };
    }
    default: return rpcError(id, -32601, "Method not found: " + msg.method.slice(0, 60));
  }
}

export async function handleMcp(request, env) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (request.method !== "POST") return reply({ error: "method_not_allowed", message: "This is an MCP server: send JSON-RPC with POST." }, 405, { allow: "POST, OPTIONS" });
  const who = await v1(request, env, "/ping");                                                          // the key must be valid before anything else
  if (who.status !== 200) return reply({ error: (who.body && who.body.error) || "unauthorized", message: (who.body && who.body.message) || "Send your key as the header  Authorization: Bearer <key>." }, 401, { "www-authenticate": 'Bearer realm="Dive Manager"' });
  const canAll = who.body.key.canRead === "everything";
  if (Number(request.headers.get("content-length") || 0) > 200_000) return reply(rpcError(null, -32600, "Request too large"), 413);
  let msg; try { msg = await request.json(); } catch { return reply(rpcError(null, -32700, "Parse error"), 400); }
  if (Array.isArray(msg)) {
    if (!msg.length || msg.length > 20) return reply(rpcError(null, -32600, "Send between 1 and 20 requests"), 400);
    const out = []; for (const m of msg) { const r = await handleOne(m, request, env, canAll); if (r) out.push(r); }
    return out.length ? reply(out) : reply(null, 202);
  }
  const r = await handleOne(msg, request, env, canAll);
  return r ? reply(r) : reply(null, 202);
}
