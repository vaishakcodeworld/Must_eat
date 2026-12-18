import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LogoPreloader } from './components/LogoPreloader';
import { AmbientGoldWaves } from './components/AmbientGoldWaves';
import { LeftRailNav } from './components/LeftRailNav';
import { ScrollExperiencePage } from './pages/ScrollExperiencePage';
import { StoryFoundersPage } from './pages/StoryFoundersPage';
import { AgritechLabPage } from './pages/AgritechLabPage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { MediaPage } from './pages/MediaPage';
import { ContactPage } from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="relative z-10 flex-1"
      >
        <Routes location={location}>
          <Route path="/" element={<ScrollExperiencePage />} />
          <Route path="/story" element={<StoryFoundersPage />} />
          <Route path="/agritech" element={<AgritechLabPage />} />
          <Route path="/sustainability" element={<SustainabilityPage />} />
          <Route path="/media" element={<MediaPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      {!preloaderDone && <LogoPreloader onFinished={() => setPreloaderDone(true)} />}
      <div className="relative flex min-h-screen flex-col overflow-x-clip marble-emerald-bg text-[#f5f2ea]">
        <AmbientGoldWaves />
        <LeftRailNav />
        <Navbar />
        <AnimatedRoutes />
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
