export function Gallery() {
  const items = [
    {
      img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&auto=format&q=80',
      label: 'Recepção',
    },
    {
      img: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop&auto=format&q=80',
      label: 'Sala de Reunião',
    },
    {
      img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=300&fit=crop&auto=format&q=80',
      label: 'Equipe',
    },
    {
      img: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=400&h=300&fit=crop&auto=format&q=80',
      label: 'Biblioteca',
    },
    {
      img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop&auto=format&q=80',
      label: 'Fachada',
    },
  ]

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="services-header reveal">
          <div className="section-header" style={{ justifyContent: 'center' }}>
            <span className="section-label">Galeria</span>
          </div>
          <h2>Nosso Escritório</h2>
          <p>Conheça nossas instalações e a equipe que faz a diferença.</p>
        </div>

        <div className="gallery-grid">
          {items.map((item, i) => (
            <div key={i} className={`gallery-item img-reveal reveal delay-${i + 1}`}>
              <img src={item.img} alt={item.label} loading="lazy" />
              <span className="gallery-item-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
