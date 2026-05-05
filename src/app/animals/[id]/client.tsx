'use client';

import { useState } from 'react';
import { Plus, Loader2, CheckCircle } from 'lucide-react';

const CARE_PRESETS = [
  { title: 'Feed', recurrence: 'twice_daily', category: 'feeding' },
  { title: 'Check water', recurrence: 'daily', category: 'watering' },
  { title: 'Visual health check', recurrence: 'daily', category: 'inspection' },
  { title: 'Clean stall / area', recurrence: 'daily', category: 'general' },
  { title: 'Collect eggs', recurrence: 'daily', category: 'harvesting' },
  { title: 'Brush / groom', recurrence: 'weekly', category: 'general' },
  { title: 'Hoof check', recurrence: 'weekly', category: 'inspection' },
  { title: 'Worming treatment', recurrence: 'monthly', category: 'general' },
  { title: 'Vet visit / vaccines', recurrence: 'seasonal', category: 'inspection' },
  { title: 'Weight check', recurrence: 'monthly', category: 'inspection' },
];

const RECUR_OPTIONS = [
  { value: 'twice_daily', label: 'Twice a day' },
  { value: 'daily', label: 'Every day' },
  { value: 'weekly', label: 'Every week' },
  { value: 'monthly', label: 'Every month' },
  { value: 'seasonal', label: 'Seasonal' },
  { value: 'as_needed', label: 'As needed' },
];

export function AnimalCareClient({ animalId, animalName }: { animalId: string; animalName: string }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [recurrence, setRecurrence] = useState('daily');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [error, setError] = useState('');

  async function addTask(taskTitle: string, taskRecurrence: string, taskNotes = '') {
    setSaving(true);
    setError('');
    try {
      const res = await fetch('/rockbottom/api/animal-care', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ animalId, title: taskTitle, recurrence: taskRecurrence, notes: taskNotes }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSaved(s => [...s, taskTitle]);
      setTitle('');
      setNotes('');
      // Reload after short delay to show new tasks
      setTimeout(() => window.location.reload(), 800);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      {/* Saved confirmations */}
      {saved.length > 0 && (
        <div className="mb-4 space-y-1">
          {saved.map((t, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-emerald-700 font-medium">
              <CheckCircle className="h-4 w-4" /> "{t}" added
            </div>
          ))}
        </div>
      )}

      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="w-full flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[var(--rbf-outline)] py-4 text-sm font-bold text-[var(--rbf-on-surface-variant)] hover:border-[var(--rbf-primary)] hover:text-[var(--rbf-primary)] transition"
        >
          <Plus className="h-5 w-5" />
          Add Care Task for {animalName}
        </button>
      ) : (
        <div className="rounded-3xl bg-white border border-[var(--rbf-outline-variant)] shadow-sm p-6">
          <h3 className="font-extrabold text-base mb-4">Add Care Task</h3>

          {/* Quick presets */}
          <p className="text-xs font-bold text-[var(--rbf-on-surface-variant)] uppercase tracking-widest mb-2">Quick Add</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {CARE_PRESETS.map(p => (
              <button
                key={p.title}
                disabled={saving}
                onClick={() => addTask(p.title, p.recurrence)}
                className="text-xs font-bold px-3 py-1.5 rounded-xl border border-[var(--rbf-outline-variant)] bg-[var(--rbf-surface-low)] hover:border-[var(--rbf-primary)] hover:text-[var(--rbf-primary)] transition disabled:opacity-50"
              >
                {p.title}
              </button>
            ))}
          </div>

          {/* Custom form */}
          <p className="text-xs font-bold text-[var(--rbf-on-surface-variant)] uppercase tracking-widest mb-2">Custom</p>
          <div className="space-y-3">
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Task name, e.g. Check back hooves"
              className="w-full rounded-xl border border-[var(--rbf-outline)] px-4 py-3 text-sm focus:border-[var(--rbf-primary)] focus:outline-none"
            />
            <select
              value={recurrence}
              onChange={e => setRecurrence(e.target.value)}
              className="w-full rounded-xl border border-[var(--rbf-outline)] px-4 py-3 text-sm focus:border-[var(--rbf-primary)] focus:outline-none bg-white"
            >
              {RECUR_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Notes (optional)"
              rows={2}
              className="w-full rounded-xl border border-[var(--rbf-outline)] px-4 py-3 text-sm focus:border-[var(--rbf-primary)] focus:outline-none resize-none"
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <div className="flex gap-2">
              <button
                onClick={() => title.trim() && addTask(title.trim(), recurrence, notes.trim())}
                disabled={saving || !title.trim()}
                className="flex items-center gap-2 rounded-xl bg-[var(--rbf-primary)] px-5 py-3 text-sm font-bold text-white hover:bg-[var(--rbf-primary-container)] transition disabled:opacity-50"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                {saving ? 'Saving…' : 'Add Task'}
              </button>
              <button
                onClick={() => setOpen(false)}
                className="rounded-xl px-5 py-3 text-sm font-bold text-[var(--rbf-on-surface-variant)] border border-[var(--rbf-outline-variant)] hover:bg-[var(--rbf-surface-low)] transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
