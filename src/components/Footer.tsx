import { sources, DISCLAIMER, AI_NOTE } from '@/content';
import { AboutDialog } from './AboutDialog';
import { ThemeToggle } from './ThemeToggle';

export function Footer() {
  return (
    <footer className="border-t border-mist bg-paper py-16">
      <div className="container-page grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="space-y-4 text-sm text-ink-2">
          <p className="font-display text-2xl font-semibold text-ink">Sagar Eidnani</p>
          <p>{DISCLAIMER}</p>
          <p>{AI_NOTE}</p>
          <div className="flex flex-wrap items-center gap-4">
            <AboutDialog />
            <ThemeToggle className="sm:hidden" />
          </div>
        </div>
        <div>
          <h2 className="h-title">Sources</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-ink-2">
            {sources.map((s) => (
              <li key={s.id} id={`source-${s.id}`} className="scroll-mt-24">
                {s.links ? (
                  <>
                    Vendor product pages:{' '}
                    {s.links.map((l, i) => (
                      <span key={l.url}>
                        <a href={l.url} target="_blank" rel="noreferrer" className="underline decoration-rule underline-offset-4 hover:decoration-accent">{l.label}</a>
                        {i < s.links!.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </>
                ) : (
                  <>
                    <a href={s.url} target="_blank" rel="noreferrer" className="underline decoration-rule underline-offset-4 hover:decoration-accent">{s.label}</a>
                    {s.also?.map((a) => (
                      <span key={a.url}>
                        {a.prefix} (<a href={a.url} target="_blank" rel="noreferrer" className="underline decoration-rule underline-offset-4 hover:decoration-accent">{a.label}</a>)
                      </span>
                    ))}
                  </>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </footer>
  );
}
