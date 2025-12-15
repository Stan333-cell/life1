import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Trust from './components/Trust';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#0F0F0F]">
      <Navbar />
      <Hero />
      <Services />
      <BeforeAfter />
      <Testimonials />
      <Pricing />
      <Trust />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
