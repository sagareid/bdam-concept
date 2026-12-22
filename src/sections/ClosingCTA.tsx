import { contact, headlines } from '@/content';

export function ClosingCTA() {
  return (
    <section id="talk" aria-labelledby="talk-h" className="band band-ink">
      <div className="container-page">
        <h2 id="talk-h" className="h-display">{headlines.talk}</h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={contact.linkedin} className="btn btn-primary" target="_blank" rel="noreferrer">Connect on LinkedIn</a>
          <a href="?view=summary" className="btn btn-on-band">View one-page summary</a>
        </div>
      </div>
    </section>
  );
}
