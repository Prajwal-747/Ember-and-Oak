import Navbar from './components/layout/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import MenuPreview from './sections/MenuPreview';
import FeaturedAndExperience from './sections/FeaturedAndExperience';
import Testimonials from './sections/Testimonials';
import Reservation from './sections/Reservation';
import Gallery from './sections/Gallery';
import FAQ from './sections/FAQ';
import ContactFooter from './sections/ContactFooter';

export default function App() {
  return (  
    <div className="relative min-h-screen bg-background text-secondary font-body selection:bg-gold selection:text-background">
      {/* Permanent Structural Layout */}
      <Navbar />
      
      <main>
        <div id="home"><Hero /></div>
        <div id="about"><About /></div>
        <div id="menu"><MenuPreview /></div>
        <FeaturedAndExperience />
        <Testimonials />
        <div id="reserve"><Reservation /></div>
        <Gallery />
        <FAQ />
        <ContactFooter />
      </main>
    </div>
  );
}