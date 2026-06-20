import { useState } from 'react'

interface NavbarProps {
  lang: 'pt' | 'en' | 'es'
  onLangChange: (lang: 'pt' | 'en' | 'es') => void
}

export function Navbar({ lang, onLangChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const scrollToSection = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  const flags: Record<string, string> = {
    pt: 'https://flagcdn.com/w20/br.png',
    en: 'https://flagcdn.com/w20/us.png',
    es: 'https://flagcdn.com/w20/es.png',
  }

  const langNames: Record<string, string> = {
    pt: 'Português',
    en: 'English',
    es: 'Español',
  }

  return (
    <>
      <nav className="navbar" id="navbar">
        <div className="navbar-left">
          <div className="lang-selector">
            <img src={flags[lang]} alt={lang.toUpperCase()} id="currentFlag" />
            <span id="currentLang">{langNames[lang]}</span>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6" />
            </svg>
            <div className="lang-dropdown">
              <div className="lang-option" onClick={() => onLangChange('pt')}>
                <img src="https://flagcdn.com/w20/br.png" alt="PT-BR" />
                <span>Português</span>
              </div>
              <div className="lang-option" onClick={() => onLangChange('en')}>
                <img src="https://flagcdn.com/w20/us.png" alt="EN" />
                <span>English</span>
              </div>
              <div className="lang-option" onClick={() => onLangChange('es')}>
                <img src="https://flagcdn.com/w20/es.png" alt="ES" />
                <span>Español</span>
              </div>
            </div>
          </div>
          <ul className="navbar-menu">
            <li><a href="#home" data-i18n="nav.home">Início</a></li>
            <li><a href="#about" data-i18n="nav.about">Sobre</a></li>
            <li><a href="#services" data-i18n="nav.services">Serviços</a></li>
            <li><a href="#process" data-i18n="nav.process">Processo</a></li>
          </ul>
        </div>

        <a href="#home" className="navbar-logo" onClick={(e) => { e.preventDefault(); scrollToSection('#home') }}>
          <div className="logo-text">OLIVEIRA</div>
        </a>

        <div className="navbar-right">
          <ul className="navbar-menu">
            <li><a href="#faq" data-i18n="nav.faq">FAQ</a></li>
            <li><a href="#testimonials" data-i18n="nav.testimonials">Depoimentos</a></li>
            <li><a href="#contact" data-i18n="nav.contact">Contato</a></li>
          </ul>
          <button className="btn-signin btn-magnetic" onClick={() => scrollToSection('#booking')}>
            <span data-i18n="nav.signin">Agendar</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </button>
          <div className={`hamburger ${mobileOpen ? 'active' : ''}`} onClick={() => setMobileOpen(!mobileOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu ${mobileOpen ? 'active' : ''}`}>
        <a href="#home" onClick={() => setMobileOpen(false)} data-i18n="nav.home">Início</a>
        <a href="#about" onClick={() => setMobileOpen(false)} data-i18n="nav.about">Sobre</a>
        <a href="#services" onClick={() => setMobileOpen(false)} data-i18n="nav.services">Serviços</a>
        <a href="#process" onClick={() => setMobileOpen(false)} data-i18n="nav.process">Processo</a>
        <a href="#faq" onClick={() => setMobileOpen(false)} data-i18n="nav.faq">FAQ</a>
        <a href="#testimonials" onClick={() => setMobileOpen(false)} data-i18n="nav.testimonials">Depoimentos</a>
        <a href="#booking" onClick={() => setMobileOpen(false)} data-i18n="nav.signin">Agendar</a>
        <a href="#contact" onClick={() => setMobileOpen(false)} data-i18n="nav.contact">Contato</a>
        <div className="mobile-lang">
          <button className={`mobile-lang-btn ${lang === 'pt' ? 'active' : ''}`} onClick={() => { onLangChange('pt'); setMobileOpen(false) }}>
            <img src="https://flagcdn.com/w20/br.png" alt="PT-BR" />
          </button>
          <button className={`mobile-lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => { onLangChange('en'); setMobileOpen(false) }}>
            <img src="https://flagcdn.com/w20/us.png" alt="EN" />
          </button>
          <button className={`mobile-lang-btn ${lang === 'es' ? 'active' : ''}`} onClick={() => { onLangChange('es'); setMobileOpen(false) }}>
            <img src="https://flagcdn.com/w20/es.png" alt="ES" />
          </button>
        </div>
      </div>
    </>
  )
}
