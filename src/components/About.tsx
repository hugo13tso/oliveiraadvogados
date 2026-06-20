export function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image reveal-left">
            <div className="about-photo-wrap img-reveal">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&h=750&fit=crop&auto=format&q=80"
                alt="Advogado profissional"
                loading="lazy"
              />
              <div className="about-photo-overlay" />
              <span className="about-photo-label">Since 2010</span>
            </div>
            <div className="about-badge">
              <div className="about-badge-number">15+</div>
              <div className="about-badge-text" data-i18n="about.years">Anos</div>
            </div>
          </div>

          <div className="about-content reveal-right">
            <div className="section-header">
              <span className="section-label" data-i18n="about.label">Sobre</span>
            </div>
            <h2 data-i18n="about.title">Sobre Nós</h2>
            <p data-i18n="about.p1">
              A Oliveira Advogados é um escritório de advocacia respeitável e dinâmico dedicado a fornecer aconselhamento jurídico excepcional e compassivo em todas as questões de litígios.
            </p>
            <p data-i18n="about.p2">
              Com compromisso com caráter, <span className="highlight">sabedoria e honestidade</span>, estabelecemo-nos como um parceiro confiável na comunidade jurídica.
            </p>

            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number counter-value" data-count="15">0</div>
                <div className="stat-label" data-i18n="about.years">Anos</div>
              </div>
              <div className="stat-item">
                <div className="stat-number counter-value" data-count="500">0</div>
                <div className="stat-label" data-i18n="about.clients">Clientes</div>
              </div>
              <div className="stat-item">
                <div className="stat-number counter-value" data-count="98">0</div>
                <div className="stat-label" data-i18n="about.success">Sucesso %</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
