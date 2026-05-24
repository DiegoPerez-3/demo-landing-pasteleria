import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Specialties from './components/Specialties';
import Experience from './components/Experience';
import Gallery from './components/Gallery';
import CTA from './components/CTA';
import Footer from './components/Footer';
import FloatingParticles from './components/FloatingParticles';

function App() {
  return (
    <>
      {/* Floating sparkles and stars in the background */}
      <FloatingParticles count={20} />
      
      {/* Main website layouts */}
      <Navbar />
      <Hero />
      <Specialties />
      <Experience />
      <Gallery />
      <CTA />
      <Footer />
    </>
  );
}

export default App;
