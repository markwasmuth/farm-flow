import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, MapPin } from 'lucide-react';
import { AnimalCareClient } from './client';
import { TaskChecklist } from '@/components/ui/task-checklist';

export const dynamic = 'force-dynamic';

async function getAnimal(id: string) {
  const { data } = await supabase
    .from('assets')
    .select('*, zone:zones(name)')
    .eq('id', id)
    .eq('asset_type', 'animal')
    .single();
  return data;
}

async function getCareTasks(assetId: string) {
  const { data } = await supabase
    .from('tasks')
    .select('id, title, recurrence_rule, notes, category')
    .eq('asset_id', assetId)
    .eq('status', 'active')
    .order('recurrence_rule');
  return data ?? [];
}

async function getCompletedTodayIds(assetId: string) {
  const today = new Date().toISOString().split('T')[0];
  const { data } = await supabase
    .from('task_instances')
    .select('task_id')
    .eq('asset_id', assetId)
    .eq('scheduled_for_date', today)
    .eq('status', 'completed');
  return (data ?? []).map((r: { task_id: string }) => r.task_id);
}

function animalEmoji(name: string) {
  const n = name.toLowerCase();
  if (n.includes('horse') || n.includes('mare') || n.includes('stallion')) return '🐴';
  if (n.includes('goat')) return '🐐';
  if (n.includes('chicken') || n.includes('hen') || n.includes('rooster')) return '🐔';
  if (n.includes('cow') || n.includes('cattle') || n.includes('calf')) return '🐄';
  if (n.includes('pig') || n.includes('hog')) return '🐷';
  if (n.includes('sheep') || n.includes('lamb') || n.includes('ewe')) return '🐑';
  if (n.includes('duck')) return '🦆';
  if (n.includes('turkey')) return '🦃';
  if (n.includes('dog')) return '🐕';
  if (n.includes('cat')) return '🐱';
  return '🐾';
}

export default async function AnimalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [animal, tasks, completedTodayIds] = await Promise.all([
    getAnimal(id), getCareTasks(id), getCompletedTodayIds(id),
  ]);
  if (!animal) notFound();

  return (
    <div>
      {/* Back */}
      <Link href="/animals" className="inline-flex items-center gap-1.5 text-sm text-[var(--rbf-on-surface-variant)] hover:text-[var(--rbf-primary)] mb-6 transition">
        <ArrowLeft className="h-4 w-4" /> All Animals
      </Link>

      {/* Header */}
      <div className="flex items-start gap-5 mb-8">
        <div className="text-6xl">{animalEmoji(animal.name)}</div>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">{animal.name}</h1>
          {animal.zone?.name && (
            <div className="flex items-center gap-1.5 mt-1 text-sm text-[var(--rbf-on-surface-variant)]">
              <MapPin className="h-4 w-4" />
              {animal.zone.name}
            </div>
          )}
          {animal.description && (
            <p className="mt-3 text-sm text-[var(--rbf-on-surface-variant)] leading-relaxed max-w-lg">
              {animal.description}
            </p>
          )}
        </div>
      </div>

      {/* Care Task Checklist */}
      <div className="mb-6">
        {tasks.length > 0 ? (
          <TaskChecklist
            tasks={tasks}
            completedTodayIds={completedTodayIds}
            entityName={animal.name}
          />
        ) : (
          <div className="rounded-3xl bg-white border border-[var(--rbf-outline-variant)] p-8 text-center shadow-sm">
            <p className="text-sm font-bold mb-1">No care tasks yet</p>
            <p className="text-xs text-[var(--rbf-on-surface-variant)]">
              Add daily routines below — feeding, water checks, health checks, and more.
            </p>
          </div>
        )}
      </div>

      {/* Add Care Task Form */}
      <AnimalCareClient animalId={id} animalName={animal.name} />
    </div>
  );
}
