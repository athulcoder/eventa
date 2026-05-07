import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Events.css'

const events = [
  {
    id: 1,
    title: 'Traditional Nair Wedding',
    category: 'Traditional',
    date: 'Customizable',
    location: 'Kochi & Trivandrum',
    image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&q=80&w=1000',
    description: 'A deeply cultural ceremony featuring traditional Kasavu attire, vibrant floral decor, and an authentic Sadhya.',
    attendees: '100-1000',
  },
  {
    id: 2,
    title: 'Backwater Destination',
    category: 'Destination',
    date: 'Customizable',
    location: 'Kumarakom & Alleppey',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=1000',
    description: 'Exchange vows on a luxurious houseboat as the sun sets over the serene Kerala backwaters.',
    attendees: '50-200',
  },
  {
    id: 3,
    title: 'Syrian Christian Wedding',
    category: 'Traditional',
    date: 'Customizable',
    location: 'Kottayam & Thiruvalla',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1000',
    description: 'An elegant church ceremony followed by a grand reception featuring exquisite delicacies and rich traditions.',
    attendees: '300-1500',
  },
  {
    id: 4,
    title: 'Royal Mandapam Experience',
    category: 'Luxury',
    date: 'Customizable',
    location: 'Luxury Resorts, Kochi',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1000',
    description: 'A high-end, opulent celebration set in majestic halls with towering floral installations and cinematic lighting.',
    attendees: '500-2000',
  },
]

const categories = ['All', ...new Set(events.map((e) => e.category))]

export default function Events() {
  const sectionRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All' ? events : events.filter((e) => e.category === activeCategory)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.events__header', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        scrollTrigger: { trigger: '.events__header', start: 'top 85%' },
      })
      gsap.from('.events__filters', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        scrollTrigger: { trigger: '.events__filters', start: 'top 90%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    gsap.from('.event-card', {
      opacity: 0,
      y: 50,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'all',
    })
  }, [activeCategory])

  return (
    <section className="events section" id="events" ref={sectionRef}>
      <div className="container">
        <div className="events__header">
          <span className="label">Our Events</span>
          <h2 className="heading-xl">
            Upcoming <em className="gradient-text">Experiences</em>
          </h2>
          <p className="text-body events__subtitle">
            Discover our curated collection of world-class events designed to inspire and delight.
          </p>
        </div>

        <div className="events__filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`events__filter ${activeCategory === cat ? 'events__filter--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="events__grid">
          {filtered.map((event) => (
            <article className="event-card glass-card" key={event.id} id={`event-card-${event.id}`}>
              <div className="event-card__image-wrap">
                <img src={event.image} alt={event.title} loading="lazy" />
                <div className="event-card__category">{event.category}</div>
                <div className="event-card__overlay">
                  <button className="btn-primary event-card__btn">
                    <span>View Details</span>
                  </button>
                </div>
              </div>
              <div className="event-card__content">
                <div className="event-card__meta">
                  <span className="event-card__date">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                    {event.date}
                  </span>
                  <span className="event-card__location">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                    {event.location}
                  </span>
                </div>
                <h3 className="event-card__title">{event.title}</h3>
                <p className="event-card__desc text-sm">{event.description}</p>
                <div className="event-card__footer">
                  <div className="event-card__info">
                    <span className="event-card__attendees">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                      {event.attendees}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
