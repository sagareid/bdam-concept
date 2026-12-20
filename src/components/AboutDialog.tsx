import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DISCLAIMER, AI_NOTE } from '@/content';

export function AboutDialog() {
  return (
    <Dialog>
      <DialogTrigger className="underline decoration-rule underline-offset-4 hover:decoration-accent">About this page</DialogTrigger>
      <DialogContent className="sheet">
        <DialogTitle className="h-title">About this page</DialogTitle>
        <DialogDescription className="text-ink-2">{DISCLAIMER}</DialogDescription>
        <p className="text-ink-2">{AI_NOTE}</p>
      </DialogContent>
    </Dialog>
  );
}
