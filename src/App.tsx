import { Nav } from '@/components/Nav';
import { ScrollProgress } from '@/components/ScrollProgress';
import { Footer } from '@/components/Footer';
import { useActiveSection } from '@/hooks/useActiveSection';
import { nav } from '@/content';
import { Hero } from '@/sections/Hero';
import { DayInLife } from '@/sections/DayInLife';
import { Problems } from '@/sections/Problems';
import { Evidence } from '@/sections/Evidence';
import { LawBand } from '@/sections/LawBand';
import { Gap } from '@/sections/Gap';
import { Layer } from '@/sections/Layer';
import { Q1Plan } from '@/sections/Q1Plan';
import { TryIt } from '@/sections/TryIt';
import { Benefits } from '@/sections/Benefits';
import { WhyMe } from '@/sections/WhyMe';
import { ClosingCTA } from '@/sections/ClosingCTA';
import { Summary } from '@/Summary';

const navIds = nav.map((n) => n.id);

function FullPage() {
  const active = useActiveSection(navIds);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:bg-paper focus:p-3">Skip to content</a>
      <ScrollProgress />
      <Nav active={active} />
      <main id="main" tabIndex={-1}>
        <div id="top" />
        <Hero />
        <DayInLife />
        <Problems />
        <Evidence />
        <LawBand />
        <Gap />
        <Layer />
        <Q1Plan />
        <TryIt />
        <Benefits />
        <WhyMe />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  const view = new URLSearchParams(window.location.search).get('view');
  return view === 'summary' ? <Summary /> : <FullPage />;
}
