import React from 'react';
import ScrollReveal from './ScrollReveal';
import { ArrowUpRight } from 'lucide-react';
import cakeRedFruits from '../assets/cake_red_fruits.png';
import macaronsImg from '../assets/macarons.png';
import eclairImg from '../assets/eclair.png';
import cheesecakeImg from '../assets/cheesecake.png';

const PRODUCTS = [
  {
    id: 1,
    title: 'Torta de Frutos Rojos',
    desc: 'Bizcocho húmedo de vainilla, relleno con crema de mascarpone y una generosa selección de frambuesas, moras y fresas frescas.',
    price: '$34.50',
    category: 'Torta de Autor',
    img: cakeRedFruits,
  },
  {
    id: 2,
    title: 'Macarons Artesanales',
    desc: 'Delicados bocados de almendra con exterior crujiente e interior cremoso, sabores de ganache de frambuesa, vainilla y pistacho.',
    price: '$18.00',
    category: 'Clásico Francés',
    img: macaronsImg,
  },
  {
    id: 3,
    title: 'Éclair de Chocolate',
    desc: 'Fina masa choux rellena de crema pastelera de cacao belga de origen único, decorada con glaseado brillante y oro comestible.',
    price: '$12.50',
    category: 'Especialidad',
    img: eclairImg,
  },
  {
    id: 4,
    title: 'Cheesecake de Vainilla',
    desc: 'Base crujiente de galleta artesanal, cuerpo de crema horneado a baja temperatura con vaina de vainilla real de Madagascar.',
    price: '$24.00',
    category: 'Favorito',
    img: cheesecakeImg,
  },
];

export default function Specialties() {
  return (
    <section id="especialidades" className="specialties">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Nuestras Creaciones</span>
          <h2 className="section-title">Especialidades Exclusivas</h2>
          <p className="section-desc">
            Cada postre es una obra de arte diseñada minuciosamente para deleitar tus sentidos y elevar tus momentos más dulces.
          </p>
        </div>

        <div className="specialties-grid">
          {PRODUCTS.map((prod, index) => (
            <ScrollReveal key={prod.id} delay={index * 150}>
              <div className="specialty-card glass-card gold-border-glow">
                <div className="specialty-img-container">
                  <span className="specialty-badge">{prod.category}</span>
                  <img src={prod.img} alt={prod.title} className="specialty-img" />
                </div>
                <div className="specialty-content">
                  <h3 className="specialty-title">{prod.title}</h3>
                  <p className="specialty-desc">{prod.desc}</p>
                  <div className="specialty-footer">
                    <span className="specialty-price">{prod.price}</span>
                    <a href="#contacto" className="specialty-btn">
                      Pedir ahora <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
