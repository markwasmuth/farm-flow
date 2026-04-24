'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Zone, Asset } from '@/lib/types';

export default function NewTaskForm({
  zones, assets, categories, action,
}: {
  zones: Zone[];
  assets: Asset[];
  categories: string[];
  action: (formData: FormData) => Promise<void>;
}) {
  const [zoneId, setZoneId] = useState('');
  const filteredAssets = zoneId ? assets.filter(a => a.zone_id === zoneId) : assets;

  return (
    <form action={action} className="rounded-2xl bg-white p-6 shadow-sm space-y-5">
      <Field label="Title *">
        <input required name="title"
          className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5" placeholder="What needs to happen?" />
      </Field>

      <Field label="Description">
        <textarea name="description" rows={3}
          className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5" placeholder="More detail" />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Category *">
          <select required name="category" defaultValue="general"
            className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5">
            {categories.map(c => <option key={c} value={c}>{c.replace(/_/g, ' ')}</option>)}
          </select>
        </Field>

        <Field label="Triage Status">
          <select name="triage_status" defaultValue="soon"
            className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5">
            <option value="urgent">Urgent</option>
            <option value="soon">Soon</option>
            <option value="later">Later</option>
            <option value="ignore_for_now">Ignore for now</option>
          </select>
        </Field>

        <Field label="Zone">
          <select name="zone_id" value={zoneId} onChange={e => setZoneId(e.target.value)}
            className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5">
            <option value="">— Select zone —</option>
            {zones.map(z => <option key={z.id} value={z.id}>{z.name}</option>)}
          </select>
        </Field>

        <Field label="Asset">
          <select name="asset_id"
            className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5">
            <option value="">— Select asset —</option>
            {filteredAssets.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        </Field>

        <Field label="Start Date">
          <input type="date" name="start_date"
            className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5" />
        </Field>

        <Field label="Recurrence">
          <select name="recurrence_rule"
            className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5">
            <option value="">One-time</option>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="biweekly">Biweekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </Field>

        <Field label="Assigned To">
          <input name="assigned_to"
            className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5" placeholder="Who is doing this?" />
        </Field>

        <Field label="External Deadline">
          <input type="date" name="external_deadline"
            className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5" />
        </Field>
      </div>

      <Field label="Why It Matters Now">
        <textarea name="why_it_matters" rows={2}
          className="w-full rounded-xl border border-[var(--rbf-outline)] p-2.5" placeholder="Plain-English context for the weekly plan" />
      </Field>

      <div className="flex gap-3 pt-2">
        <button type="submit" className="rounded-xl bg-[var(--rbf-primary)] px-6 py-2.5 text-sm font-bold text-white hover:bg-[var(--rbf-primary-container)] transition">
          Create Task
        </button>
        <Link href="/tasks" className="rounded-xl bg-[var(--rbf-surface-high)] px-6 py-2.5 text-sm font-bold hover:bg-[var(--rbf-surface-highest)] transition">
          Cancel
        </Link>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)] mb-1">{label}</label>
      {children}
    </div>
  );
}
