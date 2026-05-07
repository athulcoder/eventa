import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Venues.css'

const venues = [
  {
    name: 'Bolgatty Palace Resort',
    location: 'Kochi, Kerala',
    capacity: '1,500',
    type: 'Indoor/Outdoor',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1000',
    features: ['Backwater Views', 'Heritage Architecture', 'Luxury Suites'],
  },
  {
    name: 'Kumarakom Lake Resort',
    location: 'Kumarakom, Kerala',
    capacity: '500',
    type: 'Outdoor',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=1000',
    features: ['Lakefront', 'Houseboats', 'Traditional Decor'],
  },
  {
    name: 'Munnar Tea Gardens Estate',
    location: 'Munnar, Kerala',
    capacity: '300',
    type: 'Outdoor',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1000',
    features: ['Hill Station', 'Scenic Views', 'Intimate Setting'],
  },
  {
    name: 'Taj Malabar Resort',
    location: 'Willingdon Island, Kochi',
    capacity: '800',
    type: 'Indoor',
    image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&q=80&w=1000',
    features: ['Harbor Views', 'Grand Ballroom', '5-Star Catering'],
  },
]

export default function Venues() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.venues__header', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        scrollTrigger: { trigger: '.venues__header', start: 'top 85%' },
      })

      gsap.utils.toArray('.venue-card').forEach((card, i) => {
        gsap.from(card, {
          opacity: 0,
          y: 60,
          duration: 0.8,
          delay: i * 0.15,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="venues section" id="venues" ref={sectionRef}>
      <div className="container">
        <div className="venues__header">
          <span className="label">Venues</span>
          <h2 className="heading-xl">
            Iconic <em className="gradient-text">Locations</em>
          </h2>
          <p className="text-body venues__subtitle">
            We partner with the world's most prestigious venues to deliver unforgettable settings.
          </p>
        </div>

        <div className="venues__list">
          {venues.map((venue, i) => (
            <article className="venue-card" key={i} id={`venue-card-${i}`}>
              <div className="venue-card__image">
                <img src={venue.image} alt={venue.name} loading="lazy" />
                <div className="venue-card__image-overlay" />
              </div>
              <div className="venue-card__content">
                <div className="venue-card__top">
                  <span className="venue-card__type">{venue.type}</span>
                  <div className="venue-card__capacity">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    <span>{venue.capacity}</span>
                  </div>
                </div>
                <h3 className="venue-card__name">{venue.name}</h3>
                <span className="venue-card__location">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                  </svg>
                  {venue.location}
                </span>
                <div className="venue-card__features">
                  {venue.features.map((f) => (
                    <span className="venue-card__feature" key={f}>{f}</span>
                  ))}
                </div>
                <button className="btn-outline venue-card__btn">
                  <span>View Venue</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
