import { useEffect, useRef } from 'react'

export function Services() {
  const cardsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    cardsRef.current.forEach(card => {
      const handleMouseMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        const rotateX = (y - centerY) / centerY * -5
        const rotateY = (x - centerX) / centerX * 5
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`

        const glow = card.querySelector('.service-card-glow') as HTMLElement
        if (glow) {
          glow.style.setProperty('--mouse-x', (x / rect.width * 100) + '%')
          glow.style.setProperty('--mouse-y', (y / rect.height * 100) + '%')
        }
      }

      const handleMouseLeave = () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)'
      }

      card.addEventListener('mousemove', handleMouseMove)
      card.addEventListener('mouseleave', handleMouseLeave)

      return () => {
        card.removeEventListener('mousemove', handleMouseMove)
        card.removeEventListener('mouseleave', handleMouseLeave)
      }
    })
  }, [])

  const services = [
    {
      key: 'litigation',
      title: 'Litígios',
      desc: 'Representação em processos judiciais com excelência e dedicação.',
      img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=500&h=700&fit=crop&auto=format&q=80',
    },
    {
      key: 'realestate',
      title: 'Direito Imobiliário',
      desc: 'Transações e contratos imobiliários seguros.',
      img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&h=700&fit=crop&auto=format&q=80',
    },
    {
      key: 'business',
      title: 'Direito Empresarial',
      desc: 'Consultoria para empresas de todos os portes.',
      img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&h=700&fit=crop&auto=format&q=80',
    },
    {
      key: 'immigration',
      title: 'Imigração',
      desc: 'Vistos, residência e cidadania.',
      img: 'https://images.unsplash.com/photo-1450101499163-c8848e968838?w=500&h=700&fit=crop&auto=format&q=80',
    },
  ]

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-header reveal">
          <div className="section-header" style={{ justifyContent: 'center' }}>
            <span className="section-label" data-i18n="services.label">Serviço</span>
          </div>
          <h2 data-i18n="services.title">Nossos Serviços</h2>
          <p data-i18n="services.subtitle">Descubra nossa ampla gama de serviços profissionais.</p>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <div
              key={service.key}
              className={`service-card reveal delay-${i + 1}`}
              ref={el => { if (el) cardsRef.current[i] = el }}
            >
              <div className="service-card-glow" />
              <div className="service-card-bg" />
              <div className="service-card-image">
                <img src={service.img} alt={service.title} loading="lazy" />
              </div>
              <div className="service-card-content">
                <h4 data-i18n={`services.${service.key}`}>{service.title}</h4>
                <p data-i18n={`services.${service.key}.desc`}>{service.desc}</p>
              </div>
              <div className="service-card-arrow">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        <div className="services-tabs reveal">
          <button className="services-tab active" data-i18n="services.business">Empresarial</button>
          <button className="services-tab" data-i18n="services.individual">Pessoa Física</button>
        </div>
      </div>
    </section>
  )
}
