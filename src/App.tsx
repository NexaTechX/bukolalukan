import React from 'react';
import Navbar from './components/Navbar';
import { DemoHeroGeometric } from './components/ui/demo';
import Story from './components/Story';
import WhyAffirmation from './components/WhyAffirmation';
import Impact from './components/Impact';
import BookSection from './components/BookSection';
import About from './components/About';
import Offers from './components/Offers';
import Events from './components/Events';
import Media from './components/Media';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#030303] relative">
      {/* Global background gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.05] via-transparent to-rose-500/[0.05] blur-3xl" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/80 pointer-events-none" />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Content */}
      <div className="relative z-10">
        <DemoHeroGeometric />
        <Story />
        <WhyAffirmation />
        <Impact />
        <BookSection />
        <About />
        <Offers />
        <Events />
        <Media />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;