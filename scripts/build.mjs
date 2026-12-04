// Builds data/unemployment-rate.csv, data/labour-force-participation-rate.csv
// and data/latest.csv from two ILOSTAT indicators (ILO modelled estimates,
// ILOEST) as fetched into archive/ by scripts/fetch.mjs. Fails if the data
// break the checks below. Parsing and area typing follow
// https://github.com/datasets/employment-by-sector (scripts/build.mjs).
// Run from the dataset root: node scripts/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const sources = JSON.parse(readFileSync("archive/sources.json", "utf8"));
const [UNE, LFP] = sources.indicators;

function parseCSV(s) {
  s = s.replace(/^﻿/, "");
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) {
      if (c === '"') { if (s[i + 1] === '"') { f += '"'; i++; } else q = false; }
      else f += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && s[i + 1] === "\n") i++;
      row.push(f); rows.push(row); row = []; f = "";
    } else f += c;
  }
  if (f !== "" || row.length) { row.push(f); rows.push(row); }
  return rows.filter((r) => r.length > 1 || r[0] !== "");
}
const table = (text) => { const [h, ...b] = parseCSV(text); return b.map((r) => Object.fromEntries(h.map((k, i) => [k, r[i]]))); };
const load = (id) => table(gunzipSync(readFileSync(`archive/${id}.csv.gz`)).toString("utf8"));

const areaName = Object.fromEntries(table(readFileSync("archive/dic-ref_area.csv", "utf8")).map((r) => [r.ref_area, r["ref_area.label"]]));
const fail = [];

// ILO aggregates that are neither regions nor income groups.
const OTHER = new Set(["X82", "X83", "X84", "X85", "X87", "X88", "X89", "X90", "X91", "X92", "X97", "X98", "X99", "XA1"]);
function areaType(code) {
  const name = areaName[code];
  if (!name) { fail.push(`no name for ${code}`); return ""; }
  if (/^[A-Z]{3}$/.test(code) && !/^X/.test(code)) return "country";
  if (code === "X01") return "world";
  if (OTHER.has(code)) return "other_grouping";
  if (/^World: (Low|Lower-middle|Upper-middle|High) income$/.test(name)) return "world_income_group";
  if (/: (Low|Lower-middle|Upper-middle|High) income$/.test(name)) return "region_income_group";
  if (/^X[0-9A-Z]{2}$/.test(code) && !name.includes(":")) return "region";
  fail.push(`unclassified area ${code} ${name}`); return "";
}

const SEX = { SEX_T: "total", SEX_F: "female", SEX_M: "male" };
const AGE = { "AGE_YTHADULT_YGE15": "15+", "AGE_YTHADULT_Y15-24": "15-24", "AGE_YTHADULT_YGE25": "25+", "AGE_YTHADULT_Y15-64": "15-64" };
const AGE_UNE = ["15+", "15-24", "25+"];
const AGE_LFP = ["15+", "15-24", "25+", "15-64"]; // ILO also publishes 10-year bands (AGE_AGGREGATE_*); they stay in the archive.

function read(id, indicator, ages) {
  const m = new Map(); // area|sex|age|year -> {x, s}
  for (const r of load(id)) {
    if (r.indicator !== indicator) fail.push(`indicator ${r.indicator}`);
    if (!(r.sex in SEX)) fail.push(`sex ${r.sex}`);
    if (!["", "R"].includes(r.obs_status)) fail.push(`unexpected obs_status ${r.obs_status}`);
    const age = AGE[r.classif1];
    if (!age) continue; // 10-year bands, not published here
    if (!ages.includes(age)) { fail.push(`age ${age} unexpected for ${id}`); continue; }
    const x = Number(r.obs_value);
    if (r.obs_value === "" || !Number.isFinite(x) || x < 0 || x > 100) fail.push(`bad value ${JSON.stringify(r)}`);
    const k = `${r.ref_area}|${r.sex}|${age}|${r.time}`;
    if (m.has(k)) fail.push(`duplicate ${k}`);
    m.set(k, { x, s: r.obs_status });
  }
  return m;
}
const une = read(UNE, "UNE_2EAP_SEX_AGE_RT", AGE_UNE);
const lfp = read(LFP, "EAP_2WAP_SEX_AGE_RT", AGE_LFP);

const keys = (m) => [...m.keys()].map((k) => k.split("|"));
const areas = [...new Set([...keys(une), ...keys(lfp)].map((k) => k[0]))].sort((a, b) => (a.startsWith("X") - b.startsWith("X")) || a.localeCompare(b));
const years = [...new Set([...keys(une), ...keys(lfp)].map((k) => +k[3]))].sort((a, b) => a - b);
const startYear = Math.min(...keys(une).map((k) => +k[3]));
const lastReal = Math.max(...[...une, ...lfp].filter(([, o]) => o.s === "R").map(([k]) => +k.split("|")[3]));
const lastYear = years.at(-1);

// Completeness: for every area, sex and age, the years present are one unbroken run, and the run is the same
// for all series of that area (ILO publishes no estimate for a few conflict-affected country-years).
const gaps = [];
for (const [m, ages, name] of [[une, AGE_UNE, "unemployment"], [lfp, AGE_LFP, "participation"]]) {
  for (const a of areas) {
    const spans = new Set();
    for (const s of Object.keys(SEX)) for (const g of ages) {
      const ys = years.filter((y) => m.has(`${a}|${s}|${g}|${y}`));
      if (!ys.length) { fail.push(`no ${name} data ${a} ${s} ${g}`); continue; }
      if (ys.at(-1) - ys[0] + 1 !== ys.length) fail.push(`hole in ${name} ${a} ${s} ${g}`);
      spans.add(`${ys[0]}-${ys.at(-1)}`);
    }
    if (spans.size > 1) fail.push(`${name} ${a}: series cover different years ${[...spans]}`);
    const [s0, s1] = [...spans][0].split("-").map(Number);
    if (s1 < lastYear) gaps.push(`${a} ${name} ends ${s1}`);
  }
}
// Consistency: the total lies between the female and the male value (a rate for everyone is a weighted mean of the two).
const tol = 0.05; // ILO rounds to 0.001; allow rounding noise
for (const [m, ages, name] of [[une, AGE_UNE, "unemployment"], [lfp, AGE_LFP, "participation"]]) {
  for (const [k, o] of m) {
    const [a, s, g, y] = k.split("|");
    if (s !== "SEX_T") continue;
    const f = m.get(`${a}|SEX_F|${g}|${y}`)?.x, ma = m.get(`${a}|SEX_M|${g}|${y}`)?.x;
    if (f === undefined || ma === undefined) continue;
    if (o.x < Math.min(f, ma) - tol || o.x > Math.max(f, ma) + tol) fail.push(`${name} total outside female/male ${a} ${g} ${y}`);
  }
}
// Age sanity for participation: 15+ lies between 15-24 and 25+ is not guaranteed (the youth rate is lower), so check only that 15+ <= 15-64 is not assumed; skip.

const q = (s) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
const num = (x) => String(Math.round(x * 1000) / 1000);
// basis: "observed" = ILO flags the value R (real value, from national survey data; only the unemployment series carry R
// on the age groups published here); "estimate" = no ILO flag (model-based or imputed, ILO does not say which);
// "projection" = after the last year with any R flag (publisher-derived, see README).
const flag = (s, y) => (y > lastReal ? "projection" : s === "R" ? "observed" : "estimate");
const head = (col) => `area_code,area,area_type,year,sex,age_group,${col},basis`;
const out = (m, ages, col) => {
  const rows = [head(col)];
  for (const a of areas) {
    const type = areaType(a), name = q(areaName[a] ?? "");
    for (let y = startYear; y <= lastYear; y++) for (const s of Object.keys(SEX)) for (const g of ages) {
      const o = m.get(`${a}|${s}|${g}|${y}`);
      if (!o) continue;
      rows.push([a, name, type, y, SEX[s], g, num(o.x), flag(o.s, y)].join(","));
    }
  }
  return rows;
};
const uneRows = out(une, AGE_UNE, "unemployment_rate_pct");
const lfpRows = out(lfp, AGE_LFP, "participation_rate_pct");

// One wide row per area for the latest year with national data.
const latestRows = ["area_code,area,area_type,year,unemployment_total_pct,unemployment_female_pct,unemployment_male_pct,unemployment_youth_15_24_pct,participation_total_pct,participation_female_pct,participation_male_pct"];
const g = (m, a, s, ag) => { const o = m.get(`${a}|${s}|${ag}|${lastReal}`); return o ? num(o.x) : ""; };
for (const a of areas) {
  if (!une.has(`${a}|SEX_T|15+|${lastReal}`)) continue; // no national-data year for this area (conflict-affected)
  latestRows.push([a, q(areaName[a] ?? ""), areaType(a), lastReal,
    g(une, a, "SEX_T", "15+"), g(une, a, "SEX_F", "15+"), g(une, a, "SEX_M", "15+"), g(une, a, "SEX_T", "15-24"),
    g(lfp, a, "SEX_T", "15+"), g(lfp, a, "SEX_F", "15+"), g(lfp, a, "SEX_M", "15+")].join(","));
}

if (fail.length) { console.error([...new Set(fail)].slice(0, 30).join("\n")); console.error(`${fail.length} build check failures`); process.exit(1); }
writeFileSync("data/unemployment-rate.csv", uneRows.join("\n") + "\n");
writeFileSync("data/labour-force-participation-rate.csv", lfpRows.join("\n") + "\n");
writeFileSync("data/latest.csv", latestRows.join("\n") + "\n");
console.log(`areas with trailing gaps: ${[...new Set(gaps)].join("; ")}`);
console.log(`edition ${sources.edition}; years ${startYear}-${lastYear} (national data to ${lastReal}, projections after); ${areas.length} areas`);
console.log(`unemployment-rate.csv ${uneRows.length - 1} rows; labour-force-participation-rate.csv ${lfpRows.length - 1} rows; latest.csv ${latestRows.length - 1} rows`);
