// Build SQL seed files from the legacy Rock Bottom Farm Google Sheets data.
// Outputs three files (small enough to apply individually):
//   supabase/migrations/0002_seed_zones.sql
//   supabase/migrations/0003_seed_plants.sql
//   supabase/migrations/0004_seed_activity.sql

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const zones = JSON.parse(readFileSync(resolve(root, 'seed-zones.json'), 'utf8'));
const plants = JSON.parse(readFileSync(resolve(root, 'seed-plants.json'), 'utf8'));
const activity = JSON.parse(readFileSync(resolve(root, 'seed-activity-log.json'), 'utf8'));

function sq(v) {
  if (v === null || v === undefined || v === '') return 'NULL';
  return `'${String(v).replace(/'/g, "''")}'`;
}
function n(v) {
  if (v === null || v === undefined || v === '') return 'NULL';
  return Number(v);
}
function slugify(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function parseDateLoose(s) {
  if (!s) return null;
  const str = String(s).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) return str.slice(0, 10);
  const m = str.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (m) {
    const months = { jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12 };
    const mo = months[m[1].slice(0,3).toLowerCase()];
    if (mo) return `${m[2]}-${String(mo).padStart(2,'0')}-01`;
  }
  return null;
}

const PROPERTY_LOOKUP = "(SELECT id FROM properties WHERE slug = 'rock-bottom-farm')";
function ZONE_LOOKUP(slug) {
  return `(SELECT id FROM zones WHERE slug = '${slug}' AND property_id = ${PROPERTY_LOOKUP})`;
}

// ============== FILE 1: ZONES + BED ASSETS ==============
{
  const out = [];
  out.push('-- Rock Bottom Farm — Real Zones (from legacy Google Sheets)');
  out.push('');
  zones.rows.forEach((z) => {
    const slug = slugify(z['Zone Name']);
    const desc = [
      z['Description'],
      z['Grass Type / Notes'] && `\n\nNotes: ${z['Grass Type / Notes']}`,
      z['Managed By'] && `\n\nManaged by: ${z['Managed By']}`,
      z['Irrigation'] && `\n\nIrrigation: ${z['Irrigation']}`,
    ].filter(Boolean).join('');
    out.push(`INSERT INTO zones (property_id, name, slug, sort_order, description) VALUES (${PROPERTY_LOOKUP}, ${sq(z['Zone Name'])}, ${sq(slug)}, ${n(z['Zone #'])}, ${sq(desc)});`);
  });
  out.push('');
  out.push('-- One bed asset per zone (so plants can attach via asset_id)');
  zones.rows.forEach((z) => {
    const slug = slugify(z['Zone Name']);
    const isProblem = /CONFIRM|do not double-fertilize|PROFESSIONALLY MANAGED/i.test(z['Description'] || '');
    out.push(`INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, is_problem_spot, description) VALUES (${PROPERTY_LOOKUP}, ${ZONE_LOOKUP(slug)}, 'bed', ${sq(z['Zone Name'] + ' bed')}, 'unknown', ${isProblem}, ${sq(z['Description'])});`);
  });
  const outDir = resolve(root, 'supabase', 'migrations');
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, '0002_seed_zones.sql'), out.join('\n'));
  console.log(`zones+beds → 0002_seed_zones.sql (${out.length} lines, ${out.join('\n').length} bytes)`);
}

// ============== FILE 2: PLANTS ==============
{
  const out = [];
  out.push('-- Rock Bottom Farm — Real Plants (40 entries)');
  out.push('');
  // Use CTEs to chain asset INSERT → plants INSERT for each plant.
  plants.rows.forEach((p) => {
    const zone = zones.rows.find(z => z['Zone #'] == p['Zone #']);
    if (!zone) {
      out.push(`-- SKIPPED ${p['Common Name']} — zone ${p['Zone #']} not found`);
      return;
    }
    const slug = slugify(zone['Zone Name']);
    const careNotes = [
      p['Watering Instructions'] && `Watering: ${p['Watering Instructions']}`,
      p['Recommended Fertilizer'] && `Fertilizer: ${p['Recommended Fertilizer']}`,
      p['Key Notes / Warnings'] && `Notes/Warnings: ${p['Key Notes / Warnings']}`,
    ].filter(Boolean).join('\n\n');
    out.push(`WITH new_asset AS (`);
    out.push(`  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)`);
    out.push(`  VALUES (${PROPERTY_LOOKUP}, ${ZONE_LOOKUP(slug)}, 'plant', ${sq(p['Common Name'])}, 'good', ${sq(careNotes)})`);
    out.push(`  RETURNING id`);
    out.push(`)`);
    out.push(`INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)`);
    out.push(`SELECT id, ${sq(p['Common Name'])}, ${sq(p['Scientific Name'])}, ${n(p['Qty'])}, ${sq(p['Irrigation'])}, ${sq(careNotes)} FROM new_asset;`);
    out.push('');
  });
  writeFileSync(resolve(root, 'supabase', 'migrations', '0003_seed_plants.sql'), out.join('\n'));
  console.log(`plants → 0003_seed_plants.sql (${out.length} lines, ${out.join('\n').length} bytes)`);
}

// ============== FILE 3: ACTIVITY ==============
{
  const out = [];
  out.push('-- Rock Bottom Farm — Real Activity Log entries');
  out.push('');
  activity.rows.forEach((a) => {
    const d = parseDateLoose(a['Date']) || new Date().toISOString().slice(0,10);
    out.push(`INSERT INTO activity_entries (property_id, entry_date, entry_type, title, details, performed_by_name, product_used) VALUES (${PROPERTY_LOOKUP}, '${d}'::date, ${sq(a['Task Type'] || 'general')}, ${sq(a['Plant / Area'] || a['Task Type'])}, ${sq(a['Notes'])}, ${sq(a['Completed By'])}, ${sq(a['Product Used'])});`);
  });
  writeFileSync(resolve(root, 'supabase', 'migrations', '0004_seed_activity.sql'), out.join('\n'));
  console.log(`activity → 0004_seed_activity.sql (${out.length} lines, ${out.join('\n').length} bytes)`);
}
