import React, { useEffect, useRef } from 'react'
import './Contact.css'

const contacts = [
  {
    label: 'Telegram',
    value: '@xewqpes',
    href: 'https://t.me/xewqpes',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 3L3 10.5l6.75 2.25M21 3l-8.25 17.25-3-6.75M21 3L10.5 13.5M10.5 13.5l3 6.75M10.5 13.5L9.75 12.75" />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'xewqpes@gmail.com',
    href: 'mailto:xewqpes@gmail.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 7l10 7 10-7" />
      </svg>
    ),
  },
  {
    label: 'X (Twitter)',
    value: '@Amae3D',
    href: 'https://x.com/Amae3D',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4l16 16M4 20L20 4" />
      </svg>
    ),
  },
]

export default function Contact() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible') },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact__inner fade-in" ref={ref}>
          <div className="contact__left">
            <span className="section-eyebrow">Contact</span>
            <h2 className="contact__title serif">
              Let's make something<br />
              <em>great together</em>
            </h2>
            <p className="contact__text">
              Have a project in mind? Send me a message and I'll get back to you
              within 24 hours.
            </p>
          </div>

          <div className="contact__right">
            {contacts.map(({ label, value, href, icon }) => (
              <a key={label} href={href} className="contact__card" target="_blank" rel="noopener noreferrer">
                <div className="contact__icon">{icon}</div>
                <div className="contact__info">
                  <span className="contact__label">{label}</span>
                  <span className="contact__value">{value}</span>
                </div>
                <svg className="contact__arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
