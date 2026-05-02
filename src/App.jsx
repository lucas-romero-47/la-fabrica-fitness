import React, { Suspense, lazy } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingElements from './components/ui/FloatingElements';
import Hero from './components/sections/Hero';
import Features from './components/sections/Features';
import { useRevealAnimation } from './hooks/useRevealAnimation';

const Services = lazy(() => import('./components/sections/Services'));
const Schedule = lazy(() => import('./components/sections/Schedule'));
const Pricing = lazy(() => import('./components/sections/Pricing'));
const Testimonials = lazy(() => import('./components/sections/Testimonials'));
const Supplements = lazy(() => import('./components/sections/Supplements'));
const FAQ = lazy(() => import('./components/sections/FAQ'));
const Contact = lazy(() => import('./components/sections/Contact'));

function App() {
  useRevealAnimation();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Suspense fallback={<div className="skeleton" style={{ height: '500px', margin: '2rem' }} />}>
          <Services />
          <Schedule />
          <Pricing />
          <Testimonials />
          <Supplements />
          <FAQ />
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <FloatingElements />
    </>
  );
}

export default App;
