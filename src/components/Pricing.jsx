import React, { useEffect, useRef } from 'react'
import './Pricing.css'

const plans = [
  {
    name: 'Texturing',
    price: 200,
    desc: 'PBR material authoring and UV-unwrapping for existing geometry.',
    features: [
      'Substance 3D Painter workflow',
      'Up to 2 material sets',
      'PNG / EXR export',
      '1 revision round',
    ],
  },
  {
    name: 'Product Shot',
    price: 350,
    desc: 'Photorealistic product visualization ready for commercial use.',
    features: [
      'Up to 3 camera angles',
      'Studio or contextual lighting',
      '4K final renders',
      '2 revision rounds',
    ],
    featured: true,
  },
  {
    name: 'Architectural',
    price: 500,
    desc: 'Interior or exterior architectural renders with detailed environments.',
    features: [
      'Full scene modelling',
      'HDRI + artificial lighting',
      '4K final renders',
      '3 revision rounds',
    ],
  },
  {
    name: 'Character',
    price: 450,
    desc: 'Organic character or creature sculpt with textures and lighting.',
    features: [
      'Full sculpt & retopo',
      'Substance texturing',
      'Turntable render',
      '3 revision rounds',
    ],
  },
  {
    name: 'Animation',
    price: 600,
    desc: 'Short animated clip up to 10 seconds, fully rendered.',
    features: [
      'Storyboard review',
      'Up to 10 sec runtime',
      '1080p / 4K output',
      'Sound design optional',
    ],
  },
]

export default function Pricing() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible') },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="pricing__head fade-in" ref={ref}>
          <span className="section-eyebrow">Pricing</span>
          <h2 className="pricing__title serif">Simple, transparent rates</h2>
          <p className="pricing__sub">
            Prices shown are starting points. Final cost depends on scope and complexity.
          </p>
        </div>

        <div className="pricing__grid">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing__card${plan.featured ? ' pricing__card--featured' : ''}`}
            >
              {plan.featured && (
                <span className="pricing__badge">Most popular</span>
              )}
              <div className="pricing__card-top">
                <h3 className="pricing__plan-name">{plan.name}</h3>
                <div className="pricing__price">
                  <span className="pricing__currency">from $</span>
                  <span className="pricing__amount serif">{plan.price}</span>
                </div>
              </div>
              <p className="pricing__desc">{plan.desc}</p>
              <ul className="pricing__features">
                {plan.features.map(f => (
                  <li key={f} className="pricing__feature">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`pricing__cta${plan.featured ? ' pricing__cta--featured' : ''}`}>
                Get a quote
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
