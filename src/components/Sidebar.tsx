export function Sidebar() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="floating-sidebar" id="floatingSidebar">
      <div className="sidebar-icon active" data-section="home" onClick={() => scrollToSection('home')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        </svg>
        <span className="tooltip" data-i18n="nav.home">Início</span>
      </div>
      <div className="sidebar-indicator" />

      <div className="sidebar-icon" data-section="about" onClick={() => scrollToSection('about')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
        <span className="tooltip" data-i18n="nav.about">Sobre</span>
      </div>
      <div className="sidebar-indicator" />

      <div className="sidebar-icon" data-section="services" onClick={() => scrollToSection('services')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="21" x2="9" y2="9" />
        </svg>
        <span className="tooltip" data-i18n="nav.services">Serviços</span>
      </div>
      <div className="sidebar-indicator" />

      <div className="sidebar-icon" data-section="process" onClick={() => scrollToSection('process')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
        <span className="tooltip" data-i18n="nav.process">Processo</span>
      </div>
      <div className="sidebar-indicator" />

      <div className="sidebar-icon" data-section="faq" onClick={() => scrollToSection('faq')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
        <span className="tooltip" data-i18n="nav.faq">FAQ</span>
      </div>
      <div className="sidebar-indicator" />

      <div className="sidebar-icon" data-section="testimonials" onClick={() => scrollToSection('testimonials')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
        <span className="tooltip" data-i18n="nav.testimonials">Depoimentos</span>
      </div>
      <div className="sidebar-indicator" />

      <div className="sidebar-icon" data-section="contact" onClick={() => scrollToSection('contact')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
        <span className="tooltip" data-i18n="nav.contact">Contato</span>
      </div>
    </div>
  )
}
