import { useEffect, useRef, useState } from 'react';
import { expiryAssets, expiryPolicy, expiryTalent } from '@/demo/engine';
import { cn } from '@/lib/utils';
import { GarmentArt } from './GarmentArt';
import { StatusBadge } from './StatusBadge';

const STEPS = ['Unpublish from the CDN', 'Cache purge', 'Owners notified'] as const;
type StepState = 'waiting' | 'running' | 'done';
type Decision = null | 'approve' | 'keep' | 'escalate';
const decisionText: Record<Exclude<Decision, null>, string> = {
  approve: 'Approved by Legal: it comes down with the other two at midnight.',
  keep: 'Kept live: Legal confirmed “digital use” covers paid social. Logged in the audit trail.',
  escalate: 'Escalated to the Legal lead with the contract clause attached.',
};
const START = 24 * 3600 - 1;
const fmt = (s: number) => [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, '0')).join(':');

/** "Contract expires tomorrow": the rights-expiry loop under a Legal-approved policy. State resets when the view remounts. */
export function ExpiryView() {
  const [left, setLeft] = useState(START);
  const [steps, setSteps] = useState<StepState[]>(STEPS.map(() => 'waiting'));
  const [restored, setRestored] = useState(false);
  const [decision, setDecision] = useState<Decision>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = window.setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => { window.clearInterval(t); timers.current.forEach(clearTimeout); };
  }, []);

  const ran = steps.every((s) => s === 'done');
  const busy = steps.some((s) => s !== 'waiting');
  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const run = () => {
    clearTimers();
    setRestored(false);
    setLeft(0);
    setSteps(STEPS.map((_, j) => (j === 0 ? 'running' : 'waiting')));
    STEPS.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setSteps((p) => p.map((s, j) => (j === i ? 'running' : s))), i * 500));
      timers.current.push(window.setTimeout(() => setSteps((p) => p.map((s, j) => (j === i ? 'done' : s))), i * 500 + 400));
    });
  };
  const restore = () => { clearTimers(); setRestored(true); setSteps(STEPS.map(() => 'waiting')); setLeft(START); };

  const [ambiguous] = expiryAssets.filter((a) => a.status === 'review');

  return (
    <section aria-label="Contract expires tomorrow" className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div>
        <h3 className="h-title">{expiryTalent}’s contract ends at midnight</h3>
        <p className="mt-1 text-sm text-graphite">Three assets are affected.</p>
        <ul className="mt-4 grid grid-cols-3 gap-3">
          {expiryAssets.map((a, i) => (
            <li key={a.id} aria-label={`Asset ${a.title}`} className="overflow-hidden rounded-[var(--radius-card)] border border-mist">
              <GarmentArt asset={a} index={i} />
              <div className="space-y-1 p-3">
                <StatusBadge status={a.status} />
                <p className="text-sm font-semibold">{a.title}</p>
                <p className="text-xs text-graphite">{ran && a.status === 'blocked' ? 'Unpublished, cache purged' : a.reason}</p>
              </div>
            </li>
          ))}
        </ul>

        <div role="group" aria-label="Approval needed" className="mt-6 rounded-[var(--radius-card)] border border-review p-5">
          <StatusBadge status="review" />
          <p className="mt-2"><b>{ambiguous.title}.</b> The contract says “digital use” without naming paid social, so the policy can’t decide alone.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary min-h-10" onClick={() => setDecision('approve')}>Approve</button>
            <button type="button" className="btn min-h-10" onClick={() => setDecision('keep')}>Keep live</button>
            <button type="button" className="btn min-h-10" onClick={() => setDecision('escalate')}>Escalate</button>
          </div>
          <p role="status" className="mt-3 text-sm text-graphite">{decision ? decisionText[decision] : 'Waiting for a decision from Legal.'}</p>
        </div>
      </div>

      <div className="rounded-[var(--radius-card)] bg-stone p-6">
        <p className="label">Policy</p>
        <p className="font-semibold">{expiryPolicy}</p>
        <p className="label mt-5">Time left</p>
        <p data-testid="countdown" className="num font-display text-5xl font-bold text-ink">{fmt(left)}</p>
        <ol aria-label="What happens at expiry" className="mt-6 space-y-2">
          {STEPS.map((s, i) => (
            <li key={s} aria-label={`${s}: ${steps[i]}`} data-state={steps[i]} className="flex items-center justify-between gap-3 border-b border-mist pb-2 text-sm">
              <span>{s}</span>
              <span className={cn('font-semibold', steps[i] === 'done' ? 'text-cleared' : 'text-graphite')}>
                {steps[i] === 'done' ? 'Done' : steps[i] === 'running' ? 'Running' : 'Waiting'}
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary min-h-10" onClick={run} disabled={busy}>Run the expiry now</button>
          <button type="button" className="btn min-h-10" onClick={restore} disabled={!ran}>Restore</button>
        </div>
        <p aria-live="polite" className="mt-3 text-sm text-graphite">
          {restored ? 'Restored: assets republished and owners told why.' : ran ? 'Done. Owners can restore in one click.' : 'Runs automatically at midnight.'}
        </p>
      </div>
    </section>
  );
}
