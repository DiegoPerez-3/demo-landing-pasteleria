import React from 'react';
import { MapPin, Phone, Mail, Clock, Cake } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#inicio" className="footer-logo">
              <Cake style={{ color: 'hsl(36, 45%, 65%)' }} size={32} />
              Dulce<span>Aurora</span>
            </a>
            <p className="footer-desc">
              Creamos experiencias dulces e inolvidables con técnicas francesas artesanales e ingredientes de la más alta calidad. Visítanos en nuestra boutique y descubre un mundo de sabores sofisticados.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-icon" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="Twitter">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h4 className="footer-col-title">Explorar</h4>
            <ul className="footer-links">
              <li><a href="#inicio" className="footer-link">Inicio</a></li>
              <li><a href="#especialidades" className="footer-link">Especialidades</a></li>
              <li><a href="#experiencia" className="footer-link">Experiencia</a></li>
              <li><a href="#galeria" className="footer-link">Galería</a></li>
              <li><a href="#contacto" className="footer-link">Contacto</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-col-title">Horarios</h4>
            <ul className="footer-contact-list">
              <li className="contact-item">
                <Clock className="contact-item-icon" size={16} />
                <div>
                  <p style={{ fontWeight: 500, color: 'white' }}>Lunes a Viernes</p>
                  <p>08:00 AM - 08:00 PM</p>
                </div>
              </li>
              <li className="contact-item">
                <Clock className="contact-item-icon" size={16} />
                <div>
                  <p style={{ fontWeight: 500, color: 'white' }}>Sábado y Domingo</p>
                  <p>09:00 AM - 09:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-col-title">Boutique</h4>
            <ul className="footer-contact-list">
              <li className="contact-item">
                <MapPin className="contact-item-icon" size={18} />
                <span>Av. de los Jacarandás 1420, Palermo, CABA</span>
              </li>
              <li className="contact-item">
                <Phone className="contact-item-icon" size={18} />
                <span>+54 (11) 4875-9800</span>
              </li>
              <li className="contact-item">
                <Mail className="contact-item-icon" size={18} />
                <span>hola@dulceaurora.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Dulce Aurora Pastelería Premium. Todos los derechos reservados.</p>
          <p>Creado con ❤️ e inspiración gourmet francesa</p>
        </div>
      </div>
    </footer>
  );
}
