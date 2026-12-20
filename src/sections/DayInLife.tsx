import { Section } from '@/components/Section';
import { CountUp } from '@/components/CountUp';
import { dayIntro, headlines, idealMinutes, personaCaption, threeWeeksLater, timelineTotals } from '@/content';
import { Timeline } from './Timeline';

export function DayInLife() {
  const { total, lost } = timelineTotals();
  return (
    <Section id="day" band="paper" headline={headlines.day} intro={dayIntro}>
      <Timeline />

      <div role="group" aria-label="Morning in numbers" className="set mt-16 grid gap-0 sm:grid-cols-3">
        <div className="py-6 sm:border-r sm:pr-6">
          <CountUp value={total} suffix=" min" className="font-display text-5xl text-ink" />
          <p className="label mt-2">Total</p>
        </div>
        <div className="py-6 sm:border-r sm:px-6">
          <CountUp value={lost} suffix=" min" className="font-display text-5xl text-blocked" />
          <p className="label mt-2">Lost</p>
        </div>
        <div className="py-6 sm:pl-6">
          <p className="font-display text-5xl text-ink">~{idealMinutes} min</p>
          <p className="label mt-2">If the DAM knew what was final and cleared</p>
        </div>
      </div>

      <article className="mt-12 border-2 border-blocked bg-paper-hi p-6 md:p-10">
        <h3 className="h-title">{threeWeeksLater.title}</h3>
        <p className="prose-measure mt-3 text-ink-2">{threeWeeksLater.body}</p>
      </article>
      <p className="label mt-4">{personaCaption}</p>
    </Section>
  );
}
