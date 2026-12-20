import { sources } from '@/content';

/** A visible, linked citation to the numbered source list. */
export function SourceRef({ id, text }: { id: number; text?: string }) {
  const s = sources.find((x) => x.id === id);
  return (
    <a href={`#source-${id}`} className="label underline decoration-rule underline-offset-4 hover:decoration-accent">
      {text ?? s?.label}
      <span className="sr-only">{`, source ${id}`}</span>
      <sup aria-hidden="true" className="ml-0.5">{id}</sup>
    </a>
  );
}
