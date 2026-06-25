import React, { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    requestAnimationFrame(() => el.classList.add('visible'))
  }, [])

  return (
    <section className="hero" id="home">
      <div className="container hero__inner">
        <div className="hero__content fade-in" ref={ref}>
          <span className="hero__eyebrow">3D Artist & Visualizer</span>
          <h1 className="hero__title serif">
            Crafting worlds<br />
            <em>one render at a time</em>
          </h1>
          <p className="hero__desc">
            I turn concepts into photorealistic 3D visuals — product shots,
            architectural renders, characters, and more. Based in Belarus,
            working worldwide.
          </p>
          <div className="hero__actions">
            <a href="#gallery" className="hero__btn hero__btn--primary">See my work</a>
            <a href="#pricing" className="hero__btn hero__btn--secondary">View pricing</a>
          </div>
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-num serif">3+</span>
            <span className="hero__stat-label">Years of experience</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-num serif">50+</span>
            <span className="hero__stat-label">Projects completed</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-num serif">100%</span>
            <span className="hero__stat-label">Client satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  )
}
