import { useEffect, useState } from 'react';
import { nav } from '@/content';
import { ThemeToggle } from './ThemeToggle';
import { cn } from '@/lib/utils';

export function Nav({ active }: { active: string | null }) {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-[300] border-b transition-[background-color,border-color] duration-200',
        solid ? 'border-rule bg-paper/95 backdrop-blur-sm' : 'nav-over-band border-transparent bg-transparent',
      )}
    >
      <nav aria-label="Sections" className="container-page flex h-16 items-center gap-6">
        <a href="#top" className="flex flex-col leading-tight no-underline">
          <span className="font-display text-lg text-ink">Sagar Eidnani</span>
          <span className="text-xs text-muted">bDAM concept</span>
        </a>
        <ul className="ml-auto hidden items-center gap-5 lg:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'location' : undefined}
                className={cn(
                  'text-sm text-ink-2 no-underline underline-offset-4 hover:text-ink hover:underline hover:decoration-accent',
                  'aria-[current=location]:text-ink aria-[current=location]:underline aria-[current=location]:decoration-accent aria-[current=location]:decoration-2',
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle className="ml-auto hidden sm:inline-flex lg:ml-0" />
        <a href="#cta" className="btn btn-primary ml-auto sm:ml-0">Get in touch</a>
      </nav>
    </header>
  );
}
