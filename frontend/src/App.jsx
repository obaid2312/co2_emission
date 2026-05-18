import { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BrandBadge from './components/layout/BrandBadge';
import ScrollToTop from './components/layout/ScrollToTop';
import PageTransition from './components/layout/PageTransition';
import Skeleton from './components/ui/Skeleton';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

const Evaluation = lazy(() => import('./components/sections/Evaluation'));
const Motive = lazy(() => import('./components/sections/Motive'));
const Analytics = lazy(() => import('./components/sections/Analytics'));
const Leaderboard = lazy(() => import('./components/sections/Leaderboard'));

function PageFallback() {
  return (
    <div className="section-pad pt-40">
      <div className="container-wide">
        <Skeleton height="320px" />
      </div>
    </div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <ScrollToTop />
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <PageTransition>
                    <Home />
                  </PageTransition>
                }
              />
              <Route
                path="/evaluation"
                element={
                  <PageTransition>
                    <Evaluation />
                  </PageTransition>
                }
              />
              <Route
                path="/motive"
                element={
                  <PageTransition>
                    <Motive />
                  </PageTransition>
                }
              />
              <Route
                path="/analytics"
                element={
                  <PageTransition>
                    <Analytics />
                  </PageTransition>
                }
              />
              <Route
                path="/leaderboard"
                element={
                  <PageTransition>
                    <Leaderboard />
                  </PageTransition>
                }
              />
              <Route
                path="*"
                element={
                  <PageTransition>
                    <NotFound />
                  </PageTransition>
                }
              />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
      <BrandBadge />
    </div>
  );
}
