import { headlines, hero } from '@/content';
import { HeroGraph } from './HeroGraph';

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-h" className="band-ink relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="proof pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div>
          <h1 id="hero-h" className="h-display">{headlines.hero}</h1>
          <p className="lead mt-6 !text-[var(--color-on-band-muted)]">{hero.subhead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#day" className="btn btn-primary">See the problem</a>
            <a href="#try" className="btn btn-on-band">Try the demo</a>
          </div>
          <p className="muted mt-8 text-sm">{hero.context}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Capabilities">
            {hero.tags.map((t) => <li key={t} className="tag">{t}</li>)}
          </ul>
        </div>
        <HeroGraph />
      </div>
    </section>
  );
}
