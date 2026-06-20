import { useEffect, useRef } from 'react'

export function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const posRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    const animate = () => {
      posRef.current.x += (mouseRef.current.x - posRef.current.x) * 0.12
      posRef.current.y += (mouseRef.current.y - posRef.current.y) * 0.12

      if (cursorRef.current) {
        cursorRef.current.style.left = posRef.current.x + 'px'
        cursorRef.current.style.top = posRef.current.y + 'px'
      }
      if (dotRef.current) {
        dotRef.current.style.left = mouseRef.current.x + 'px'
        dotRef.current.style.top = mouseRef.current.y + 'px'
      }
      requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', handleMouseMove)
    const frameId = requestAnimationFrame(animate)

    const interactiveElements = document.querySelectorAll('a, button, .service-card, .sidebar-icon, .faq-question, .gallery-item')
    const addActive = () => cursorRef.current?.classList.add('active')
    const removeActive = () => cursorRef.current?.classList.remove('active', 'hover-link')
    const addHoverLink = () => cursorRef.current?.classList.add('hover-link')

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', addActive)
      el.addEventListener('mouseleave', removeActive)
      if (el.tagName === 'A') el.addEventListener('mouseenter', addHoverLink)
    })

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(frameId)
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', addActive)
        el.removeEventListener('mouseleave', removeActive)
      })
    }
  }, [])

  return (
    <>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-dot" ref={dotRef} />
    </>
  )
}
