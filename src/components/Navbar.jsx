import React, { useState, useEffect } from 'react'
import './Navbar.css'

const links = [
  { href: '#about', label: 'About' },
  { href: '#stack', label: 'Stack' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#" className="navbar__logo serif">MK</a>
        <ul className="navbar__links">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className="navbar__link">{label}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="navbar__cta">Hire me</a>
      </div>
    </nav>
  )
}
