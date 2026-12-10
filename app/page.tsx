import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Social from '@/components/sections/Social';
import Marquee from '@/components/sections/Marquee';
import Stats from '@/components/sections/Stats';
import Services from '@/components/sections/Services';
import Process from '@/components/sections/Process';
import Architecture from '@/components/sections/Architecture';
import Experience from '@/components/sections/Experience';
import Recommendations from '@/components/sections/Recommendations';
import Skills from '@/components/sections/Skills';
import Work from '@/components/sections/Work';
import Contact from '@/components/sections/Contact';
import ScrollRefresh from '@/components/ScrollRefresh';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Marquee />
      <Stats />
      <Services />
      <Process />
      <Architecture />
      <Experience />
      <Recommendations />
      <Skills />
      <Work />
      <Social />
      <Contact />
      <ScrollRefresh />
    </>
  );
}
