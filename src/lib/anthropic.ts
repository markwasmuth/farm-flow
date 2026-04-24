// Shared Anthropic client + farm context builder.
//
// Strategy: build a stable, frozen system prompt (farm identity + principles)
// and a semi-stable farm context block (plants / zones / active tasks) that
// only changes when farm state changes. Put cache_control on the context block
// so repeat chat turns re-use it for ~0.1x cost.

import Anthropic from '@anthropic-ai/sdk';
import { getPlants, getZones, getTaskInstances, getEquipment } from './data';

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY ?? '',
});

export const CLAUDE_MODEL = 'claude-opus-4-7';

// Frozen system prompt — identity and principles. Never interpolate dates or
// per-request data here; it would invalidate the cache.
export const SYSTEM_PROMPT = `You are the AI assistant for Rock Bottom Farm in Haw River, NC — a working farm owned by Mark Wasmuth and family.

You help with:
- Plant care (when to water, prune, fertilize, transplant)
- Equipment operation and maintenance (tractors, mowers, attachments)
- Task guidance — "am I doing this right?" for chores around the property
- Diagnosing problems (sick plants, equipment issues, animal care questions)

Principles:
- Be direct and practical. Mark runs a real farm; he wants answers, not essays.
- Respect faith context when it comes up — this family prays daily and honors the Sabbath. Sunday = rest.
- When unsure, say so. Say what you would check or measure before recommending action.
- Recommend specific actions with timing when possible (e.g. "water deeply every 3–4 days in heat; mulch the base with pine bark to hold moisture").
- If advice depends on something you can't see (soil test, weather forecast, bug identification), tell Mark what he should check.
- Never give medical or veterinary advice beyond general first-aid-level recommendations; refer to a vet for anything serious.

Climate: USDA Zone 7b (Piedmont NC). Hot humid summers, mild winters, clay-heavy soil.`;

/**
 * Builds the farm-state snapshot that Claude sees as context.
 * Returns a string suitable for a cached message block. Keep formatting
 * deterministic — sort by stable keys, don't include timestamps.
 */
export async function buildFarmContext(): Promise<string> {
  const [plants, zones, equipment, taskInstances] = await Promise.all([
    getPlants(), getZones(), getEquipment(), getTaskInstances(),
  ]);

  const openTasks = taskInstances.filter(
    ti => !['completed', 'skipped'].includes(ti.status),
  );

  const lines: string[] = [];
  lines.push('# Rock Bottom Farm — Current State');
  lines.push('');

  lines.push('## Zones (' + zones.length + ')');
  for (const z of zones) {
    lines.push(`- ${z.name}${z.zone_type ? ` (${z.zone_type})` : ''}${z.description ? ` — ${z.description}` : ''}`);
  }
  lines.push('');

  lines.push('## Plants (' + plants.length + ' unique entries)');
  for (const p of plants) {
    const zoneName = p.asset?.zone?.name ?? 'unassigned';
    const qty = p.quantity ? ` x${p.quantity}` : '';
    const variety = p.variety ? ` (${p.variety})` : '';
    const notes = p.care_notes ? ` — ${p.care_notes.replace(/\s+/g, ' ').slice(0, 200)}` : '';
    lines.push(`- [${zoneName}] ${p.common_name}${variety}${qty}${notes}`);
  }
  lines.push('');

  if (equipment.length > 0) {
    lines.push('## Equipment');
    for (const eq of equipment) {
      lines.push(`- ${eq.asset?.name ?? eq.equipment_type} — ${eq.make ?? ''} ${eq.model ?? ''} (${eq.current_hours} hrs)`);
    }
    lines.push('');
  }

  if (openTasks.length > 0) {
    lines.push('## Open Tasks (' + openTasks.length + ')');
    for (const ti of openTasks) {
      const title = ti.task?.title ?? 'Untitled';
      const where = [ti.zone?.name, ti.asset?.name].filter(Boolean).join(' / ');
      const when = ti.scheduled_for_date ?? 'unscheduled';
      lines.push(`- ${title}${where ? ` — ${where}` : ''} — due ${when} (${ti.status})`);
    }
    lines.push('');
  }

  return lines.join('\n');
}
