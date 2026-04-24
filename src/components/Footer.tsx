import { motion } from 'framer-motion'

export default function Footer() {
  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Sessions', href: '#sessions' },
    { label: 'Speakers', href: '#speakers' },
    { label: 'Sponsors', href: '#sponsors' },
    { label: 'Register', href: '#register' },
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-brand-name">
              Ibadan Builders, Talent <span>&amp; Creators</span> Meetup
            </div>
            <div className="footer-brand-desc">
              Presented by Oyo Talent Tribe &times; Talenxify. Bridging the gap between Technical Talent and Storytelling.
            </div>
          </div>
          <nav className="footer-nav">
            {navLinks.map(link => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; 2027 Oyo Talent Tribe &times; Talenxify. All rights reserved.
          </p>
          <span className="footer-event-detail">
            Saturday, 23rd May 2027 &nbsp;&middot;&nbsp; 12:00 PM – 5:00 PM WAT &nbsp;&middot;&nbsp; NOTZERO Innovation Hub, Ibadan
          </span>
        </div>
      </div>
    </footer>
  )
}
