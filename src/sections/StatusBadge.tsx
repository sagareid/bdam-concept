import type { Status } from '@/demo/engine';

const label = { cleared: 'Cleared', blocked: 'Blocked', review: 'Needs review' } as const;

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`badge badge-${status} self-start`}>{label[status]}</span>;
}
