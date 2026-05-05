import { supabase, PROPERTY_SLUG } from '@/lib/supabase';
import Link from 'next/link';
import { PawPrint, MapPin, MessageCirclePlus, ChevronRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getAnimals() {
  const { data: prop } = await supabase
    .from('properties').select('id').eq('slug', PROPERTY_SLUG).single();
  if (!prop) return [];
  const { data } = await supabase
    .from('assets')
    .select('*, zone:zones(name)')
    .eq('property_id', prop.id)
    .eq('asset_type', 'animal')
    .order('name');
  return data ?? [];
}

function animalEmoji(name: string) {
  const n = name.toLowerCase();
  if (n.includes('horse') || n.includes('mare') || n.includes('stallion')) return '🐴';
  if (n.includes('goat')) return '🐐';
  if (n.includes('chicken') || n.includes('hen') || n.includes('rooster') || n.includes('chick')) return '🐔';
  if (n.includes('cow') || n.includes('cattle') || n.includes('calf') || n.includes('bull')) return '🐄';
  if (n.includes('pig') || n.includes('hog') || n.includes('sow')) return '🐷';
  if (n.includes('sheep') || n.includes('lamb') || n.includes('ewe') || n.includes('ram')) return '🐑';
  if (n.includes('duck')) return '🦆';
  if (n.includes('turkey')) return '🦃';
  if (n.includes('dog')) return '🐕';
  if (n.includes('cat')) return '🐱';
  if (n.includes('rabbit')) return '🐇';
  return '🐾';
}

export default async function AnimalsPage() {
  const animals = await getAnimals();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Animals</h1>
          <p className="text-sm text-[var(--rbf-on-surface-variant)] mt-1">
            {animals.length} animal{animals.length !== 1 ? 's' : ''} · tap to manage care
          </p>
        </div>
      </div>

      {animals.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[var(--rbf-outline-variant)] p-12 text-center shadow-sm">
          <PawPrint className="h-12 w-12 mx-auto mb-4 text-[var(--rbf-outline)]" />
          <h3 className="text-xl font-extrabold tracking-tight mb-2">No animals yet</h3>
          <p className="text-sm text-[var(--rbf-on-surface-variant)] mb-4 max-w-sm mx-auto">
            Tap the green <strong>Describe &amp; Add</strong> button (bottom right), pick your location, and describe your animals. Claude adds them automatically.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {animals.map((animal: any) => (
            <Link
              key={animal.id}
              href={`/animals/${animal.id}`}
              className="rounded-3xl bg-white border border-[var(--rbf-outline-variant)] p-6 shadow-sm hover:border-[var(--rbf-primary)] hover:shadow-md transition block group"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{animalEmoji(animal.name)}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-extrabold text-lg tracking-tight leading-tight group-hover:text-[var(--rbf-primary)] transition">
                    {animal.name}
                  </h3>
                  {animal.zone?.name && (
                    <div className="flex items-center gap-1 mt-1 text-xs text-[var(--rbf-on-surface-variant)]">
                      <MapPin className="h-3 w-3" />
                      {animal.zone.name}
                    </div>
                  )}
                  {animal.description && (
                    <p className="mt-2 text-sm text-[var(--rbf-on-surface-variant)] line-clamp-2 leading-relaxed">
                      {animal.description}
                    </p>
                  )}
                </div>
                <ChevronRight className="h-5 w-5 text-[var(--rbf-outline)] group-hover:text-[var(--rbf-primary)] transition flex-shrink-0" />
              </div>
              <div className="mt-4">
                <span className="inline-flex text-[10px] font-black uppercase tracking-[0.2em] px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">
                  {animal.status ?? 'active'}
                </span>
                <span className="ml-2 text-xs text-[var(--rbf-on-surface-variant)]">Tap to add care tasks →</span>
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-8 rounded-2xl bg-[var(--rbf-surface-low)] border border-[var(--rbf-outline-variant)] px-5 py-4 flex items-start gap-3">
        <MessageCirclePlus className="h-5 w-5 text-[var(--rbf-primary)] flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-bold">Add animals by describing them</p>
          <p className="text-xs text-[var(--rbf-on-surface-variant)] mt-0.5">
            Tap the green <strong>Describe &amp; Add</strong> button, pick your location, and just talk. Claude adds everything automatically — animals, zones, and daily care routines.
          </p>
        </div>
      </div>
    </div>
  );
}
