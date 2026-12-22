import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import type { Layer } from '@/content';

/** Details for one layer: a side panel, or a bottom sheet under 700px. Esc closes and focus returns to the slab. */
export function LayerPanel({ layer, onClose, returnFocus }: { layer: Layer | null; onClose: () => void; returnFocus: () => void }) {
  const narrow = useMediaQuery('(max-width: 699px)');
  return (
    <Sheet open={layer !== null} onOpenChange={(o) => { if (!o) onClose(); }}>
      {layer && (
        <SheetContent
          side={narrow ? 'bottom' : 'right'}
          // The sheet has no trigger of its own, so focus goes back to the slab that opened it.
          onCloseAutoFocus={(e) => { e.preventDefault(); returnFocus(); }}
          data-variant={narrow ? 'sheet' : 'side'}
          className="data-[side=bottom]:max-h-[85dvh] overflow-y-auto border-mist bg-panel p-8 text-base text-ink data-[side=bottom]:rounded-t-[var(--radius-card)] data-[side=right]:w-full data-[side=right]:sm:max-w-md"
        >
          <p className="label">Layer {layer.id} of 7</p>
          <SheetTitle className="font-display text-2xl font-semibold text-ink">{layer.title}</SheetTitle>
          <SheetDescription className="sr-only">{layer.short}</SheetDescription>
          {layer.does && (
            <section>
              <h3 className="label">What it does</h3>
              <p className="mt-1">{layer.does}</p>
            </section>
          )}
          <section>
            <h3 className="label">Components</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5">{layer.components.map((c) => <li key={c}>{c}</li>)}</ul>
          </section>
          <section>
            <h3 className="label">What you can do here</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5">{layer.actions.map((a) => <li key={a}>{a}</li>)}</ul>
          </section>
          {layer.rule && <p className="rounded-[var(--radius-card)] bg-stone p-4 font-semibold">{layer.rule}</p>}
          <dl className="grid grid-cols-[6rem_minmax(0,1fr)] gap-x-4 gap-y-2 border-t border-mist pt-4 text-sm">
            <dt className="text-graphite">Owner</dt><dd>{layer.owner}</dd>
            <dt className="text-graphite">Release</dt><dd>{layer.release}</dd>
          </dl>
        </SheetContent>
      )}
    </Sheet>
  );
}
