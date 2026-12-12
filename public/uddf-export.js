/* UDDF export (browser global `UddfExport`, or CommonJS for tests): writes dives as a UDDF 3.2 file that other dive-log apps (and this app's own
 * Import) can read. SI units: depth in metres, time in seconds, temperature in Kelvin. A dive = { startedAt "YYYY-MM-DDTHH:MM:SS" (the computer's clock),
 * durationSec, maxDepthM, minTempC, o2Percent, number, location, position {lat, lon}, buddy, note, samples [{t, depthM, tempC}] }. */
(function (root) {
  "use strict";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));
  const kelvin = (c) => (c + 273.15).toFixed(2), num = (n, d) => (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toString();
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "x";

  /** The UDDF text for these dives. opts: { appVersion, now (ISO text, for tests) }. */
  function build(dives, opts) {
    opts = opts || {}; const sites = new Map(), buddies = new Map(), mixes = new Map();
    for (const d of dives) {
      if (d.location && !sites.has(d.location.toLowerCase())) sites.set(d.location.toLowerCase(), { id: "site" + (sites.size + 1), name: d.location, pos: d.position || null });
      if (d.buddy && !buddies.has(d.buddy.toLowerCase())) buddies.set(d.buddy.toLowerCase(), { id: "buddy" + (buddies.size + 1), name: d.buddy });
      if (d.o2Percent != null && !mixes.has(d.o2Percent)) mixes.set(d.o2Percent, { id: "mix" + d.o2Percent, o2: d.o2Percent });
    }
    const x = ['<?xml version="1.0" encoding="UTF-8"?>', '<uddf xmlns="http://www.streit.cc/uddf/3.2/" version="3.2.2">'];
    x.push(`  <generator><name>Dive Manager</name><type>logbook</type><manufacturer id="divemanager"><name>Dive Manager</name></manufacturer>${opts.appVersion ? `<version>${esc(opts.appVersion)}</version>` : ""}<datetime>${esc(opts.now || new Date().toISOString())}</datetime></generator>`);
    if (buddies.size) x.push("  <diver>", ...[...buddies.values()].map((b) => `    <buddy id="${b.id}"><personal><firstname>${esc(b.name)}</firstname></personal></buddy>`), "  </diver>");
    if (sites.size) x.push("  <divesite>", ...[...sites.values()].map((s) => `    <site id="${s.id}"><name>${esc(s.name)}</name>${s.pos ? `<geography><latitude>${num(s.pos.lat, 6)}</latitude><longitude>${num(s.pos.lon, 6)}</longitude></geography>` : ""}</site>`), "  </divesite>");
    if (mixes.size) x.push("  <gasdefinitions>", ...[...mixes.values()].map((m) => `    <mix id="${m.id}"><name>${m.o2 === 21 ? "Air" : "EAN" + m.o2}</name><o2>${num(m.o2 / 100, 2)}</o2><n2>${num(1 - m.o2 / 100, 2)}</n2><he>0</he></mix>`), "  </gasdefinitions>");
    x.push("  <profiledata>");
    const byDay = new Map(); for (const d of dives.slice().sort((a, b) => a.startedAt.localeCompare(b.startedAt))) { const k = d.startedAt.slice(0, 10); if (!byDay.has(k)) byDay.set(k, []); byDay.get(k).push(d); }
    let g = 0, n = 0;
    for (const list of byDay.values()) {
      x.push(`    <repetitiongroup id="group${++g}">`);
      for (const d of list) {
        const links = [d.location && `<link ref="${sites.get(d.location.toLowerCase()).id}"/>`, d.buddy && `<link ref="${buddies.get(d.buddy.toLowerCase()).id}"/>`].filter(Boolean).join("");
        x.push(`      <dive id="dive${++n}">`, `        <informationbeforedive><datetime>${esc(d.startedAt)}</datetime>${d.number != null ? `<divenumber>${d.number}</divenumber>` : ""}${links}</informationbeforedive>`);
        if (d.o2Percent != null) x.push(`        <tankdata><link ref="mix${d.o2Percent}"/></tankdata>`);
        const s = d.samples || []; if (s.length) { x.push("        <samples>"); for (const p of s) x.push(`          <waypoint><divetime>${Math.round(p.t)}</divetime><depth>${num(p.depthM, 2)}</depth>${p.tempC != null ? `<temperature>${kelvin(p.tempC)}</temperature>` : ""}</waypoint>`); x.push("        </samples>"); }
        x.push(`        <informationafterdive><greatestdepth>${num(d.maxDepthM, 2)}</greatestdepth><diveduration>${Math.round(d.durationSec)}</diveduration>${d.minTempC != null ? `<lowesttemperature>${kelvin(d.minTempC)}</lowesttemperature>` : ""}${d.note ? `<notes>${String(d.note).split(/\n+/).map((p) => `<para>${esc(p)}</para>`).join("")}</notes>` : ""}</informationafterdive>`, "      </dive>");
      }
      x.push("    </repetitiongroup>");
    }
    x.push("  </profiledata>", "</uddf>");
    return x.join("\n") + "\n";
  }
  /** A file name for one dive: "dive-166-pulau-pramuka-2025-04-27.uddf". */
  const fileName = (d) => `dive-${d.number != null ? d.number + "-" : ""}${d.location ? slug(d.location) + "-" : ""}${d.startedAt.slice(0, 10)}.uddf`;
  const api = { build, fileName };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.UddfExport = api;
})(typeof self !== "undefined" ? self : this);
