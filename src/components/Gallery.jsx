import React, { useState, useEffect, useRef } from 'react'
import './Gallery.css'

import imgJager from '../assets/images/DZCH6.png'
import imgJapan from '../assets/images/japan2.png'
import imgCastle from '../assets/images/photo_2024-12-02_17-48-44.jpg'
import imgMushroom from '../assets/images/photo_2024-12-02_17-48-57.jpg'
import imgValentino from '../assets/images/ValentinoR8.png'
import imgGlass from '../assets/images/damir.png'
import imgBSB from '../assets/images/BSB.png'
import imgBSB2 from '../assets/images/BSB2.png'
import imgBarrels from '../assets/images/CH2.png'
import imgBarrels2 from '../assets/images/CH2Render2.png'
import imgCoffee from '../assets/images/CoffeeCupRender2.png'

const works = [
  { id: 1,  title: 'Jägermeister',      category: 'Product',       src: imgJager },
  { id: 2,  title: 'Japanese Pagoda',   category: 'Architectural', src: imgJapan },
  { id: 3,  title: 'Night Castle',      category: 'Architectural', src: imgCastle },
  { id: 4,  title: 'Mushroom Character',category: 'Character',     src: imgMushroom },
  { id: 5,  title: 'Valentino',         category: 'Product',       src: imgValentino },
  { id: 6,  title: 'Glass Form',        category: 'Texturing',     src: imgGlass },
  { id: 7,  title: 'BSB Bank — I',      category: 'Product',       src: imgBSB },
  { id: 8,  title: 'BSB Bank — II',     category: 'Product',       src: imgBSB2 },
  { id: 9,  title: 'Barrels — I',       category: 'Texturing',     src: imgBarrels },
  { id: 10, title: 'Barrels — II',      category: 'Texturing',     src: imgBarrels2 },
  { id: 11, title: 'Coffee Cup',        category: 'Product',       src: imgCoffee },
]

const categories = ['All', 'Product', 'Architectural', 'Character', 'Texturing']

function WorkImage({ src, title }) {
  return (
    <img
      src={src}
      alt={title}
      style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', display: 'block' }}
    />
  )
}

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible') },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setLightbox(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const filtered = active === 'All' ? works : works.filter(w => w.category === active)

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="gallery__head fade-in" ref={ref}>
          <span className="section-eyebrow">Gallery</span>
          <h2 className="gallery__title serif">Selected works</h2>
        </div>

        <div className="gallery__filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`gallery__filter${active === cat ? ' gallery__filter--active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery__grid">
          {filtered.map((work) => (
            <div
              key={work.id}
              className="gallery__item"
              onClick={() => setLightbox(work)}
            >
              <WorkImage src={work.src} title={work.title} />
              <div className="gallery__item-info">
                <span className="gallery__item-title">{work.title}</span>
                <span className="gallery__item-category">{work.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <div className="lightbox__inner" onClick={e => e.stopPropagation()}>
            <button className="lightbox__close" onClick={() => setLightbox(null)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            <WorkImage src={lightbox.src} title={lightbox.title} />
            <div className="lightbox__meta">
              <span className="lightbox__title">{lightbox.title}</span>
              <span className="lightbox__cat">{lightbox.category}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
