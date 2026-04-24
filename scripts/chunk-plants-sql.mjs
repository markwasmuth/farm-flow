// Split the plants seed SQL into ~8KB chunks at statement boundaries.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
// Strip top-level comment lines first so they don't glue onto statement 1
const rawSrc = readFileSync(resolve(root, 'supabase', 'migrations', '0003_seed_plants.sql'), 'utf8');
const src = rawSrc.split('\n').filter(line => !line.trim().startsWith('--')).join('\n');

// Each plant is a single multi-line statement ending with `FROM new_asset;`
// Split on `;\n\n` (semi + blank line) keeps statements intact.
const statements = src.split(/;\s*\n\s*\n/).map(s => s.trim()).filter(Boolean);

// Re-add trailing semicolon
const fullStmts = statements.map(s => s.endsWith(';') ? s : s + ';');

// Bucket into chunks of ~10 statements each
const chunkSize = 8;
const chunks = [];
for (let i = 0; i < fullStmts.length; i += chunkSize) {
  chunks.push(fullStmts.slice(i, i + chunkSize).join('\n\n'));
}

const outDir = resolve(root, 'supabase', 'migrations', 'chunks');
mkdirSync(outDir, { recursive: true });
// Clean old chunks
for (const f of readdirSync(outDir)) unlinkSync(resolve(outDir, f));

chunks.forEach((c, i) => {
  const file = resolve(outDir, `plants-chunk-${String(i + 1).padStart(2, '0')}.sql`);
  writeFileSync(file, c);
  console.log(`chunk ${i + 1}: ${c.length} bytes (${c.split(';').length - 1} statements)`);
});
console.log(`Total: ${fullStmts.length} statements in ${chunks.length} chunks`);
