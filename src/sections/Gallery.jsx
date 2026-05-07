import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Gallery.css'

const galleryItems = [
  { src: 'https://images.unsplash.com/photo-1583939000140-547e1eb849cd?auto=format&fit=crop&q=80&w=1000', alt: 'Traditional Kasavu wedding attire', category: 'Traditional', span: 'gallery__item--wide' },
  { src: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&q=80&w=1000', alt: 'Elegant mandapam details', category: 'Decor', span: '' },
  { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1000', alt: 'Bride getting ready', category: 'Bridal', span: '' },
  { src: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=1000', alt: 'Backwater houseboat reception', category: 'Destination', span: 'gallery__item--tall' },
  { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1000', alt: 'Grand luxury reception', category: 'Luxury', span: '' },
  { src: 'https://images.unsplash.com/photo-1583939000140-547e1eb849cd?auto=format&fit=crop&q=80&w=1000', alt: 'Sadhya feast layout', category: 'Culinary', span: 'gallery__item--wide' },
  { src: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&q=80&w=1000', alt: 'Floral rangoli design', category: 'Decor', span: '' },
  { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1000', alt: 'Couple portrait at sunset', category: 'Portraits', span: '' },
]

export default function Gallery() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery__header', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        scrollTrigger: { trigger: '.gallery__header', start: 'top 85%' },
      })

      gsap.utils.toArray('.gallery__item').forEach((item, i) => {
        gsap.from(item, {
          opacity: 0,
          y: 60,
          scale: 0.95,
          duration: 0.8,
          delay: i * 0.05,
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
          },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="gallery section" id="gallery" ref={sectionRef}>
      <div className="container">
        <div className="gallery__header">
          <span className="label">Gallery</span>
          <h2 className="heading-xl">
            Moments <em className="gradient-text">Captured</em>
          </h2>
          <p className="text-body gallery__subtitle">
            A visual journey through our most memorable events and celebrations.
          </p>
        </div>

        <div className="gallery__mosaic">
          {galleryItems.map((item, i) => (
            <div className={`gallery__item ${item.span}`} key={i} id={`gallery-item-${i}`}>
              <img src={item.src} alt={item.alt} loading="lazy" />
              <div className="gallery__item-overlay">
                <span className="gallery__item-category">{item.category}</span>
                <div className="gallery__item-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
