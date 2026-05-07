import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Testimonials.css'

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'CEO, LuminaTech',
    text: 'EVENTA exceeded every expectation for our annual gala. The attention to detail was extraordinary — from the custom lighting design to the seamless guest experience. Our team is still talking about it months later.',
    rating: 5,
  },
  {
    name: 'James Rodriguez',
    role: 'Festival Director',
    text: 'Working with EVENTA on our 25,000-person music festival was a game-changer. Their logistics expertise and creative vision transformed an empty beach into a world-class venue. Pure magic.',
    rating: 5,
  },
  {
    name: 'Emily & David Chen',
    role: 'Wedding Clients',
    text: 'Our vineyard wedding was the most beautiful day of our lives, and it was all thanks to the EVENTA team. They captured our vision perfectly and handled everything with such grace and professionalism.',
    rating: 5,
  },
  {
    name: 'Robert Kingsley',
    role: 'VP Events, Apex Sports',
    text: 'The championship finals event was absolutely electric. EVENTA managed the pyrotechnics, entertainment, and 80,000 spectators flawlessly. They\'re our go-to partner for every major event.',
    rating: 5,
  },
]

export default function Testimonials() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testimonials__header', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        scrollTrigger: { trigger: '.testimonials__header', start: 'top 85%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (trackRef.current) {
      gsap.to(trackRef.current, {
        x: `-${active * 100}%`,
        duration: 0.8,
        ease: 'power3.out',
      })
    }
  }, [active])

  const next = () => setActive((p) => (p + 1) % testimonials.length)
  const prev = () => setActive((p) => (p - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="testimonials section" id="testimonials" ref={sectionRef}>
      <div className="container">
        <div className="testimonials__header">
          <span className="label">Testimonials</span>
          <h2 className="heading-xl">
            What Our <em className="gradient-text">Clients</em> Say
          </h2>
        </div>

        <div className="testimonials__slider">
          <div className="testimonials__track" ref={trackRef}>
            {testimonials.map((t, i) => (
              <div className="testimonial-card" key={i}>
                <div className="testimonial-card__quote">"</div>
                <p className="testimonial-card__text">{t.text}</p>
                <div className="testimonial-card__stars">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="var(--accent-primary)" stroke="none">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <span className="testimonial-card__name">{t.name}</span>
                    <span className="testimonial-card__role">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials__controls">
          <button className="testimonials__arrow" onClick={prev} aria-label="Previous testimonial" id="prev-testimonial">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <div className="testimonials__dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testimonials__dot ${active === i ? 'testimonials__dot--active' : ''}`}
                onClick={() => setActive(i)}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button className="testimonials__arrow" onClick={next} aria-label="Next testimonial" id="next-testimonial">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
