import { Section } from '@/components/Section';
import { benefits, headlines } from '@/content';

export function Benefits() {
  return (
    <Section id="benefits" band="paper" headline={headlines.benefits}>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b) => (
          <li key={b.metric} className="card flex flex-col gap-4 p-6">
            <h3 className="h-title">{b.metric}</h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="label">Today</dt>
                <dd className="mt-1 text-ink-2">{b.today}</dd>
              </div>
              <div>
                <dt className="label">How a pilot proves it</dt>
                <dd className="mt-1 text-ink">{b.proof}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </Section>
  );
}
