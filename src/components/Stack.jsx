import React, { useEffect, useRef } from 'react'
import './Stack.css'

const tools = [
  {
    name: 'Blender',
    desc: 'Primary 3D suite for modelling, shading, rendering, and animation.',
    level: 'Expert',
  },
  {
    name: 'Cinema 4D',
    desc: 'Motion graphics, procedural modelling, and MoGraph workflows.',
    level: 'Advanced',
  },
  {
    name: 'Substance 3D Painter',
    desc: 'PBR texturing and material authoring for game-ready and cinematic assets.',
    level: 'Advanced',
  },
  {
    name: 'Adobe Photoshop',
    desc: 'Compositing, colour grading, and final image post-processing.',
    level: 'Proficient',
  },
  {
    name: 'Cycles / EEVEE',
    desc: 'Path-tracing and real-time rendering engines built into Blender.',
    level: 'Expert',
  },
  {
    name: 'Redshift',
    desc: 'GPU-accelerated production renderer for Cinema 4D projects.',
    level: 'Intermediate',
  },
]

const levelColor = {
  Expert: '#111',
  Advanced: '#444',
  Proficient: '#777',
  Intermediate: '#aaa',
}

export default function Stack() {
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
    <section className="stack" id="stack">
      <div className="container">
        <div className="stack__head fade-in" ref={ref}>
          <span className="section-eyebrow">Stack</span>
          <h2 className="stack__title serif">Tools of the trade</h2>
        </div>

        <div className="stack__grid">
          {tools.map((tool, i) => (
            <div
              className="stack__card"
              key={tool.name}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="stack__card-top">
                <span className="stack__tool-name">{tool.name}</span>
                <span
                  className="stack__level"
                  style={{ color: levelColor[tool.level] }}
                >
                  {tool.level}
                </span>
              </div>
              <p className="stack__tool-desc">{tool.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
