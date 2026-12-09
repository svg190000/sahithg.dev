import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { Journey } from '../components/Journey';
import { PortraitFlight } from '../components/PortraitFlight';
import { Projects } from '../components/Projects';
import { SectionNav } from '../components/SectionNav';
import { Skills } from '../components/Skills';

export function Home() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <PortraitFlight />
      <Footer />
      <SectionNav />
    </>
  );
}
