import { Suspense, lazy, useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageSeo from './components/PageSeo';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const Films = lazy(() => import('./pages/Films'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const Contact = lazy(() => import('./pages/Contact'));

const ROUTE_SEO_KEYS = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/portfolio': 'portfolio',
  '/films': 'films',
  '/testimonials': 'testimonials',
  '/contact': 'contact',
};

function RouteManager() {
  const { pathname, hash } = useLocation();
  const previousPathRef = useRef(pathname);

  useEffect(() => {
    const pathChanged = previousPathRef.current !== pathname;
    previousPathRef.current = pathname;

    if (hash && pathChanged) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    if (pathChanged) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  const pageKey = ROUTE_SEO_KEYS[pathname] ?? 'home';
  return <PageSeo pageKey={pageKey} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteManager />
      <div className="flex min-h-dvh flex-col bg-[#F7F3EB] text-[#101010]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-sm focus:bg-[#C6A15B] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:tracking-[0.14em] focus:text-[#101010] focus:uppercase"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          <Suspense
            fallback={
              <div className="container-studio py-24 text-center text-sm text-[#5c5750]">
                Loading page…
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/films" element={<Films />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
