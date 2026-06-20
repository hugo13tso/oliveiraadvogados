import { useEffect, useRef } from 'react'

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      heroRef.current?.classList.add('loaded')
    }, 2800)

    const handleScroll = () => {
      const heroImg = document.querySelector('.hero-image') as HTMLElement
      if (heroImg && window.scrollY < window.innerHeight) {
        heroImg.style.transform = `scale(${1 + window.scrollY * 0.0002}) translateY(${window.scrollY * 0.3}px)`
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-bg">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&h=1080&fit=crop&auto=format&q=80"
          alt="Escritório de advocacia"
        />
        <div className="hero-overlay" />
        <div className="hero-gradient-1" />
        <div className="hero-gradient-2" />
        <div className="hero-grid" />
      </div>

      <div className="hero-content">
        <div className="hero-label">
          <span data-i18n="hero.label">Início</span>
        </div>
        <h1>
          <span className="line">
            <span className="line-inner" data-i18n="hero.title1">Oliveira</span>
          </span>
          <span className="line">
            <span className="line-inner" data-i18n="hero.title2"><em>Advogados</em></span>
          </span>
        </h1>
        <p className="hero-subtitle" data-i18n="hero.subtitle">
          Escritório de advocacia dedicado a fornecer aconselhamento jurídico excepcional e compassivo.
        </p>
        <div className="hero-cta">
          <a href="#services" className="btn btn-gold btn-magnetic" data-i18n="hero.explore">Explorar</a>
          <a href="#booking" className="btn btn-magnetic" data-i18n="hero.consult">Consultoria</a>
        </div>
      </div>

      <div className="hero-scroll">
        <span data-i18n="hero.scroll">Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
