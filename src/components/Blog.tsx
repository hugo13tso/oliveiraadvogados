export function Blog() {
  const posts = [
    {
      tagKey: 'blog.tag1',
      tag: 'Direito Trabalhista',
      date: '15 Jun 2026',
      titleKey: 'blog.post1.title',
      title: 'Novas Reformas Trabalhistas: O Que Mudou em 2026',
      excerptKey: 'blog.post1.excerpt',
      excerpt: 'Entenda as principais alterações na legislação trabalhista e como elas afetam empresas e trabalhadores.',
      img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop&auto=format&q=80',
    },
    {
      tagKey: 'blog.tag2',
      tag: 'Direito Digital',
      date: '10 Jun 2026',
      titleKey: 'blog.post2.title',
      title: 'Proteção de Dados: LGPD e Seus Impactos',
      excerptKey: 'blog.post2.excerpt',
      excerpt: 'Conheça suas obrigações com a Lei Geral de Proteção de Dados e evite multas desnecessárias.',
      img: 'https://images.unsplash.com/photo-1450101499163-c8848e968838?w=600&h=400&fit=crop&auto=format&q=80',
    },
    {
      tagKey: 'blog.tag3',
      tag: 'Patrimonial',
      date: '05 Jun 2026',
      titleKey: 'blog.post3.title',
      title: 'Planejamento Patrimonial: Proteja Seu Futuro',
      excerptKey: 'blog.post3.excerpt',
      excerpt: 'Descubra estratégias eficazes para proteção do seu patrimônio e planejamento sucessório.',
      img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&h=400&fit=crop&auto=format&q=80',
    },
  ]

  return (
    <section className="blog" id="blog">
      <div className="container">
        <div className="services-header reveal">
          <div className="section-header" style={{ justifyContent: 'center' }}>
            <span className="section-label" data-i18n="blog.label">Blog</span>
          </div>
          <h2 data-i18n="blog.title">Últimas Notícias</h2>
          <p data-i18n="blog.subtitle">Mantenha-se atualizado com nossos artigos e novidades jurídicas.</p>
        </div>

        <div className="blog-grid">
          {posts.map((post, i) => (
            <div key={i} className={`blog-card reveal delay-${i + 1}`}>
              <div className="blog-card-image">
                <img src={post.img} alt={post.title} loading="lazy" />
              </div>
              <div className="blog-card-content">
                <div className="blog-card-meta">
                  <span className="blog-tag" data-i18n={post.tagKey}>{post.tag}</span>
                  <span className="blog-date">{post.date}</span>
                </div>
                <h4 data-i18n={post.titleKey}>{post.title}</h4>
                <p data-i18n={post.excerptKey}>{post.excerpt}</p>
                <a href="#" className="blog-link" data-i18n="blog.readmore">Ler mais →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
