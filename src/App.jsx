import { useState } from 'react';
import './App.css'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Feature from './components/Feature';
import GetStarted from './components/GetStarted';
import Footer from './components/Footer';
import Pricing from './components/Pricing';
import Testimonial from './components/Testimonial';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
        <main>
          <Hero />
          <Feature />
          <GetStarted />
          <Pricing />
          <Testimonial />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App
