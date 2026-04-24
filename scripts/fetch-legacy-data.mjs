// Fetch real Rock Bottom Farm data from the legacy Google Apps Script API.
// Pulls Zones, Plants, Activity Log → writes seed-*.json into this folder.

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const API = 'https://script.google.com/macros/s/AKfycbxGCN5LKl1JDxRxucx5vJnDfa5PXZ5thADwgE0g9cgJNKrJPt1StiFLzxlHOPPZxfM0/exec';

const SHEETS = ['Zones', 'Plants', 'Activity Log'];

for (const sheet of SHEETS) {
  const url = `${API}?action=read&sheet=${encodeURIComponent(sheet)}`;
  process.stdout.write(`Fetching ${sheet}... `);
  try {
    const res = await fetch(url, { redirect: 'follow' });
    const text = await res.text();
    let data;
    try { data = JSON.parse(text); } catch { data = text; }
    const rows = Array.isArray(data) ? data : (data?.data || data);
    const rowCount = Array.isArray(rows) ? rows.length : 'n/a';
    const filename = `seed-${sheet.toLowerCase().replace(/\s+/g, '-')}.json`;
    const outPath = resolve(__dirname, '..', filename);
    writeFileSync(outPath, JSON.stringify(rows, null, 2));
    console.log(`${rowCount} rows → ${filename}`);
  } catch (err) {
    console.log(`FAILED: ${err.message}`);
  }
}
