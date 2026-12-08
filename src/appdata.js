// The rest of the app's data for the read-only API and the MCP server: profile, certificates, regulator, places, trips and statistics.
// Only keys made with "Everything" reach most of this (see apikeys.js); it never returns certificate scans, the picture or anything about the sign-in.
// Counts use the app's own rule: a dive recorded by two computers counts once (public/dive-utils.js). Dates and times are plain text as stored:
// a dive's startedAt is its computer's own clock (no time zone); "today" for countdowns is the UTC day.
import U from "../public/dive-utils.js";
import T from "../public/trip-utils.js";

const MAX_DEDUPE = 1500;                                  // more dives than this: counted per computer (the exact rule is too slow for the free plan's CPU budget)
const r1 = (n) => Math.round(n * 10) / 10;

/** The signed-in person's dives as the shared logic wants them. */
export async function loadDives(env, email) {
  const { results } = await env.DB.prepare("SELECT fingerprint, device, started_at, mode, duration_sec, max_depth_m, location, shared_from FROM dives WHERE user_email = ?").bind(email).all();
  return results.map((r) => ({ fingerprint: r.fingerprint, device: r.device || "cosmiq", startedAt: r.started_at, mode: r.mode, durationSec: r.duration_sec || 0, maxDepthM: r.max_depth_m || 0, location: r.location || "", ...(r.shared_from ? { sharedFrom: r.shared_from } : {}) }));
}
/** Every dive once (the shown record of each dive), or all records when there are too many to compare. */
export const distinct = (recs) => (recs.length <= MAX_DEDUPE ? U.uniqueDives(recs) : recs.slice().sort((a, b) => a.startedAt.localeCompare(b.startedAt)));

const sum = (rs) => rs.reduce((a, r) => a + r.durationSec, 0);
const kind = (r) => (r.mode === "freedive" ? "freedive" : "scuba");
const brief = (r) => (r ? { id: r.fingerprint, startedAt: r.startedAt, maxDepthM: r.maxDepthM, durationSec: r.durationSec, location: r.location || null, device: r.device } : null);
function summarize(list) {
  const deepest = list.reduce((a, r) => (!a || r.maxDepthM > a.maxDepthM ? r : a), null), longest = list.reduce((a, r) => (!a || r.durationSec > a.durationSec ? r : a), null);
  return { dives: list.length, seconds: sum(list), deepestM: deepest ? deepest.maxDepthM : null, deepest: brief(deepest), longest: brief(longest) };
}

export async function statistics(env, email) {
  const all = await loadDives(env, email), list = distinct(all), by = (f) => { const m = new Map(); for (const r of list) { const k = f(r); (m.get(k) || m.set(k, []).get(k)).push(r); } return m; };
  const byYear = [...by((r) => r.startedAt.slice(0, 4))].sort((a, b) => b[0].localeCompare(a[0])).map(([year, rs]) => ({ year, dives: rs.length, seconds: sum(rs), deepestM: Math.max(...rs.map((r) => r.maxDepthM)) }));
  const byKind = {}; for (const k of ["scuba", "freedive"]) { const rs = list.filter((r) => kind(r) === k); byKind[k] = { dives: rs.length, seconds: sum(rs), deepestM: rs.length ? Math.max(...rs.map((r) => r.maxDepthM)) : null }; }
  const byComputer = {}; for (const r of all) { const e = (byComputer[r.device] ||= { records: 0, seconds: 0 }); e.records++; e.seconds += r.durationSec; }
  const places = U.placeStats(all.length <= MAX_DEDUPE ? all : list).slice(0, 25).map((p) => ({ place: p.name, dives: p.count, first: p.first, last: p.last }));
  return { ...summarize(list), firstDiveAt: list[0] ? list[0].startedAt : null, lastDiveAt: list.length ? list[list.length - 1].startedAt : null, byKind, byYear, topPlaces: places, byComputer,
    recordsInLog: all.length, duplicatesLeftOut: all.length - list.length,
    note: "A dive recorded by two computers (or copied from another person's log) is counted once here, and the record of the preferred computer is used. byComputer counts every record." };
}

export async function profile(env, email) {
  const p = await env.DB.prepare("SELECT full_name, dan_number, dan_plan, dan_valid_until, latest_cert_id FROM profiles WHERE user_email = ?").bind(email).first();
  const { results } = await env.DB.prepare("SELECT id, label, number, kind, certified_on, created_at FROM certs WHERE user_email = ? ORDER BY created_at DESC, id").bind(email).all();
  const certs = results.map((c) => ({ id: c.id, label: c.label, number: c.number, kind: c.kind, certifiedOn: c.certified_on, createdAt: c.created_at }));
  const latest = U.latestCert(certs, p && p.latest_cert_id), st = U.danStatus(p ? p.dan_valid_until : "", new Date());
  return { name: (p && p.full_name) || null,
    dan: { number: (p && p.dan_number) || null, plan: (p && p.dan_plan) || null, validUntil: (p && p.dan_valid_until) || null, status: st.state, daysLeft: st.days },
    latestCertification: latest ? { id: latest.id, label: latest.label, number: latest.number || null, certifiedOn: latest.certifiedOn || null, chosenByYou: !!(p && p.latest_cert_id && p.latest_cert_id === latest.id) } : null };
}

export async function certificates(env, email) {
  const [p, { results }] = await Promise.all([env.DB.prepare("SELECT latest_cert_id FROM profiles WHERE user_email = ?").bind(email).first(),
    env.DB.prepare("SELECT id, label, number, kind, certified_on, filename, mime, size, created_at FROM certs WHERE user_email = ? ORDER BY created_at DESC, id").bind(email).all()]);
  const list = results.map((c) => ({ id: c.id, label: c.label, number: c.number || null, kind: c.kind === "dan" ? "dan-document" : "certification", certifiedOn: c.certified_on || null, filename: c.filename, mime: c.mime, sizeBytes: c.size, addedAt: c.created_at }));
  const main = U.latestCert(results.map((c) => ({ id: c.id, kind: c.kind, certifiedOn: c.certified_on, createdAt: c.created_at })), p && p.latest_cert_id);
  return { certificates: list.map((c) => ({ ...c, isMain: !!main && main.id === c.id })), note: "Only the details are returned, never the scanned files." };
}

export async function regulator(env, email) {
  const r = await env.DB.prepare("SELECT name, type, baseline, since, serviced, limit_dives, limit_months, history FROM regulators WHERE user_email = ?").bind(email).first();
  if (!r) return { regulator: null };
  let history = []; try { history = JSON.parse(r.history || "[]"); } catch { history = []; }
  const reg = { name: r.name, type: r.type, baseline: r.baseline, since: r.since, serviced: r.serviced, limitDives: r.limit_dives, limitMonths: r.limit_months };
  const st = U.regulatorStatus(reg, await loadDives(env, email), new Date());
  return { regulator: { name: r.name, type: r.type || null, lastServiceMonth: r.serviced || null, serviceEveryDives: r.limit_dives || null, serviceEveryMonths: r.limit_months || null,
    divesSinceService: st.dives, divesLeft: st.divesLeft, monthsSinceService: st.months, monthsLeft: st.monthsLeft, status: st.level, dueBy: st.dueBy, history: history.map((h) => ({ serviceMonth: h.m, divesAtService: h.dives, recordedAt: h.at })) },
    note: "status is ok, orange (service soon) or red (service due). Freedives do not count towards the dive limit." };
}

export async function places(env, email) {
  const { results } = await env.DB.prepare("SELECT k, name, lat, lon FROM places WHERE user_email = ?").bind(email).all();
  const pos = new Map(results.map((p) => [p.k, p])), stats = U.placeStats(distinct(await loadDives(env, email)));
  const named = stats.map((s) => { const p = pos.get(s.key); return { place: s.name, dives: s.count, scubaDives: s.by.scuba.count, freedives: s.by.freedive.count, firstDive: s.first, lastDive: s.last, position: p ? { lat: p.lat, lon: p.lon } : null }; });
  const seen = new Set(stats.map((s) => s.key));
  return { places: [...named, ...results.filter((p) => !seen.has(p.k)).map((p) => ({ place: p.name, dives: 0, scubaDives: 0, freedives: 0, firstDive: null, lastDive: null, position: { lat: p.lat, lon: p.lon } }))],
    note: "position is where you put the place on the map, or null." };
}

function tripOut(t, dives, today) {
  const st = T.status(t, today), tot = T.totals(t), l = t.limits || {};
  const during = t.start ? dives.filter((r) => r.startedAt.slice(0, 10) >= t.start && r.startedAt.slice(0, 10) <= (t.end || t.start)) : [];
  const places = [...new Set(during.map((r) => r.location).filter(Boolean))];
  return { id: t.id, title: t.title, destination: t.destination || null, start: t.start || null, end: t.end || null,
    when: { state: st.kind, daysToGo: st.kind === "upcoming" ? st.days : null, dayOfTrip: st.kind === "ongoing" ? st.day : null, totalDays: st.total || null, text: [st.big, st.text].filter(Boolean).join(" ") },
    baggage: { diveBagKg: tot.dive, carryOnKg: tot.carry, totalKg: tot.total, limits: { diveBagKg: l.dive ?? null, carryOnKg: l.carry ?? null, totalKg: l.total ?? null }, diveBagLeftKg: T.left(tot.dive, l.dive), carryOnLeftKg: T.left(tot.carry, l.carry), totalLeftKg: T.left(tot.total, l.total) },
    packing: { packed: tot.packed, items: tot.count },
    divesDuringTrip: { dives: during.length, seconds: sum(during), deepestM: during.length ? Math.max(...during.map((r) => r.maxDepthM)) : null, places } };
}
async function loadTrips(env, email) {
  const { results } = await env.DB.prepare("SELECT id, data FROM trips WHERE user_email = ? ORDER BY id").bind(email).all();
  const out = []; for (const r of results) { try { out.push({ ...JSON.parse(r.data), id: r.id }); } catch { /* damaged row: skipped */ } } return out;
}
export async function trips(env, email) {
  const list = await loadTrips(env, email), dives = distinct(await loadDives(env, email)), today = T.todayKey(new Date());
  const s = T.sections(list, today);
  return { trips: [...s.upcoming, ...s.past, ...s.undated].map((t) => tripOut(t, dives, today)), today, note: "Trips are sorted: on now and coming first, then past ones (latest first), then trips without dates. Countdowns use the UTC day." };
}
export async function trip(env, email, id) {
  const t = (await loadTrips(env, email)).find((x) => x.id === id); if (!t) return null;
  const today = T.todayKey(new Date());
  return { ...tripOut(t, distinct(await loadDives(env, email)), today), packingLists: t.groups.map((g) => ({ name: g.name, items: g.items.map((i) => ({ name: i.name, kg: i.kg, bag: i.bag === "carry" ? "camera carry-on" : "dive bag", packed: !!i.packed })) })) };
}

export async function overview(env, email, all) {
  const dives = await loadDives(env, email), list = distinct(dives), last = list[list.length - 1] || null;
  const o = { dives: list.length, diveTimeSeconds: sum(list), lastDive: brief(last), deepest: summarize(list).deepest };
  if (!all) return o;
  const [p, reg, tr] = await Promise.all([profile(env, email), regulator(env, email), trips(env, email)]);
  const next = T.nextTrip(await loadTrips(env, email), T.todayKey(new Date()));
  return { ...o, name: p.name, latestCertification: p.latestCertification && p.latestCertification.label, danStatus: p.dan.status, regulator: reg.regulator && { status: reg.regulator.status, divesSinceService: reg.regulator.divesSinceService },
    nextTrip: next ? tr.trips.find((t) => t.id === next.id) : null, trips: tr.trips.length };
}
