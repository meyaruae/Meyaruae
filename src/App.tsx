import React, { Suspense, lazy } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import MobileActionBar from './components/MobileActionBar';
import BackToTop from './components/BackToTop';
import './styles/globals.css';

// Lazy load below-the-fold sections (explicit default mapping avoids HMR chunk issues)
const AboutUs = lazy(() => import('./components/AboutUs').then((m) => ({ default: m.default })));
const Services = lazy(() => import('./components/Services').then((m) => ({ default: m.default })));
const OurPromise = lazy(() => import('./components/OurPromise').then((m) => ({ default: m.default })));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs').then((m) => ({ default: m.default })));
const BusinessDivisions = lazy(() =>
  import('./components/BusinessDivisions').then((m) => ({ default: m.default }))
);
const MaintenancePlans = lazy(() =>
  import('./components/MaintenancePlans').then((m) => ({ default: m.default }))
);
const Booking = lazy(() => import('./components/Booking').then((m) => ({ default: m.default })));
const Contact = lazy(() => import('./components/Contact').then((m) => ({ default: m.default })));

// Loading component for Suspense fallback
const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-16 sm:py-20" role="status" aria-label="Loading">
    <div className="h-9 w-9 rounded-full border-2 border-primary/25 border-t-primary animate-spin" />
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">
          <Hero />
          <Suspense fallback={<LoadingSpinner />}>
            <AboutUs />
            <BusinessDivisions />
            <WhyChooseUs />
            <OurPromise />
            <MaintenancePlans />
            <Services />
            <Booking />
            <Contact />
          </Suspense>
        </main>
        <Footer />
        <MobileActionBar />
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}

export default App;
