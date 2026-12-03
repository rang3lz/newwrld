import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Solutions } from '@/components/sections/Solutions';
import { Projects } from '@/components/sections/Projects';
import { Method } from '@/components/sections/Method';
import { Differentials } from '@/components/sections/Differentials';
import { Testimonials } from '@/components/sections/Testimonials';
import { Faq } from '@/components/sections/Faq';
import { Preview } from '@/components/sections/Preview';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Solutions />
      <Projects />
      <Method />
      <Differentials />
      <Testimonials />
      <Faq />
      <Preview />
      <Contact />
    </>
  );
}
