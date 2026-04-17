import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useNavigation } from './context/NavigationContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import About from './components/About';
import Reviews from './components/Reviews';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';
import BookAppointment from './pages/BookAppointment';
import './App.css';

function HomePage() {
  const { bookingOnly } = useNavigation();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // If booking-only mode is active, redirect every visitor to /book
  if (bookingOnly) {
    return <Navigate to="/book" replace />;
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <About />
        <Reviews />
        <CTABanner />
      </main>
      <Footer />

      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          style={{
            position: 'fixed', bottom: '28px', right: '28px',
            width: '44px', height: '44px',
            background: 'var(--teal)', color: '#fff',
            border: 'none', borderRadius: '12px',
            cursor: 'pointer', fontSize: '1.1rem',
            boxShadow: '0 4px 18px rgba(46,140,136,0.45)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.25s', zIndex: 99,
            fontFamily: 'inherit',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--teal-dark)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--teal)'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          ↑
        </button>
      )}
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/book" element={<BookAppointment />} />
    </Routes>
  );
}
