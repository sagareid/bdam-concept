import { AI_NOTE, benefits, contact, DISCLAIMER, expiryLoop, guardrailMetrics, headlines, hero, layers, plan90, problems, q1Cards, roadmap, sources, stats } from '@/content';

/** A clean, print-friendly one-page view of the key points. */
export function Summary() {
  return (
    <main id="main" className="summary mx-auto max-w-[760px] px-6 py-12 text-ink">
      <p className="print:hidden"><a href="./" className="underline underline-offset-4">Back to the full page</a></p>
      <h1 className="mt-6 text-4xl font-bold">Cleared: a rights-aware brand DAM concept</h1>
      <p className="mt-2 text-ink">Sagar Eidnani. {hero.context}.</p>
      <p className="mt-6 font-display text-2xl font-semibold">{headlines.hero}</p>
      <p className="mt-2 text-ink">{hero.subhead}</p>

      <h2 className="mt-10 text-2xl">The problem</h2>
      <p className="mt-2 text-ink">{headlines.day}</p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink">
        {problems.map((p) => <li key={p.title}><strong className="text-ink">{p.title}</strong> {p.description}</li>)}
      </ul>

      <h2 className="mt-10 text-2xl">The evidence</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink">
        {stats.map((s) => <li key={s.sourceId}>{s.value}{s.suffix} {s.label} ({s.attribution}, source {s.sourceId}).</li>)}
      </ul>

      <h2 className="mt-10 text-2xl">The layer</h2>
      <p className="mt-2 text-ink">{headlines.layer}</p>
      <ol className="mt-3 list-decimal space-y-1 pl-5 text-ink">
        {layers.map((l) => <li key={l.id}><strong className="text-ink">{l.title}.</strong> {l.short} Owner: {l.owner}. Release: {l.release}.</li>)}
      </ol>

      <h2 className="mt-10 text-2xl">What Q1 looks like</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink">
        {q1Cards.map((c) => <li key={c.title}><strong className="text-ink">{c.title}.</strong> {c.body}</li>)}
      </ul>
      <p className="mt-3 text-ink">{expiryLoop.body}</p>
      <p className="mt-3 text-ink">{roadmap.map((r) => `${r.release} (${r.when}): ${r.items}`).join(' ')}</p>

      <h2 className="mt-10 text-2xl">How a pilot proves it</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink">
        {benefits.map((b) => <li key={b.metric}><strong className="text-ink">{b.metric}:</strong> {b.proof}</li>)}
      </ul>
      <p className="mt-3 text-ink">Guardrails: {guardrailMetrics.map((g) => `${g.metric} (${g.target.toLowerCase()})`).join(', ')}.</p>

      <h2 className="mt-10 text-2xl">First 90 days</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink">
        {plan90.map((p) => <li key={p.day}><strong className="text-ink">Day {p.day}, {p.title.toLowerCase()}:</strong> {p.points.join(' ')}</li>)}
      </ul>

      <h2 className="mt-10 text-2xl">Contact</h2>
      <p className="mt-2 text-ink">LinkedIn: <a href={contact.linkedin} className="underline [overflow-wrap:anywhere]">{contact.linkedin}</a></p>

      <h2 className="mt-10 text-xl">Sources</h2>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-ink">
        {sources.map((s) => <li key={s.id}>{s.label}: {s.url}</li>)}
      </ol>
      <p className="mt-8 text-sm text-graphite">{DISCLAIMER}</p>
      <p className="mt-2 text-sm text-graphite">{AI_NOTE}</p>
      <p className="mt-6 print:hidden"><button type="button" className="btn" onClick={() => window.print()}>Print or save as PDF</button></p>
    </main>
  );
}
