import { Section } from '@/components/Section';
import { capabilities, guardrails, headlines, ontologyCaption, solutionIntro } from '@/content';
import { OntologyDiagram } from './OntologyDiagram';
import { ArchitectureStack } from './ArchitectureStack';

export function Solution() {
  return (
    <Section id="solution" band="paper" headline={headlines.solution} intro={solutionIntro}>
      <OntologyDiagram />
      <p className="label mt-4 max-w-[68ch]">{ontologyCaption}</p>

      <ul className="mt-16 grid gap-4 sm:grid-cols-2">
        {capabilities.map((c) => (
          <li key={c.title} className="card flex flex-col gap-3 p-6">
            <div className="flex items-center gap-3">
              <span className="tag num">{c.release}</span>
              <h3 className="h-title">{c.title}</h3>
            </div>
            <p className="text-ink-2">{c.body}</p>
          </li>
        ))}
      </ul>

      <ul className="set mt-12 grid sm:grid-cols-3" aria-label="Guardrails">
        {guardrails.map((g) => (
          <li key={g} className="py-5 font-display text-xl text-ink sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0">{g}</li>
        ))}
      </ul>

      <ArchitectureStack />
    </Section>
  );
}
