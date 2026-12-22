import { Section } from '@/components/Section';
import { benefits, guardrailMetrics, headlines } from '@/content';

export function Benefits() {
  return (
    <Section id="benefits" band="paper" headline={headlines.benefits}>
      <div className="mt-12 overflow-x-auto">
        <table aria-label="Benefits by metric" className="w-full min-w-[40rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-ink">
              <th scope="col" className="label w-[22%] py-3 pr-6 font-medium">Metric</th>
              <th scope="col" className="label w-[34%] py-3 pr-6 font-medium">Today</th>
              <th scope="col" className="label py-3 font-medium">How a pilot proves it</th>
            </tr>
          </thead>
          <tbody>
            {benefits.map((b) => (
              <tr key={b.metric} className="border-b border-mist align-top">
                <th scope="row" className="py-5 pr-6 font-display text-lg font-semibold text-ink">{b.metric}</th>
                <td className="py-5 pr-6 text-graphite">{b.today}</td>
                <td className="py-5 text-ink">{b.proof}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="h-title mt-16">Guardrail metrics</h3>
      <ul aria-label="Guardrail metrics" className="mt-6 grid gap-4 md:grid-cols-3">
        {guardrailMetrics.map((g, i) => (
          <li key={g.metric} className={i === 0 ? 'card card-alert flex flex-col gap-2 p-6' : 'card flex flex-col gap-2 p-6'}>
            <h4 className="font-display text-xl font-semibold text-ink">{g.metric}</h4>
            <p className="text-ink">{g.what}</p>
            <p className={i === 0 ? 'mt-auto border-l-2 border-accent pl-3 font-semibold text-ink' : 'mt-auto pl-3.5 font-semibold text-ink'}>{g.target}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
