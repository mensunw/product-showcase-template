import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import { Header } from './components/Layout/Header';
import { ResponsiveContainer } from './components/Layout/ResponsiveContainer';
import { useInactivityTimer } from './hooks/useInactivityTimer';

const AppContent: React.FC = () => {
  useInactivityTimer(60000);

  return (
    <ResponsiveContainer>
      <Header />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product" element={<ProductDetailPage />} />
        </Routes>
      </AnimatePresence>
    </ResponsiveContainer>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App
