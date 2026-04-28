import Navbar          from './components/Navbar';
import Hero            from './components/Hero';
import StatsBand       from './components/StatsBand';
import About           from './components/About';
import Pillars         from './components/Pillars';
import Timeline        from './components/Timeline';
import Sustainability  from './components/Sustainability';
import Products        from './components/Products';
import GlobalPresence  from './components/GlobalPresence';
import CTA             from './components/CTA';
import Footer          from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBand />
        <About />
        <Pillars />
        <Timeline />
        <Sustainability />
        <Products />
        <GlobalPresence />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
