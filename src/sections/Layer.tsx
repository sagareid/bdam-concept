import { useEffect, useRef, useState } from 'react';
import { useMotionOK } from '@/hooks/useMotionOK';
import { Section } from '@/components/Section';
import { headlines, layerCaption, layers, ontologyCaption, ontologyHeading, traces, type TraceId } from '@/content';
import { LayerStack } from './LayerStack';
import { LayerPanel } from './LayerPanel';
import { TraceWorkflow } from './TraceWorkflow';
import { OntologyDiagram } from './OntologyDiagram';
import { OrchestrationLegend } from './OrchestrationLegend';

/** Section 6, the centrepiece: the exploded seven-layer stack, workflow traces and the ontology inside layer 5. */
export function Layer() {
  const [open, setOpen] = useState<number | null>(null);
  const [traceId, setTraceId] = useState<TraceId | null>(null);
  const full = traces.find((t) => t.id === traceId) ?? null;
  // Steps reveal one at a time, once; all at once under reduced motion.
  const motionOK = useMotionOK();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!full) return;
    if (!motionOK) { setShown(full.steps.length); return; }
    setShown(1);
    const t = window.setInterval(() => setShown((n) => { if (n >= full.steps.length) { window.clearInterval(t); return n; } return n + 1; }), 600);
    return () => window.clearInterval(t);
  }, [full, motionOK]);
  const trace = full ? { ...full, steps: full.steps.slice(0, shown) } : null;
  const lastOpened = useRef<number | null>(null);
  const openLayer = (id: number) => { lastOpened.current = id; setOpen(id); };
  const returnFocus = () => document.querySelector<HTMLButtonElement>(`[data-layer="${lastOpened.current}"]`)?.focus();

  return (
    <Section id="layer" band="paper" headline={headlines.layer}>
      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <LayerStack trace={trace} onOpen={openLayer} />
        <TraceWorkflow selected={traceId} shown={shown} onSelect={setTraceId} />
      </div>
      <p className="label mt-8 max-w-[68ch]">{layerCaption}</p>
      <OrchestrationLegend />
      <LayerPanel layer={layers.find((l) => l.id === open) ?? null} onClose={() => setOpen(null)} returnFocus={returnFocus} />

      <h3 className="h-title mt-24">{ontologyHeading}</h3>
      <OntologyDiagram />
      <p className="label mt-4 max-w-[68ch]">{ontologyCaption}</p>
    </Section>
  );
}
