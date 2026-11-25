import { BrowserRouter, Routes, Route } from 'react-router-dom';

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // da radi gumb za izbornik na mobitelu
import './App.css';

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Reference from './pages/Reference';
import Cjenik from './pages/Cjenik';
import Kontakt from './pages/Kontakt';
import Privatnost from './pages/Privatnost';
import Kolacici from './pages/Kolacici';


function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reference" element={<Reference />} />
        <Route path="/cjenik" element={<Cjenik />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/privatnost" element={<Privatnost />} />
        <Route path="/kolacici" element={<Kolacici />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
