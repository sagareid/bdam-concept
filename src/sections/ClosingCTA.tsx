import { contact, headlines } from '@/content';

export function ClosingCTA() {
  return (
    <section id="cta" aria-labelledby="cta-h" className="band band-ink">
      <div className="container-page">
        <h2 id="cta-h" className="h-display">{headlines.cta}</h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={contact.linkedin} className="btn btn-primary" target="_blank" rel="noreferrer">Connect on LinkedIn</a>
          <a href="?view=summary" className="btn btn-on-band">View one-page summary</a>
        </div>
      </div>
    </section>
  );
}
