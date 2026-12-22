import { aiAct } from '@/content';

/** The date the AI Act disclosure duty applies, set large in red on an ink band. */
export function LawBand() {
  return (
    <section id="law" aria-labelledby="law-h" className="band band-ink">
      <div className="container-page grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end">
        <h2 id="law-h" className="font-display text-[clamp(3rem,7vw,6rem)] font-bold leading-none !text-accent text-accent">{aiAct.date}</h2>
        <div>
          <p className="lead">{aiAct.body}</p>
          <p className="mt-4">
            <a href={`#source-${aiAct.sourceId}`} className="text-sm text-[var(--color-on-band-muted)] underline underline-offset-4">
              {aiAct.sourceLabel}<sup aria-hidden="true" className="ml-0.5">{aiAct.sourceId}</sup><span className="sr-only">, source {aiAct.sourceId}</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
