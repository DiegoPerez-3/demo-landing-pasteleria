import React, { useState, useEffect } from 'react';
import { Menu, X, Cake } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#inicio" className="logo-text" onClick={closeMobileMenu}>
          <Cake className="animate-float-3" style={{ color: 'hsl(36, 45%, 65%)' }} size={28} />
          Dulce<span>Aurora</span>
        </a>

        <nav>
          <ul className={`navbar-nav ${isMobileMenuOpen ? 'mobile-active' : ''}`}>
            <li>
              <a href="#inicio" className="nav-link" onClick={closeMobileMenu}>
                Inicio
              </a>
            </li>
            <li>
              <a href="#especialidades" className="nav-link" onClick={closeMobileMenu}>
                Especialidades
              </a>
            </li>
            <li>
              <a href="#experiencia" className="nav-link" onClick={closeMobileMenu}>
                Experiencia
              </a>
            </li>
            <li>
              <a href="#galeria" className="nav-link" onClick={closeMobileMenu}>
                Galería
              </a>
            </li>
            <li>
              <a href="#contacto" className="nav-link" onClick={closeMobileMenu}>
                Contacto
              </a>
            </li>
            {isMobileMenuOpen && (
              <li style={{ marginTop: '20px' }}>
                <a href="#contacto" className="btn-primary" onClick={closeMobileMenu}>
                  Hacer pedido
                </a>
              </li>
            )}
          </ul>
        </nav>

        <div className="nav-cta">
          <a href="#contacto" className="btn-gold">
            Hacer pedido
          </a>
        </div>

        <button className="menu-toggle" onClick={toggleMobileMenu} aria-label="Toggle menu">
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </header>
  );
}
