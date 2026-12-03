import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import NaslovStranice from './components/NaslovStranice';

// Pages
import Home from './pages/Home';

// Ostale stranice učitaju se tek kad ih posjetitelj otvori
const Reference = lazy(() => import('./pages/Reference'));
const Kontakt = lazy(() => import('./pages/Kontakt'));
const Privatnost = lazy(() => import('./pages/Privatnost'));
const Kolacici = lazy(() => import('./pages/Kolacici'));


function App() {
  return (
    <>
      <NaslovStranice />
      <Header />

      <main>
      <Suspense fallback={<div className="ucitavanje"></div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reference" element={<Reference />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/privatnost" element={<Privatnost />} />
        <Route path="/kolacici" element={<Kolacici />} />
      </Routes>
      </Suspense>
      </main>

      <Footer />
    </>
  );
}

export default App;
