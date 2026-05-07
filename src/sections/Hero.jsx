import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import HeroScene from '../components/HeroScene'
import './Hero.css'

export default function Hero() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)
  const badgeRef = useRef(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.from(badgeRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.3,
      })
        .from(headingRef.current.children, {
          opacity: 0,
          y: 80,
          duration: 1.2,
          stagger: 0.15,
        }, '-=0.4')
        .from(subRef.current, {
          opacity: 0,
          y: 30,
          duration: 0.8,
        }, '-=0.6')
        .from(ctaRef.current.children, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.1,
        }, '-=0.4')
        .from(scrollRef.current, {
          opacity: 0,
          duration: 0.6,
        }, '-=0.2')

      // Parallax on scroll
      gsap.to(headingRef.current, {
        yPercent: -20,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" ref={sectionRef} id="hero">
      <video className="hero__video-bg" autoPlay muted loop playsInline>
        <source src="https://cdn.pixabay.com/video/2020/05/26/40141-424846743_large.mp4" type="video/mp4" />
      </video>
      <div className="hero__video-overlay" />

      <HeroScene />

      <div className="hero__overlay" />

      <div className="hero__content container">
        <div className="hero__badge" ref={badgeRef}>
          <span className="hero__badge-dot" />
          <span>Premium Kerala Wedding Experiences</span>
        </div>

        <h1 className="hero__heading heading-display" ref={headingRef}>
          <span className="hero__heading-line">
            Crafting
          </span>
          <span className="hero__heading-line">
            <em className="gradient-text">Timeless</em>
          </span>
          <span className="hero__heading-line">
            Traditions
          </span>
        </h1>

        <p className="hero__sub text-body" ref={subRef}>
          From intimate backwater ceremonies to grand mandapam celebrations in Kochi, we transform your dream wedding into an unforgettable experience steeped in Kerala's rich heritage.
        </p>

        <div className="hero__cta" ref={ctaRef}>
          <a href="#events" className="btn-primary">
            <span>Explore Packages</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'relative', zIndex: 1 }}>
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
          <a href="#about" className="btn-outline">
            <span>Our Story</span>
          </a>
        </div>
      </div>

      <div className="hero__scroll" ref={scrollRef}>
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>

      <div className="hero__gradient-orb hero__gradient-orb--1" />
      <div className="hero__gradient-orb hero__gradient-orb--2" />
    </section>
  )
}
