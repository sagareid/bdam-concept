import { headlines, hero } from '@/content';
import { HeroGraph } from './HeroGraph';

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-h" className="band-ink relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div>
          <p className="muted text-base">{hero.context}</p>
          <h1 id="hero-h" className="h-hero mt-5">{headlines.hero}</h1>
          <p className="lead mt-6 !text-[var(--color-on-band-muted)]">{hero.subhead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={hero.primary.href} className="pill pill-solid">{hero.primary.label}</a>
            <a href={hero.secondary.href} className="pill btn-on-band">{hero.secondary.label}</a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="What the layer covers">
            {hero.tags.map((t) => <li key={t} className="tag">{t}</li>)}
          </ul>
        </div>
        <HeroGraph />
      </div>
    </section>
  );
}
