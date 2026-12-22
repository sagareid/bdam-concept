import { benefits, capabilities, contact, DISCLAIMER, guardrails, headlines, hero, plan90, problems, stats, sources } from '@/content';

/** A clean, print-friendly one-page view of the key points. */
export function Summary() {
  return (
    <main id="main" className="summary mx-auto max-w-[760px] px-6 py-12 text-ink">
      <p className="print:hidden"><a href="./" className="underline underline-offset-4">Back to the full page</a></p>
      <h1 className="mt-6 text-4xl">Cleared: a rights-aware brand DAM concept</h1>
      <p className="mt-2 text-ink-2">Sagar Eidnani. {hero.context}.</p>
      <p className="mt-6 font-display text-2xl">{headlines.hero}</p>
      <p className="mt-2 text-ink-2">{hero.subhead}</p>

      <h2 className="mt-10 text-2xl">The problem</h2>
      <p className="mt-2 text-ink-2">{headlines.day}</p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-2">
        {problems.map((p) => <li key={p.title}><strong className="text-ink">{p.title}</strong> {p.description}</li>)}
      </ul>

      <h2 className="mt-10 text-2xl">The evidence</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-2">
        {stats.map((s) => <li key={s.sourceId}>{s.value}{s.suffix} {s.label} ({s.attribution}, source {s.sourceId}).</li>)}
      </ul>

      <h2 className="mt-10 text-2xl">The solution</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-2">
        {capabilities.map((c) => <li key={c.title}><strong className="text-ink">{c.release}, {c.title}.</strong> {c.body}</li>)}
      </ul>
      <p className="mt-3 text-ink-2">Guardrails: {guardrails.join(' ')}</p>

      <h2 className="mt-10 text-2xl">How a pilot proves it</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-2">
        {benefits.map((b) => <li key={b.metric}><strong className="text-ink">{b.metric}:</strong> {b.proof}</li>)}
      </ul>

      <h2 className="mt-10 text-2xl">First 90 days</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-2">
        {plan90.map((p) => <li key={p.day}><strong className="text-ink">Day {p.day}, {p.title.toLowerCase()}:</strong> {p.points.join(' ')}</li>)}
      </ul>

      <h2 className="mt-10 text-2xl">Contact</h2>
      <p className="mt-2 text-ink-2">LinkedIn: <a href={contact.linkedin} className="underline [overflow-wrap:anywhere]">{contact.linkedin}</a></p>

      <h2 className="mt-10 text-xl">Sources</h2>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-ink-2">
        {sources.map((s) => <li key={s.id}>{s.label}: {s.url}</li>)}
      </ol>
      <p className="mt-8 text-sm text-muted">{DISCLAIMER}</p>
      <p className="mt-6 print:hidden"><button type="button" className="btn" onClick={() => window.print()}>Print or save as PDF</button></p>
    </main>
  );
}
