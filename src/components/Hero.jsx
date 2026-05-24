import React from 'react';
import ScrollReveal from './ScrollReveal';
import heroCake from '../assets/hero_cake.png';

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <ScrollReveal delay={100}>
              <span className="hero-subtitle">Alta Repostería Boutique</span>
            </ScrollReveal>
            
            <ScrollReveal delay={200}>
              <h1 className="hero-title">
                Donde cada bocado <span className="gold-text">cuenta una historia</span>
              </h1>
            </ScrollReveal>
            
            <ScrollReveal delay={300}>
              <p className="hero-desc">
                Creaciones de autor que despiertan tus sentidos. Disfruta de la repostería fina francesa y de vanguardia, elaborada con ingredientes seleccionados de todo el mundo y un diseño puramente sofisticado.
              </p>
            </ScrollReveal>
            
            <ScrollReveal delay={400}>
              <div className="hero-buttons">
                <a href="#especialidades" className="btn-primary">
                  Ver especialidades
                </a>
                <a href="#contacto" className="btn-secondary">
                  Reservar mesa
                </a>
              </div>
            </ScrollReveal>
          </div>

          <div className="hero-image-wrapper">
            <div className="hero-circle-bg"></div>
            
            <ScrollReveal delay={250}>
              <img 
                src={heroCake} 
                alt="Pastelería Premium Dulce Aurora" 
                className="hero-image"
              />
            </ScrollReveal>

            {/* Floating decorative elements */}
            <div className="hero-floating-element hero-macaron-1 animate-float-1">🧁</div>
            <div className="hero-floating-element hero-macaron-2 animate-float-2">🍒</div>
            <div className="hero-floating-element hero-cherry animate-float-3">✨</div>
            <div className="hero-floating-element hero-leaf animate-float-1">🍃</div>
            <div className="hero-floating-element hero-sparkle animate-sparkle">🌸</div>
          </div>
        </div>
      </div>
    </section>
  );
}
