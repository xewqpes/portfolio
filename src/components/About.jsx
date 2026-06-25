import React, { useEffect, useRef } from 'react'
import './About.css'

export default function About() {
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
    <section className="about" id="about">
      <div className="container">
        <div className="about__inner fade-in" ref={ref}>
          <div className="about__left">
            <span className="section-eyebrow">About</span>
            <h2 className="about__title serif">
              Turning briefs into<br />
              <em>memorable visuals</em>
            </h2>
          </div>
          <div className="about__right">
            <p className="about__text">
              I'm Maxim, a 3D generalist specializing in product visualization,
              architectural rendering, and character art. My workflow spans from
              concept to final output — modelling, shading, lighting, and compositing.
            </p>
            <p className="about__text">
              I work with clients from across the globe via freelance platforms and
              direct commissions. Every project gets my full attention regardless
              of scope — small product shot or large architectural scene.
            </p>
            <div className="about__tags">
              <span className="about__tag">Product visualization</span>
              <span className="about__tag">Architectural rendering</span>
              <span className="about__tag">Character art</span>
              <span className="about__tag">Texturing</span>
              <span className="about__tag">Animation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
