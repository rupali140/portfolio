import Cursor from '@/components/Cursor';
import Nav from '@/components/Nav';
import Preloader from '@/components/Preloader';
import Reveals from '@/components/Reveals';
import SmoothScroll from '@/components/SmoothScroll';
import Spotlight from '@/components/Spotlight';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Education from '@/components/sections/Education';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import Backdrop from '@/components/three/Backdrop';

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <Backdrop />
      <Nav />
      <main><Hero /><About /><Skills /><Projects /><Education /><Contact /></main>
      <Reveals />
      <Spotlight />
      <Cursor />
    </>
  );
}
