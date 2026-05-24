import React from 'react';
import ScrollReveal from './ScrollReveal';
import cakeRedFruits from '../assets/cake_red_fruits.png';
import macaronsImg from '../assets/macarons.png';
import eclairImg from '../assets/eclair.png';
import cheesecakeImg from '../assets/cheesecake.png';
import galleryBaking from '../assets/gallery_baking.png';
import galleryInterior from '../assets/gallery_interior.png';

const GALLERY_ITEMS = [
  { id: 1, img: cakeRedFruits, title: 'Torta de Frutos Rojos', tag: '#DulceAurora' },
  { id: 2, img: macaronsImg, title: 'Macarons de Colores', tag: '#ClasicoFrances' },
  { id: 3, img: eclairImg, title: 'Éclair de Chocolate', tag: '#DetallesGourmet' },
  { id: 4, img: galleryBaking, title: 'Arte en la Cocina', tag: '#MasaMadre' },
  { id: 5, img: galleryInterior, title: 'Nuestra Boutique', tag: '#EspacioDulce' },
  { id: 6, img: cheesecakeImg, title: 'Cheesecake Cremoso', tag: '#VainillaReal' },
];

export default function Gallery() {
  return (
    <section id="galeria" className="gallery">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Momentos Dulces</span>
          <h2 className="section-title">Galería de Sensaciones</h2>
          <p className="section-desc">
            Un vistazo a los detalles artísticos y a la pasión que vertemos en cada preparación para endulzar tu vida.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 100}>
              <div className="gallery-item">
                <img src={item.img} alt={item.title} className="gallery-img" />
                <div className="gallery-overlay">
                  <span className="gallery-tag">{item.tag}</span>
                  <h4 className="gallery-title">{item.title}</h4>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
