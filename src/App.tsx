import Nav from './components/Nav';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Marquee from './components/Marquee';
import About from './components/About';
import WhatIBuild from './components/WhatIBuild';
import Showcase from './components/Showcase';
import MoreProjects from './components/MoreProjects';
import Skills from './components/Skills';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PageChrome from './components/PageChrome';

export default function App() {
  return (
    <div className="pf" style={{ width: '100%', minHeight: '100vh', position: 'relative', overflowX: 'clip' }}>
      <Nav />
      <main id="main-content">
        <Hero />
        <Stats />
        <Marquee />
        <About />
        <WhatIBuild />
        <Showcase />
        <MoreProjects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <PageChrome />
    </div>
  );
}
