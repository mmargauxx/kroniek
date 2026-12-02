import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import OverOnsSection from './components/OverOnsSection.jsx';
import MenuSection from './components/MenuSection.jsx';
import BrunchSection from './components/BrunchSection.jsx';
import KeramiekSection from './components/KeramiekSection.jsx';
import FeestEnContactSection from './components/FeestEnContactSection.jsx';
import Footer from './components/Footer.jsx';
import { useReveal } from './hooks/useReveal.js';

export default function App() {
  useReveal();

  return (
    <div id="top" className="min-h-screen bg-[#F6F1EA] text-[#162E2D]">
      <div className="grain-overlay" aria-hidden="true" />
      <a
        href="#inhoud"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#164645] focus:px-4 focus:py-2.5 focus:text-sm focus:text-[#F6F1EA]"
      >
        Ga rechtstreeks naar de inhoud
      </a>
      <Header />
      <main id="inhoud">
        <Hero />
        <OverOnsSection />
        <MenuSection />
        <BrunchSection />
        <KeramiekSection />
        <FeestEnContactSection />
      </main>
      <Footer />
    </div>
  );
}
