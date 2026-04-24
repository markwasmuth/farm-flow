import { Truck } from 'lucide-react';
import { getVendors, getVendorJobs } from '@/lib/data';
import VendorsClient from './client';

export const dynamic = 'force-dynamic';

export default async function VendorsPage() {
  const [vendors, vendorJobs] = await Promise.all([getVendors(), getVendorJobs()]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.35em] text-[var(--rbf-on-surface-variant)]">Service &amp; Accountability</p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight flex items-center gap-3">
            <Truck className="h-8 w-8 text-[var(--rbf-primary)]" />
            Vendors &amp; Jobs
          </h2>
        </div>
      </div>

      <VendorsClient vendors={vendors} vendorJobs={vendorJobs} />
    </div>
  );
}
