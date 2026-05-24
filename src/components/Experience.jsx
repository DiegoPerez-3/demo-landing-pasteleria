import React from 'react';
import ScrollReveal from './ScrollReveal';
import { Sparkles, ChefHat, Gift } from 'lucide-react';
import galleryBaking from '../assets/gallery_baking.png';
import galleryInterior from '../assets/gallery_interior.png';

export default function Experience() {
  return (
    <section id="experiencia" className="experience">
      <div className="container">
        <div className="experience-grid">
          <div className="experience-content">
            <ScrollReveal delay={100}>
              <span className="section-subtitle">Nuestra Filosofía</span>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <h2 className="experience-title">Una Experiencia Dulce y Sofisticada</h2>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <p className="experience-text">
                En Dulce Aurora entendemos la repostería como un arte efímero que une sabor, técnica y estética. Cada una de nuestras creaciones se elabora a mano en nuestro taller boutique, cuidando hasta el más mínimo detalle para ofrecerte un momento inolvidable.
              </p>
            </ScrollReveal>

            <div className="experience-highlights">
              <ScrollReveal delay={350}>
                <div className="highlight-item">
                  <div className="highlight-icon-wrapper">
                    <Sparkles size={24} />
                  </div>
                  <div>
                    <h4 className="highlight-title">Ingredientes Seleccionados</h4>
                    <p className="highlight-desc">
                      Trabajamos únicamente con chocolates belgas de origen, vainilla natural en rama de Madagascar y frutas orgánicas frescas recolectadas localmente.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={450}>
                <div className="highlight-item">
                  <div className="highlight-icon-wrapper">
                    <ChefHat size={24} />
                  </div>
                  <div>
                    <h4 className="highlight-title">Recetas Artesanales</h4>
                    <p className="highlight-desc">
                      Inspirados en las técnicas clásicas francesas con un enfoque contemporáneo, amasamos y horneamos a diario con paciencia y devoción.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={550}>
                <div className="highlight-item">
                  <div className="highlight-icon-wrapper">
                    <Gift size={24} />
                  </div>
                  <div>
                    <h4 className="highlight-title">Presentación Premium</h4>
                    <p className="highlight-desc">
                      Cada dulce es empacado en un packaging de diseño delicado, ideal para regalar o para convertir un día cualquiera en una celebración de lujo.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          <div className="experience-visual">
            <div className="experience-img-collage">
              <img 
                src={galleryBaking} 
                alt="Preparación artesanal de repostería" 
                className="collage-img-1"
              />
              <img 
                src={galleryInterior} 
                alt="Boutique Dulce Aurora" 
                className="collage-img-2"
              />
              <div className="collage-badge">
                Boutique Fina
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
