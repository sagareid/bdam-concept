import { forwardRef } from 'react';
import type { Result } from '@/demo/engine';
import { cn } from '@/lib/utils';
import { GarmentArt } from './GarmentArt';
import { StatusBadge } from './StatusBadge';

export const statusLabel = { cleared: 'Cleared', blocked: 'Blocked', review: 'Needs review' } as const;

interface Props { result: Result; index: number; selected: boolean; best: boolean; onSelect: () => void }

export const AssetTile = forwardRef<HTMLButtonElement, Props>(function AssetTile({ result, index, selected, best, onSelect }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      data-title={result.title}
      aria-label={`${result.title}. ${statusLabel[result.status]}${result.reason ? `: ${result.reason}` : ''}${best ? '. Best pick' : ''}`}
      className={cn('card flex h-full w-full flex-col overflow-hidden text-left', selected && 'border-ink shadow-[inset_0_0_0_1px_var(--color-ink)]')}
    >
      <GarmentArt asset={result} index={index} />
      <span className="flex flex-1 flex-col gap-1.5 p-2.5">
        <StatusBadge status={result.status} />
        {best && <span className="text-xs font-medium text-ink underline decoration-accent decoration-2 underline-offset-4">Best pick</span>}
        <span className="text-xs text-ink-2">{result.reason ?? 'All checks pass'}</span>
      </span>
    </button>
  );
});
