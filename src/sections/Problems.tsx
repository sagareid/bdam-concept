import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Section } from '@/components/Section';
import { headlines, problems } from '@/content';

export function Problems() {
  return (
    <Section id="problems" band="paper-2" headline={headlines.problems}>
      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {problems.map((p, i) => (
          <li key={p.title}>
            <Collapsible className="card h-full">
              <CollapsibleTrigger className="group flex w-full flex-col items-start gap-3 p-6 text-left">
                <span className="num label">{String(i + 1).padStart(2, '0')}</span>
                <span className="h-title font-display text-ink">{p.title}</span>
                <span className="text-ink-2">{p.description}</span>
                <span className="label mt-auto underline decoration-rule underline-offset-4 group-hover:decoration-accent">
                  <span className="group-aria-expanded:hidden">Who it hits and what it costs</span>
                  <span className="hidden group-aria-expanded:inline">Hide detail</span>
                </span>
              </CollapsibleTrigger>
              <CollapsibleContent className="border-t border-rule px-6 pb-6">
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="label">Who it hits</dt>
                    <dd className="text-ink">{p.whoItHits}</dd>
                  </div>
                  <div>
                    <dt className="label">What it costs</dt>
                    <dd className="text-ink">{p.whatItCosts}</dd>
                  </div>
                </dl>
              </CollapsibleContent>
            </Collapsible>
          </li>
        ))}
      </ol>
    </Section>
  );
}
