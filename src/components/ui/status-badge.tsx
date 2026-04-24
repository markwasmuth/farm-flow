import type { TaskInstanceStatus, VendorJobStatus } from '@/lib/types';

const taskStatusConfig: Record<TaskInstanceStatus, { label: string; className: string }> = {
  planned:           { label: 'Planned',         className: 'bg-gray-100 text-gray-700' },
  due:               { label: 'Due',             className: 'bg-blue-100 text-blue-700' },
  in_progress:       { label: 'In Progress',     className: 'bg-blue-100 text-blue-700' },
  blocked:           { label: 'Blocked',         className: 'bg-red-100 text-red-700' },
  waiting:           { label: 'Waiting',         className: 'bg-orange-100 text-orange-700' },
  waiting_on_vendor: { label: 'Waiting on Vendor', className: 'bg-purple-100 text-purple-700' },
  completed:         { label: 'Completed',       className: 'bg-green-100 text-green-700' },
  skipped:           { label: 'Skipped',         className: 'bg-gray-100 text-gray-500' },
  overdue:           { label: 'Overdue',         className: 'bg-red-100 text-red-700' },
  follow_up_needed:  { label: 'Follow-Up',       className: 'bg-yellow-100 text-yellow-700' },
  verify_result:     { label: 'Verify Result',   className: 'bg-yellow-100 text-yellow-700' },
};

const vendorStatusConfig: Record<VendorJobStatus, { label: string; className: string }> = {
  requested:         { label: 'Requested',       className: 'bg-gray-100 text-gray-700' },
  contacted:         { label: 'Contacted',       className: 'bg-blue-100 text-blue-700' },
  scheduled:         { label: 'Scheduled',       className: 'bg-blue-100 text-blue-700' },
  waiting_on_vendor: { label: 'Waiting on Vendor', className: 'bg-purple-100 text-purple-700' },
  completed:         { label: 'Completed',       className: 'bg-green-100 text-green-700' },
  follow_up_needed:  { label: 'Follow-Up',       className: 'bg-yellow-100 text-yellow-700' },
  cancelled:         { label: 'Cancelled',       className: 'bg-gray-100 text-gray-500' },
};

export function TaskStatusBadge({ status }: { status: TaskInstanceStatus }) {
  const config = taskStatusConfig[status];
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${config.className}`}>
      {config.label}
    </span>
  );
}

export function VendorStatusBadge({ status }: { status: VendorJobStatus }) {
  const config = vendorStatusConfig[status];
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${config.className}`}>
      {config.label}
    </span>
  );
}
