import { useEffect, useState } from 'react'

export function Loader() {
  const [hidden, setHidden] = useState(false)
  const [counter, setCounter] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter(prev => {
        const next = prev + Math.floor(Math.random() * 8) + 1
        return next >= 100 ? 100 : next
      })
    }, 40)

    const timer = setTimeout(() => {
      setHidden(true)
    }, 2800)

    return () => {
      clearInterval(interval)
      clearTimeout(timer)
    }
  }, [])

  const chars = 'OLIVEIRA'.split('')

  return (
    <div className={`loader ${hidden ? 'hidden' : ''}`}>
      <div className="loader-logo-wrap">
        <div className="loader-logo">
          {chars.map((char, i) => (
            <span
              key={i}
              className="char"
              style={{ animationDelay: `${0.3 + i * 0.08}s` }}
            >
              {char}
            </span>
          ))}
        </div>
      </div>
      <div className="loader-line" />
      <div className="loader-counter">{counter}%</div>
    </div>
  )
}
