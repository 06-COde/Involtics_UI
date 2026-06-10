import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout & Animations
import Navbar from './components/layout/Navbar';
import Preloader from './components/animations/Preloader';
import AnimatedBackground from './components/animations/AnimatedBackground';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import SolutionsPage from './pages/SolutionsPage';
import BlogsPage from './pages/BlogsPage';
import DownloadPage from './pages/DownloadPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [visible, setVisible] = useState(false);

  return (
    <Router>
      {/* Animations & Global Layout Elements */}
      {!visible && <Preloader onComplete={() => setVisible(true)} />}
      <AnimatedBackground />
      <Navbar visible={visible} />

      <Routes>
        <Route path="/" element={<HomePage visible={visible} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/download" element={<DownloadPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Router>
  );
}