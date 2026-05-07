import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Stats.css'

const stats = [
  { end: 500, suffix: '+', label: 'Events Delivered', icon: '🎪' },
  { end: 50, suffix: 'K+', label: 'Guests Entertained', icon: '🎉' },
  { end: 35, suffix: '+', label: 'Countries Reached', icon: '🌍' },
  { end: 98, suffix: '%', label: 'Client Satisfaction', icon: '⭐' },
]

function AnimatedCounter({ end, suffix, triggered }) {
  const [count, setCount] = useState(0)
  const ref = useRef({ frame: 0 })

  useEffect(() => {
    if (!triggered) return
    const duration = 2000
    const startTime = performance.now()

    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(eased * end))
      if (progress < 1) {
        ref.current.frame = requestAnimationFrame(animate)
      }
    }

    ref.current.frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(ref.current.frame)
  }, [triggered, end])

  return <span>{count}{suffix}</span>
}

export default function Stats() {
  const sectionRef = useRef(null)
  const [triggered, setTriggered] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        onEnter: () => setTriggered(true),
        once: true,
      })

      gsap.from('.stat-card', {
        opacity: 0,
        y: 40,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stats__grid',
          start: 'top 80%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="stats section" ref={sectionRef}>
      <div className="stats__bg-text" aria-hidden="true">EVENTA</div>
      <div className="container">
        <div className="stats__grid">
          {stats.map((stat, i) => (
            <div className="stat-card glass-card" key={i}>
              <span className="stat-card__icon">{stat.icon}</span>
              <span className="stat-card__number gradient-text">
                <AnimatedCounter end={stat.end} suffix={stat.suffix} triggered={triggered} />
              </span>
              <span className="stat-card__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
