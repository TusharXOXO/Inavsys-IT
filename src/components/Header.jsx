import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`glass-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between h-full">
        <div className="glass-logo">
          <a href="/" className="flex items-center">
            <img src={logo} alt="Inavsys Logo" className="h-12 w-auto object-contain" />
          </a>
        </div>

        <nav className={`glass-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <a href="#home" className="glass-link">Home</a>
          <a href="#about" className="glass-link">About</a>
          <a href="#features" className="glass-link">Features</a>
          <a href="#contact" className="glass-link">Contact</a>
        </nav>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
