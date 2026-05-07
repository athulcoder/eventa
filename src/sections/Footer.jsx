import './Footer.css'

const footerLinks = {
  Services: ['Corporate Events', 'Weddings', 'Concerts & Festivals', 'Conferences', 'Sports Events', 'Private Parties'],
  Company: ['About Us', 'Our Team', 'Careers', 'Press', 'Partners', 'Blog'],
  Support: ['Contact Us', 'FAQ', 'Privacy Policy', 'Terms of Service', 'Accessibility'],
}

const socialLinks = [
  { name: 'Instagram', icon: 'Ig', href: '#' },
  { name: 'Twitter', icon: 'X', href: '#' },
  { name: 'LinkedIn', icon: 'Li', href: '#' },
  { name: 'Facebook', icon: 'Fb', href: '#' },
  { name: 'YouTube', icon: 'Yt', href: '#' },
]

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer__glow" />

      <div className="container">
        {/* Top Section */}
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#" className="footer__logo">
              <span className="footer__logo-icon">✦</span>
              <span className="footer__logo-text">EVENTA</span>
            </a>
            <p className="footer__tagline text-body">
              Crafting extraordinary moments and unforgettable experiences since 2014.
              Let us transform your vision into reality.
            </p>
            <div className="footer__socials">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="footer__social-link"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div className="footer__col" key={category}>
              <h4 className="footer__col-title">{category}</h4>
              <ul className="footer__col-links">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="footer__col-link">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="footer__newsletter">
          <div className="footer__newsletter-content">
            <h4 className="footer__newsletter-title">Stay in the Loop</h4>
            <p className="footer__newsletter-text text-sm">
              Subscribe to get exclusive updates on upcoming events and special offers.
            </p>
          </div>
          <form className="footer__newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="footer__newsletter-input"
              id="newsletter-email"
            />
            <button type="submit" className="btn-primary footer__newsletter-btn">
              <span>Subscribe</span>
            </button>
          </form>
        </div>

        {/* Divider */}
        <div className="footer__divider" />

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {new Date().getFullYear()} EVENTA. All rights reserved. Designed with passion.
          </p>
          <div className="footer__bottom-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
