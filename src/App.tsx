import type { JSX } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Projects from './pages/Projects';
import BuzzingBee from './components/BuzzingBee';
import ScrollToTop from './components/ScrollToTop';

function App(): JSX.Element {
  return (
    <BrowserRouter>
      <BuzzingBee />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;