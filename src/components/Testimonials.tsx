import { useState, useEffect, useCallback } from 'react'

interface Testimonial {
  name: string
  img: string
  textKey: string
  text: string
}

export function Testimonials() {
  const [current, setCurrent] = useState(0)

  const testimonials: Testimonial[] = [
    {
      name: 'Maria Santos',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&auto=format',
      textKey: 'testimonials.t1',
      text: '"Trabalhar com a Oliveira Advogados foi verdadeiramente uma experiência notável. A equipe demonstrou profissionalismo e dedicação excepcionais."',
    },
    {
      name: 'João Silva',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&auto=format',
      textKey: 'testimonials.t2',
      text: '"Excelente atendimento! O escritório cuidou do meu caso com muita profissionalidade e consegui uma indenização justa."',
    },
    {
      name: 'Ana Costa',
      img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&auto=format',
      textKey: 'testimonials.t3',
      text: '"A equipe me ajudou em cada etapa do divórcio. Muito atenciosos e competentes. Recomendo!"',
    },
    {
      name: 'Pedro Oliveira',
      img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&auto=format',
      textKey: 'testimonials.t4',
      text: '"Profissionais excepcionais que realmente lutam pelo cliente. Conseguiram minha absolvição."',
    },
  ]

  const next = useCallback(() => {
    setCurrent(prev => (prev + 1) % testimonials.length)
  }, [testimonials.length])

  const prev = useCallback(() => {
    setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length)
  }, [testimonials.length])

  useEffect(() => {
    const interval = setInterval(next, 6000)
    return () => clearInterval(interval)
  }, [next])

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="testimonials-header reveal">
          <div className="section-header" style={{ justifyContent: 'center' }}>
            <span className="section-label" data-i18n="testimonials.label">Depoimento</span>
          </div>
          <h2 data-i18n="testimonials.title">Depoimentos</h2>
          <p data-i18n="testimonials.subtitle">Experiências que mudam vidas. Descubra o que nossos clientes têm a dizer.</p>
        </div>

        <div className="testimonials-slider reveal-scale">
          {testimonials.map((t, i) => (
            <div key={i} className={`testimonial-slide ${i === current ? 'active' : ''}`}>
              <div className="testimonial-card">
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <img src={t.img} alt={t.name} />
                  </div>
                  <div className="testimonial-info">
                    <h4>{t.name}</h4>
                    <span data-i18n="testimonials.client">Cliente</span>
                  </div>
                  <div className="testimonial-stars">★★★★★</div>
                </div>
                <p className="testimonial-text" data-i18n={t.textKey}>{t.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="testimonial-nav reveal">
          <button className="testimonial-arrow" onClick={prev}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="testimonial-dots">
            {testimonials.map((_, i) => (
              <div
                key={i}
                className={`testimonial-dot ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
          <button className="testimonial-arrow" onClick={next}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
