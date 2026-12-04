// Downloads two ILOSTAT indicators of the ILO modelled estimates (database
// ILOEST) from ILOSTAT's keyless bulk download service (rplumber.ilo.org):
//   UNE_2EAP_SEX_AGE_RT_A  Unemployment rate by sex and age (%)
//   EAP_2WAP_SEX_AGE_RT_A  Labour force participation rate by sex and age (%)
// plus the code lists they need, the SDMX dataflows (definitions and caveats)
// and the ILO rights and permissions page, into archive/. Each file is recorded
// with its size and SHA-256 in archive/sources.json, with the edition read from
// ILOSTAT's table of contents (e.g. "Nov. 2025"). Same pattern as
// https://github.com/datasets/employment-by-sector (scripts/fetch.mjs).
// Run from the dataset root: node scripts/fetch.mjs
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";

const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
const IDS = ["UNE_2EAP_SEX_AGE_RT_A", "EAP_2WAP_SEX_AGE_RT_A"];
const R = "https://rplumber.ilo.org";
const FILES = [
  // name, url, required
  ...IDS.map((id) => [`${id}.csv.gz`, `${R}/data/indicator?id=${id}&format=.csv.gz`, true]),
  ["toc-indicator.csv", `${R}/metadata/toc/indicator/?lang=en&format=.csv`, true],
  ["dic-ref_area.csv", `${R}/metadata/dic/?var=ref_area&lang=en&format=.csv`, true],
  ["dic-classif1.csv", `${R}/metadata/dic/?var=classif1&lang=en&format=.csv`, true],
  ["dic-obs_status.csv", `${R}/metadata/dic/?var=obs_status&lang=en&format=.csv`, true],
  ["dataflow-DF_UNE_2EAP_SEX_AGE_RT.xml", "https://sdmx.ilo.org/rest/dataflow/ILO/DF_UNE_2EAP_SEX_AGE_RT?detail=full", true],
  ["dataflow-DF_EAP_2WAP_SEX_AGE_RT.xml", "https://sdmx.ilo.org/rest/dataflow/ILO/DF_EAP_2WAP_SEX_AGE_RT?detail=full", true],
  // Licence page: archived for provenance only; it may refuse CI runners, so a failure keeps the old copy.
  ["ilo-rights-and-permissions.html", "https://www.ilo.org/rights-and-permissions", false],
];

async function get(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

const old = existsSync("archive/sources.json") ? JSON.parse(readFileSync("archive/sources.json", "utf8")) : { files: [] };
const files = [];
let tocRows = [];
for (const [name, url, required] of FILES) {
  let buf;
  try { buf = await get(url); }
  catch (e) {
    if (required) throw e;
    console.warn(`kept archived copy of ${name}: ${e.message}`);
    const prev = old.files.find((f) => f.name === name);
    if (prev) files.push(prev);
    continue;
  }
  if (name === "toc-indicator.csv") {
    // Keep only the header and these indicators' rows: the full table of contents changes daily.
    const lines = buf.toString("utf8").replace(/^﻿/, "").split(/\r?\n/);
    tocRows = IDS.map((id) => {
      const row = lines.find((l) => l.startsWith(`"${id}"`));
      if (!row) throw new Error(`${id} not in ILOSTAT table of contents`);
      return row;
    });
    buf = Buffer.from([lines[0], ...tocRows].join("\n") + "\n");
  }
  writeFileSync(`archive/${name}`, buf);
  files.push({ name, url, bytes: buf.length, sha256: createHash("sha256").update(buf).digest("hex") });
  console.log(name, buf.length);
}
const editions = tocRows.map((r) => r.match(/ILO modelled estimates, ([^"(]+?) \(%\)/)?.[1]);
if (editions.some((e) => !e) || new Set(editions).size !== 1) throw new Error(`cannot read one edition from: ${editions}`);
const lastUpdates = tocRows.map((r) => r.match(/"(\d\d\/\d\d\/\d{4} [\d:]+)"/)?.[1] ?? null);
writeFileSync("archive/sources.json", JSON.stringify({ indicators: IDS, edition: editions[0], ilostat_last_update: Object.fromEntries(IDS.map((id, i) => [id, lastUpdates[i]])), retrieved: new Date().toISOString().slice(0, 10), files }, null, 2) + "\n");
console.log("edition", editions[0], "last update", lastUpdates.join(", "));
