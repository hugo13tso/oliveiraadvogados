import { useEffect, useState, useRef, useCallback } from 'react'
import { Loader } from '@/components/Loader'
import { Cursor } from '@/components/Cursor'
import { Navbar } from '@/components/Navbar'
import { Sidebar } from '@/components/Sidebar'
import { Hero } from '@/components/Hero'
import { Marquee } from '@/components/Marquee'
import { About } from '@/components/About'
import { Services } from '@/components/Services'
import { Process } from '@/components/Process'
import { FAQ } from '@/components/FAQ'
import { Testimonials } from '@/components/Testimonials'
import { Gallery } from '@/components/Gallery'
import { Blog } from '@/components/Blog'
import { Booking } from '@/components/Booking'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { translations } from '@/lib/translations'

export default function Index() {
  const [loaded, setLoaded] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [lang, setLang] = useState<'pt' | 'en' | 'es'>('pt')

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const h = document.documentElement
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100
      setScrollProgress(pct)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Loader
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2800)
    return () => clearTimeout(timer)
  }, [])

  // Scroll reveal
  useEffect(() => {
    const revealElements = () => {
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .img-reveal').forEach(el => {
        const top = el.getBoundingClientRect().top
        if (top < window.innerHeight - 80) el.classList.add('active')
      })
    }
    window.addEventListener('scroll', revealElements)
    window.addEventListener('load', revealElements)
    revealElements()
    return () => {
      window.removeEventListener('scroll', revealElements)
      window.removeEventListener('load', revealElements)
    }
  }, [])

  // Counter animation
  useEffect(() => {
    let animated = false
    const animateCounters = () => {
      if (animated) return
      const aboutSection = document.getElementById('about')
      if (!aboutSection) return
      if (aboutSection.getBoundingClientRect().top < window.innerHeight - 200) {
        animated = true
        document.querySelectorAll('.stat-number').forEach(counter => {
          const el = counter as HTMLElement
          const target = parseInt(el.dataset.count || '0')
          const duration = 2000
          const start = performance.now()
          const update = (currentTime: number) => {
            const progress = Math.min((currentTime - start) / duration, 1)
            const easeOut = 1 - Math.pow(1 - progress, 3)
            el.textContent = String(Math.floor(target * easeOut))
            if (progress < 1) requestAnimationFrame(update)
            else el.textContent = target + '+'
          }
          requestAnimationFrame(update)
        })
      }
    }
    window.addEventListener('scroll', animateCounters)
    return () => window.removeEventListener('scroll', animateCounters)
  }, [])

  // Parallax shapes
  useEffect(() => {
    const handleScroll = () => {
      const sy = window.scrollY
      document.querySelectorAll('.parallax-shape').forEach(s => {
        const el = s as HTMLElement
        el.style.transform = `translateY(${sy * parseFloat(el.dataset.speed || '0')}px)`
      })
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Sidebar navigation
  useEffect(() => {
    const handleScroll = () => {
      let current = ''
      document.querySelectorAll('section[id]').forEach(section => {
        const sec = section as HTMLElement
        if (window.scrollY >= sec.offsetTop - 300) {
          current = sec.getAttribute('id') || ''
        }
      })
      document.querySelectorAll('.sidebar-icon').forEach(icon => {
        const el = icon as HTMLElement
        el.classList.toggle('active', el.dataset.section === current)
      })
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Navbar scroll
  useEffect(() => {
    const handleScroll = () => {
      document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLangChange = useCallback((newLang: 'pt' | 'en' | 'es') => {
    setLang(newLang)
    document.documentElement.lang = newLang === 'pt' ? 'pt-BR' : newLang
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n')
      if (key && translations[newLang]?.[key]) {
        el.textContent = translations[newLang][key]
      }
    })
  }, [])

  return (
    <>
      <Loader />
      <Cursor />
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <div className="noise-overlay" />
      <Sidebar />
      <Navbar lang={lang} onLangChange={handleLangChange} />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Process />
      <FAQ />
      <Testimonials />
      <Gallery />
      <Blog />
      <Booking />
      <Contact />
      <Footer />
    </>
  )
}
