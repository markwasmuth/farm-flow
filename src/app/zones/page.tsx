import { MapPin, AlertTriangle, EyeOff } from 'lucide-react';
import { getZones, getAssets, getTaskInstances } from '@/lib/data';
import type { ConditionStatus } from '@/lib/types';

export const dynamic = 'force-dynamic';

const conditionColors: Record<ConditionStatus, string> = {
  good: 'bg-green-100 text-green-700',
  fair: 'bg-yellow-100 text-yellow-700',
  poor: 'bg-orange-100 text-orange-700',
  critical: 'bg-red-100 text-red-700',
  unknown: 'bg-gray-100 text-gray-500',
};

const assetTypeIcons: Record<string, string> = {
  plant: 'text-green-600',
  equipment: 'text-blue-600',
  facility: 'text-amber-600',
  infrastructure: 'text-purple-600',
  bed: 'text-green-500',
  other: 'text-gray-500',
};

export default async function ZonesPage() {
  const [zones, assets, taskInstances] = await Promise.all([
    getZones(), getAssets(), getTaskInstances(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.35em] text-[var(--rbf-on-surface-variant)]">Property Map</p>
        <h2 className="mt-1 text-3xl font-extrabold tracking-tight flex items-center gap-3">
          <MapPin className="h-8 w-8 text-[var(--rbf-primary)]" />
          Zones &amp; Assets
        </h2>
        <p className="mt-1 text-sm text-[var(--rbf-on-surface-variant)]">{zones.length} zones — what do you have and where is it?</p>
      </div>

      <div className="space-y-4">
        {zones.map(zone => {
          const zoneAssets = assets.filter(a => a.zone_id === zone.id);
          const taskCount = taskInstances.filter(ti => ti.zone_id === zone.id && !['completed', 'skipped'].includes(ti.status)).length;
          const hasProblemSpots = zoneAssets.some(a => a.is_problem_spot);
          const hasInfrastructure = zoneAssets.some(a => a.is_hidden_infrastructure);

          return (
            <div key={zone.id} className="rounded-2xl bg-white shadow-sm overflow-hidden">
              <div className="p-4 border-b border-[var(--rbf-outline)]">
                <div className="flex items-center justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-extrabold">{zone.name}</h3>
                      {zone.zone_type && (
                        <span className="rounded-full bg-[var(--rbf-surface-low)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">{zone.zone_type}</span>
                      )}
                    </div>
                    {zone.description && <p className="text-sm text-[var(--rbf-on-surface-variant)] mt-0.5 whitespace-pre-line">{zone.description}</p>}
                  </div>
                  <div className="flex items-center gap-3 text-sm shrink-0">
                    <span className="font-semibold">{zoneAssets.length} assets</span>
                    {taskCount > 0 && <span className="rounded-full bg-blue-100 text-blue-700 px-2 py-0.5 text-xs font-bold">{taskCount} tasks</span>}
                    {hasProblemSpots && <AlertTriangle className="h-4 w-4 text-orange-500" />}
                    {hasInfrastructure && <EyeOff className="h-4 w-4 text-purple-500" />}
                  </div>
                </div>
              </div>

              {zoneAssets.length > 0 ? (
                <div className="divide-y divide-[var(--rbf-outline)]">
                  {zoneAssets.map(asset => (
                    <div key={asset.id} className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-[var(--rbf-surface-low)] transition">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-xs font-bold uppercase tracking-wide ${assetTypeIcons[asset.asset_type] || 'text-gray-500'}`}>
                            {asset.asset_type}
                          </span>
                          <span className="font-semibold">{asset.name}</span>
                          {asset.is_problem_spot && (
                            <span className="rounded-full bg-orange-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-orange-700">Problem Spot</span>
                          )}
                          {asset.is_hidden_infrastructure && (
                            <span className="rounded-full bg-purple-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-purple-700">Hidden Infra</span>
                          )}
                        </div>
                        {asset.description && <p className="text-xs text-[var(--rbf-on-surface-variant)] mt-0.5 whitespace-pre-line">{asset.description}</p>}
                      </div>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase shrink-0 ${conditionColors[asset.condition_status]}`}>
                        {asset.condition_status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="px-4 py-3 text-sm text-[var(--rbf-on-surface-variant)]">No assets in this zone yet.</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
