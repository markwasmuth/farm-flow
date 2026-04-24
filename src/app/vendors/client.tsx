'use client';

import { useState } from 'react';
import { Phone, Mail } from 'lucide-react';
import { VendorStatusBadge } from '@/components/ui/status-badge';
import type { Vendor, VendorJob } from '@/lib/types';

type Tab = 'jobs' | 'vendors';

export default function VendorsClient({
  vendors, vendorJobs,
}: {
  vendors: Vendor[];
  vendorJobs: VendorJob[];
}) {
  const [tab, setTab] = useState<Tab>('jobs');
  const activeJobs = vendorJobs.filter(j => !['completed', 'cancelled'].includes(j.status));

  return (
    <>
      <div className="flex rounded-xl bg-white shadow-sm overflow-hidden w-fit">
        <button onClick={() => setTab('jobs')} className={`px-4 py-2 text-sm font-bold ${tab === 'jobs' ? 'bg-[var(--rbf-primary)] text-white' : 'text-[var(--rbf-on-surface-variant)]'}`}>
          Active Jobs ({activeJobs.length})
        </button>
        <button onClick={() => setTab('vendors')} className={`px-4 py-2 text-sm font-bold ${tab === 'vendors' ? 'bg-[var(--rbf-primary)] text-white' : 'text-[var(--rbf-on-surface-variant)]'}`}>
          Vendors ({vendors.length})
        </button>
      </div>

      {tab === 'jobs' ? (
        <div className="space-y-3 mt-6">
          {activeJobs.map(vj => (
            <div key={vj.id} className="rounded-2xl bg-white p-5 shadow-sm space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <VendorStatusBadge status={vj.status} />
                    {vj.follow_up_date && <span className="text-[10px] font-bold uppercase text-yellow-600">Follow-up: {vj.follow_up_date}</span>}
                  </div>
                  <h3 className="text-lg font-extrabold">{vj.title}</h3>
                  <p className="text-sm text-[var(--rbf-on-surface-variant)]">
                    {vj.vendor?.name} • {vj.job_type}
                    {(vj.zone || vj.asset) && ` • ${[vj.zone?.name, vj.asset?.name].filter(Boolean).join(' / ')}`}
                  </p>
                </div>
              </div>

              {vj.description && <p className="text-sm">{vj.description}</p>}

              <div className="grid gap-2 sm:grid-cols-2 pt-2 border-t border-[var(--rbf-outline)]">
                {vj.promised_scope && (
                  <div className="rounded-lg bg-[var(--rbf-surface-low)] p-3">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">Promised</p>
                    <p className="text-xs mt-1">{vj.promised_scope}</p>
                  </div>
                )}
                {vj.actual_scope && (
                  <div className="rounded-lg bg-green-50 p-3">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-green-700">Actual</p>
                    <p className="text-xs mt-1">{vj.actual_scope}</p>
                  </div>
                )}
                {vj.failure_notes && (
                  <div className="rounded-lg bg-red-50 p-3 sm:col-span-2">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-red-700">Failure Notes</p>
                    <p className="text-xs mt-1 text-red-700">{vj.failure_notes}</p>
                  </div>
                )}
              </div>

              {vj.latest_update && (
                <div className="rounded-lg bg-[var(--rbf-surface-low)] p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--rbf-on-surface-variant)]">Latest Update</p>
                  <p className="text-xs mt-1 italic">{vj.latest_update}</p>
                </div>
              )}

              <div className="flex flex-wrap gap-3 text-[10px] text-[var(--rbf-on-surface-variant)]">
                {vj.requested_at && <span>Requested: {new Date(vj.requested_at).toLocaleDateString()}</span>}
                {vj.contacted_at && <span>Contacted: {new Date(vj.contacted_at).toLocaleDateString()}</span>}
                {vj.scheduled_for && <span>Scheduled: {new Date(vj.scheduled_for).toLocaleDateString()}</span>}
              </div>
            </div>
          ))}
          {activeJobs.length === 0 && (
            <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
              <p className="text-[var(--rbf-on-surface-variant)]">No active vendor jobs.</p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 mt-6">
          {vendors.map(v => (
            <div key={v.id} className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-extrabold">{v.name}</h3>
                <span className="rounded-full bg-[var(--rbf-surface-low)] px-2 py-0.5 text-[10px] font-bold uppercase">{v.vendor_type}</span>
              </div>
              {v.contact_name && <p className="text-sm font-semibold">{v.contact_name}</p>}
              <div className="space-y-1 mt-2">
                {v.phone && <p className="text-sm flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> {v.phone}</p>}
                {v.email && <p className="text-sm flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> {v.email}</p>}
              </div>
              {v.notes && <p className="text-xs text-[var(--rbf-on-surface-variant)] mt-2 italic">{v.notes}</p>}
              {v.preferred_schedule_notes && <p className="text-xs text-[var(--rbf-on-surface-variant)] mt-1">Schedule: {v.preferred_schedule_notes}</p>}
            </div>
          ))}
          {vendors.length === 0 && (
            <div className="col-span-full rounded-2xl bg-white p-8 text-center shadow-sm">
              <p className="text-[var(--rbf-on-surface-variant)]">No vendors yet.</p>
            </div>
          )}
        </div>
      )}
    </>
  );
}
