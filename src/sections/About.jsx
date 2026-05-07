import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './About.css'

const stats = [
  { number: '300+', label: 'Weddings Hosted' },
  { number: '15', label: 'Years Experience' },
  { number: '100+', label: 'Venues Partnered' },
  { number: '100%', label: 'Joy Delivered' },
]

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about__label', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        scrollTrigger: { trigger: '.about__label', start: 'top 85%' },
      })
      gsap.from('.about__heading', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        scrollTrigger: { trigger: '.about__heading', start: 'top 85%' },
      })
      gsap.from('.about__text', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: { trigger: '.about__text', start: 'top 85%' },
      })
      gsap.from('.about__image-wrap', {
        opacity: 0,
        x: 60,
        duration: 1,
        scrollTrigger: { trigger: '.about__image-wrap', start: 'top 80%' },
      })
      gsap.from('.about__stat', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: { trigger: '.about__stats', start: 'top 85%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="about section" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about__grid">
          <div className="about__content">
            <span className="about__label label">Our Heritage</span>
            <h2 className="about__heading heading-xl">
              Celebrating <em className="gradient-text">Love</em> in God's Own Country
            </h2>
            <p className="about__text text-body">
              Rooted in the heart of Kochi, EVENTA specializes in crafting bespoke Kerala weddings. 
              Our team blends modern luxury with deep-rooted traditions, ensuring every 
              thali-tying ceremony and backwater reception is flawlessly executed.
            </p>
            <p className="about__text text-body">
              From majestic elephant processions and traditional Sadhya feasts to elegant 
              contemporary celebrations under the stars, we bring unparalleled attention to 
              detail and passion to make your special day truly divine.
            </p>
            <div className="about__stats">
              {stats.map((stat) => (
                <div className="about__stat" key={stat.label}>
                  <span className="about__stat-number gradient-text">{stat.number}</span>
                  <span className="about__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about__image-wrap">
            <div className="about__image-frame">
              <img src="https://images.unsplash.com/photo-1583939000140-547e1eb849cd?auto=format&fit=crop&q=80&w=2000" alt="Elegant Kerala Wedding" loading="lazy" />

              <div className="about__image-overlay" />
            </div>
            <div className="about__image-accent" />
          </div>
        </div>
      </div>
    </section>
  )
}
