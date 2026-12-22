import { Plus } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Section } from '@/components/Section';
import { headlines, problems, problemsIntro } from '@/content';

export function Problems() {
  return (
    <Section id="problems" band="stone" headline={headlines.problems} intro={problemsIntro} split>
      <ol className="border-t border-ink">
        {problems.map((p, i) => (
          <li key={p.title} className="border-b border-mist">
            <Collapsible>
              <CollapsibleTrigger className="group grid w-full grid-cols-[2.5rem_minmax(0,1fr)_20px] items-start gap-4 py-6 text-left">
                <span className="num font-display text-xl font-semibold text-graphite">{i + 1}</span>
                <span>
                  <span data-title className="h-title block font-display font-semibold text-ink">{p.title}</span>
                  <span className="mt-2 block text-ink">{p.description}</span>
                </span>
                <Plus aria-hidden="true" className="mt-1 size-5 text-ink transition-transform duration-200 group-aria-expanded:rotate-45" strokeWidth={1.5} />
              </CollapsibleTrigger>
              <CollapsibleContent className="pb-6 pl-14">
                <dl className="grid gap-4 sm:grid-cols-2">
                  <div className="card p-4">
                    <dt className="label">Who it hits</dt>
                    <dd className="mt-1 text-ink">{p.whoItHits}</dd>
                  </div>
                  <div className="card p-4">
                    <dt className="label">What it costs</dt>
                    <dd className="mt-1 text-ink">{p.whatItCosts}</dd>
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
