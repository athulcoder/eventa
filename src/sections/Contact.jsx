import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './Contact.css'

export default function Contact() {
  const sectionRef = useRef(null)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', eventType: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact__header', {
        opacity: 0, y: 40, duration: 0.8,
        scrollTrigger: { trigger: '.contact__header', start: 'top 85%' },
      })
      gsap.from('.contact__form-card', {
        opacity: 0, y: 40, duration: 0.8,
        scrollTrigger: { trigger: '.contact__form-card', start: 'top 85%' },
      })
      gsap.from('.contact__info-card', {
        opacity: 0, x: 40, duration: 0.8,
        scrollTrigger: { trigger: '.contact__info-card', start: 'top 85%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section className="contact section" id="contact" ref={sectionRef}>
      <div className="container">
        <div className="contact__header">
          <span className="label">Get In Touch</span>
          <h2 className="heading-xl">
            Let's Create <em className="gradient-text">Magic</em> Together
          </h2>
          <p className="text-body contact__subtitle">
            Ready to bring your vision to life? Tell us about your dream event.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__form-card glass-card">
            {submitted ? (
              <div className="contact__success">
                <div className="contact__success-icon">✓</div>
                <h3>Message Sent!</h3>
                <p className="text-body">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact__form" id="contact-form">
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="name">Full Name</label>
                    <input type="text" id="name" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="phone">Phone</label>
                    <input type="tel" id="phone" name="phone" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={handleChange} />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="eventType">Event Type</label>
                    <select id="eventType" name="eventType" value={formData.eventType} onChange={handleChange} required>
                      <option value="">Select type...</option>
                      <option value="corporate">Corporate Gala</option>
                      <option value="wedding">Wedding</option>
                      <option value="concert">Concert / Festival</option>
                      <option value="conference">Conference</option>
                      <option value="sports">Sports Event</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="contact__field">
                  <label htmlFor="message">Tell Us About Your Event</label>
                  <textarea id="message" name="message" rows="5" placeholder="Describe your dream event, expected guests, preferred date..." value={formData.message} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn-primary contact__submit" id="submit-contact">
                  <span>Send Inquiry</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ position: 'relative', zIndex: 1 }}>
                    <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </form>
            )}
          </div>

          <div className="contact__info-card glass-card">
            <h3 className="contact__info-title">Contact Information</h3>
            <div className="contact__info-items">
              <div className="contact__info-item">
                <div className="contact__info-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <span className="contact__info-label">Headquarters</span>
                  <span className="contact__info-value">Marine Drive, Kochi, Kerala 682031</span>
                </div>
              </div>
              <div className="contact__info-item">
                <div className="contact__info-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <span className="contact__info-label">Phone</span>
                  <span className="contact__info-value">+1 (555) 234-5678</span>
                </div>
              </div>
              <div className="contact__info-item">
                <div className="contact__info-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <span className="contact__info-label">Email</span>
                  <span className="contact__info-value">hello@eventa.com</span>
                </div>
              </div>
              <div className="contact__info-item">
                <div className="contact__info-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <span className="contact__info-label">Hours</span>
                  <span className="contact__info-value">Mon–Fri: 9AM – 7PM IST</span>
                </div>
              </div>
            </div>

            <div className="contact__socials">
              <span className="contact__socials-label">Follow Us</span>
              <div className="contact__socials-links">
                {['Instagram', 'Twitter', 'LinkedIn', 'Facebook'].map((s) => (
                  <a href="#" className="contact__social-link" key={s} aria-label={s}>
                    {s[0]}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
