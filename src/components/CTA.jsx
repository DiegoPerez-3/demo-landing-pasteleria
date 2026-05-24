import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { Calendar, Compass } from 'lucide-react';

export default function CTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Realizar un Pedido', // 'Realizar un Pedido', 'Reservar una Mesa', 'Consulta para Evento'
    details: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setIsSubmitted(true);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contacto" className="cta">
      <div className="container cta-container">
        <div className="cta-info">
          <ScrollReveal delay={100}>
            <span className="section-subtitle" style={{ color: 'hsl(36, 45%, 65%)' }}>Haz tu solicitud</span>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <h2 className="cta-title">¿Listo para endulzar tu momento?</h2>
          </ScrollReveal>
          
          <ScrollReveal delay={300}>
            <p className="cta-text">
              Ya sea para reservar una mesa en nuestro exclusivo salón boutique o para encargar una torta personalizada para tu evento especial, estamos listos para atenderte. Completa el formulario y nos pondremos en contacto contigo a la brevedad.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginTop: '30px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Compass style={{ color: 'hsl(36, 45%, 65%)' }} size={24} />
                <div>
                  <h5 style={{ color: 'white', fontWeight: 600 }}>Atención Inmediata</h5>
                  <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>Respuesta en menos de 2 horas</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Calendar style={{ color: 'hsl(36, 45%, 65%)' }} size={24} />
                <div>
                  <h5 style={{ color: 'white', fontWeight: 600 }}>Eventos Privados</h5>
                  <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>Diseño de mesa dulce a medida</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={300}>
          <div className="cta-card">
            {!isSubmitted ? (
              <>
                <h3 className="cta-card-title">Reserva o Pedido</h3>
                <form className="cta-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Nombre</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Tu nombre completo"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Correo Electrónico</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="ejemplo@correo.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="service">¿Qué deseas hacer?</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="form-input"
                    >
                      <option value="Realizar un Pedido">Realizar un Pedido</option>
                      <option value="Reservar una Mesa">Reservar una Mesa</option>
                      <option value="Consulta para Evento">Consulta para Evento</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="details">Detalles adicionales</label>
                    <textarea
                      id="details"
                      name="details"
                      rows="3"
                      placeholder="Fecha de reserva, sabores preferidos, o requerimientos especiales..."
                      value={formData.details}
                      onChange={handleChange}
                      className="form-input"
                      style={{ resize: 'none' }}
                    />
                  </div>

                  <button type="submit" className="cta-btn-submit">
                    Enviar Solicitud
                  </button>
                </form>
              </>
            ) : (
              <div className="cta-success-msg">
                <div style={{ fontSize: '3.5rem', marginBottom: '15px' }}>✨</div>
                <h3 style={{ fontSize: '1.6rem', marginBottom: '10px' }}>¡Solicitud Recibida!</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'rgba(255,255,255,0.8)' }}>
                  Gracias, <strong>{formData.name}</strong>. Hemos registrado tu solicitud para <strong>{formData.service}</strong>. Nos comunicaremos a <strong>{formData.email}</strong> a la brevedad para finalizar los detalles.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)} 
                  className="btn-secondary" 
                  style={{ color: 'white', borderColor: 'white', marginTop: '20px', padding: '8px 20px', fontSize: '0.8rem' }}
                >
                  Volver a enviar
                </button>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
