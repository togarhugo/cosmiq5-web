import { createRequire } from "node:module";
import assert from "node:assert/strict";
import test from "node:test";
import { DOMParser } from "@xmldom/xmldom";
const require = createRequire(import.meta.url);
const U = require("../public/dive-utils.js"), X = require("../public/uddf-export.js"), I = require("../public/dive-import.js");

/** A tidy scuba dive: down to 30 m in 4 minutes, 6 minutes there, up, a 3 minute stop at 5 m, out. */
function dive() {
  const d = []; let t = 0;
  for (let i = 0; i < 24; i++) d.push(Math.min(30, (i + 1) * 1.25));                       // 10 s steps: 24 steps = 4 min to 30 m
  for (let i = 0; i < 36; i++) d.push(30);                                                 // 6 min at 30 m
  for (let i = 0; i < 25; i++) d.push(30 - (i + 1) * 1);                                   // 25 steps up to 5 m: 6 m/min
  for (let i = 0; i < 18; i++) d.push(5 + (i % 2 ? 0.3 : -0.2));                           // 3 min stop at about 5 m
  d.push(2, 0, 0); return d.map((m) => ({ t: (t += 10), depthM: +m.toFixed(2) }));
}

test("profile facts: average depth, time below 30 m, descent, fastest ascent, safety stop, PPO2", () => {
  const f = U.profileFacts(dive(), { o2Percent: 32 });
  assert.equal(f.maxDepthM, 30); assert.ok(f.avgDepthM > 18 && f.avgDepthM < 26, "average " + f.avgDepthM);
  assert.ok(f.below30.seconds >= 350 && f.below30.seconds <= 400, "about six minutes at 30 m: " + f.below30.seconds);
  assert.ok(f.descent.toM >= 28.5 && f.descent.toM <= 30 && f.descent.seconds >= 230 && f.descent.seconds <= 240, JSON.stringify(f.descent)); assert.ok(Math.abs(f.descent.rateMPerMin - 7.5) < 0.01, "7.5 m/min: " + f.descent.rateMPerMin);
  assert.ok(f.maxAscent.rateMPerMin > 5 && f.maxAscent.rateMPerMin < 7.5, "about 6 m/min: " + f.maxAscent.rateMPerMin);
  assert.ok(f.safetyStop && f.safetyStop.seconds >= 150 && f.safetyStop.seconds <= 230 && f.safetyStop.minM >= 4.7 && f.safetyStop.maxM <= 6.1, JSON.stringify(f.safetyStop));
  assert.ok(Math.abs(f.ppo2AtMax - 0.32 * 4) < 1e-9, "PPO2 = 32 % x 4 bar"); assert.equal(U.profileFacts(dive(), {}).ppo2AtMax, null, "no gas, no PPO2");
  assert.equal(U.profileFacts([{ t: 10, depthM: 1 }, { t: 20, depthM: 2 }]), null, "too few samples");
  const shallow = U.profileFacts(Array.from({ length: 40 }, (_, i) => ({ t: (i + 1) * 10, depthM: i < 5 ? i : i > 35 ? 40 - i : 4 })), { o2Percent: 21 }); assert.equal(shallow.below30, null); assert.equal(shallow.descent, null, "a shallow dive has no descent figure (under 5 m)");
});

test("ascent rates: positive going up, zero at the surface", () => {
  const r = U.ascentRates(dive()), s = dive(); assert.equal(r.length, s.length); assert.ok(r[5] < 0, "going down is negative"); assert.ok(r[s.map((x) => x.depthM).lastIndexOf(20)] > 4, "going up"); assert.ok(r.every((x) => Number.isFinite(x)) && r[r.length - 1] <= 6.1, "finite, and slowing at the surface");
});

test("UDDF export: valid, with the dive's figures, place, buddy, note and gas, and this app's own import reads it back", () => {
  const samples = dive().map((s) => ({ ...s, tempC: 28.5 })), d = { startedAt: "2025-04-27T10:51:00", durationSec: 2404, maxDepthM: 37.6, minTempC: 28.5, o2Percent: 32, number: 166, location: "Pulau <Pramuka> & co", position: { lat: -5.746535, lon: 106.613868 }, buddy: "Sharon", note: "Manta at 25 m.\n\nVisibility 20 m & calm.", samples };
  const xml = X.build([d], { appVersion: "0.23.0", now: "2026-12-08T10:00:00Z" });
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>\n<uddf xmlns="http:\/\/www\.streit\.cc\/uddf\/3\.2\/" version="3\.2\.2">/); assert.match(xml, /<name>Dive Manager<\/name>/); assert.match(xml, /<version>0\.23\.0<\/version>/);
  assert.match(xml, /<name>Pulau &lt;Pramuka&gt; &amp; co<\/name>/, "text is escaped"); assert.match(xml, /<latitude>-5\.746535<\/latitude><longitude>106\.613868<\/longitude>/); assert.match(xml, /<firstname>Sharon<\/firstname>/); assert.match(xml, /<para>Manta at 25 m\.<\/para><para>Visibility 20 m &amp; calm\.<\/para>/);
  assert.match(xml, /<mix id="mix32"><name>EAN32<\/name><o2>0\.32<\/o2>/); assert.match(xml, /<temperature>301\.65<\/temperature>/, "Kelvin"); assert.match(xml, /<greatestdepth>37\.6<\/greatestdepth><diveduration>2404<\/diveduration>/);
  const doc = new DOMParser().parseFromString(xml, "application/xml"); assert.equal(doc.getElementsByTagName("parsererror").length, 0, "well-formed XML");
  const back = I.parseUddf(xml, "peregrine", DOMParser); assert.equal(back.dives.length, 1); const b = back.dives[0];
  assert.deepEqual([b.startedAt, b.durationSec, b.maxDepthM, b.o2Percent, b.number, b.minTempC], ["2025-04-27T10:51:00", 2404, 37.6, 32, 166, 28.5]); assert.equal(b.samples.length, samples.length); assert.deepEqual(b.samples[23].slice(0, 2), [240, 30]);
  assert.equal(X.fileName(d), "dive-166-pulau-pramuka-co-2025-04-27.uddf"); assert.equal(X.fileName({ startedAt: "2025-04-27T10:51:00" }), "dive-2025-04-27.uddf");
  const bare = X.build([{ startedAt: "2025-04-27T10:51:00", durationSec: 600, maxDepthM: 10, samples: [] }]); assert.ok(!/<divesite>|<diver>|<gasdefinitions>|<samples>|<notes>/.test(bare), "only what exists is written"); assert.equal(new DOMParser().parseFromString(bare, "application/xml").getElementsByTagName("parsererror").length, 0);
  const two = X.build([{ ...d, startedAt: "2025-04-28T09:00:00" }, d]); assert.equal((two.match(/<repetitiongroup/g) || []).length, 2, "one group per day"); assert.equal((two.match(/<site /g) || []).length, 1, "a place is written once");
});
