import React from 'react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="footer__logo serif">MK</span>
        <span className="footer__copy">© {new Date().getFullYear()} Maxim. All rights reserved.</span>
        <div className="footer__links">
          <a href="#about">About</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  )
}
