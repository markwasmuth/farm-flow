'use client';

import { useRef, useState } from 'react';
import { Camera, Loader2, CheckCircle2, AlertTriangle, AlertOctagon, Stethoscope } from 'lucide-react';
import { api } from '@/lib/paths';

type Severity = 'healthy' | 'minor' | 'moderate' | 'severe';
type Confidence = 'high' | 'medium' | 'low';

type Diagnosis = {
  severity: Severity;
  diagnosis: string;
  likely_causes: string[];
  immediate_actions: string[];
  monitoring: string;
  when_to_worry: string;
  confidence: Confidence;
};

const SEVERITY_STYLES: Record<Severity, { bg: string; text: string; icon: React.ElementType; label: string }> = {
  healthy: { bg: 'bg-green-50', text: 'text-green-700', icon: CheckCircle2, label: 'Healthy' },
  minor: { bg: 'bg-yellow-50', text: 'text-yellow-700', icon: AlertTriangle, label: 'Minor issue' },
  moderate: { bg: 'bg-orange-50', text: 'text-orange-700', icon: AlertTriangle, label: 'Moderate issue' },
  severe: { bg: 'bg-red-50', text: 'text-red-700', icon: AlertOctagon, label: 'Severe' },
};

export default function DiagnoseClient({
  plantName, careNotes, zoneName,
}: {
  plantName: string;
  careNotes: string;
  zoneName: string;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Diagnosis | null>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 10 * 1024 * 1024) {
      setError('Photo must be under 10MB.');
      return;
    }
    setError(null);
    setResult(null);
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  async function handleSubmit() {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const form = new FormData();
      form.append('photo', file);
      form.append('plant_name', plantName);
      form.append('care_notes', careNotes);
      form.append('zone_name', zoneName);
      if (note.trim()) form.append('note', note.trim());

      const res = await fetch(api('/api/diagnose'), { method: 'POST', body: form });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error ?? `HTTP ${res.status}`);
      setResult(body.diagnosis as Diagnosis);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to diagnose');
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setFile(null);
    setPreview(null);
    setNote('');
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm space-y-4">
      <div className="flex items-center gap-2">
        <Stethoscope className="h-5 w-5 text-[var(--rbf-primary)]" />
        <h3 className="text-lg font-extrabold">Diagnose a Photo</h3>
      </div>
      <p className="text-sm text-[var(--rbf-on-surface-variant)]">
        Take or upload a photo of this plant and ask the AI what&apos;s going on.
      </p>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
      />

      {!preview ? (
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[var(--rbf-outline)] bg-[var(--rbf-surface-low)] p-8 text-sm font-bold hover:border-[var(--rbf-primary)] transition"
        >
          <Camera className="h-5 w-5" />
          Upload or take a photo
        </button>
      ) : (
        <div className="space-y-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="Plant photo" className="w-full rounded-xl max-h-80 object-contain bg-[var(--rbf-surface-low)]" />

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)] mb-1">
              What do you notice? (optional)
            </label>
            <textarea
              value={note}
              onChange={e => setNote(e.target.value)}
              rows={2}
              placeholder="e.g. leaves turning yellow on the bottom; spots appearing after last week's rain"
              className="w-full rounded-xl border border-[var(--rbf-outline)] bg-white px-3 py-2 text-sm"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl bg-[var(--rbf-primary)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--rbf-primary-container)] transition disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Stethoscope className="h-4 w-4" />}
              {loading ? 'Diagnosing…' : 'Diagnose'}
            </button>
            <button
              onClick={reset}
              disabled={loading}
              className="rounded-xl bg-[var(--rbf-surface-low)] px-5 py-2.5 text-sm font-bold hover:bg-[var(--rbf-surface-high)] transition"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
      )}

      {result && (
        <DiagnosisCard result={result} />
      )}
    </div>
  );
}

function DiagnosisCard({ result }: { result: Diagnosis }) {
  const style = SEVERITY_STYLES[result.severity];
  const Icon = style.icon;

  return (
    <div className="space-y-3 pt-4 border-t border-[var(--rbf-outline)]">
      <div className={`rounded-xl ${style.bg} p-4`}>
        <div className="flex items-center gap-2">
          <Icon className={`h-5 w-5 ${style.text}`} />
          <p className={`text-sm font-black uppercase tracking-wide ${style.text}`}>{style.label}</p>
          <span className="ml-auto text-[10px] font-bold uppercase text-[var(--rbf-on-surface-variant)]">
            Confidence: {result.confidence}
          </span>
        </div>
        <p className={`mt-2 text-sm font-semibold ${style.text}`}>{result.diagnosis}</p>
      </div>

      {result.likely_causes.length > 0 && (
        <DiagnosisSection title="Likely Causes">
          <ul className="list-disc list-inside space-y-1 text-sm">
            {result.likely_causes.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </DiagnosisSection>
      )}

      {result.immediate_actions.length > 0 && (
        <DiagnosisSection title="Do This Now">
          <ul className="list-decimal list-inside space-y-1 text-sm font-semibold">
            {result.immediate_actions.map((a, i) => <li key={i}>{a}</li>)}
          </ul>
        </DiagnosisSection>
      )}

      {result.monitoring && (
        <DiagnosisSection title="Watch For">
          <p className="text-sm">{result.monitoring}</p>
        </DiagnosisSection>
      )}

      {result.when_to_worry && (
        <DiagnosisSection title="When to Escalate">
          <p className="text-sm text-red-700">{result.when_to_worry}</p>
        </DiagnosisSection>
      )}
    </div>
  );
}

function DiagnosisSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-[var(--rbf-surface-low)] p-3">
      <p className="text-[10px] font-black uppercase tracking-wider text-[var(--rbf-on-surface-variant)] mb-1">{title}</p>
      {children}
    </div>
  );
}
