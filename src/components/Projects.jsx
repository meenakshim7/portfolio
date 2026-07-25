import { useState } from 'react'
import './Projects.css'
import { useFadeIn } from '../hooks/useFadeIn'

const projects = [
  {
    title: 'AWS Event-Driven Image Processing Pipeline',
    description: 'A serverless image processing pipeline on AWS using event-driven architecture. Automatically triggers processing workflows on image uploads via S3, Lambda, and SNS.',
    tags: ['AWS', 'Lambda', 'S3', 'Cloud'],
    github: 'https://github.com/meenakshim7',
    demo: null,
  },
  {
    title: 'IoT Smart Automation System',
    description: 'An IoT-based smart automation system that enables remote monitoring and control of devices, integrating sensors with a cloud backend for real-time data processing.',
    tags: ['IoT', 'Python', 'Automation', 'Cloud'],
    github: 'https://github.com/meenakshim7',
    demo: null,
  },
  {
    title: 'Portfolio Website',
    description: 'A personal developer portfolio built with React and Vite, showcasing projects, skills, and contact information. Deployed on GitHub Pages.',
    tags: ['React', 'Vite', 'CSS', 'GitHub Pages'],
    github: 'https://github.com/meenakshim7/portfolio',
    demo: 'https://meenakshim7.github.io/portfolio',
  },
]

const allTags = ['All', ...new Set(projects.flatMap(p => p.tags))]

export default function Projects() {
  const { ref, visible } = useFadeIn()
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState('All')

  const filtered = projects.filter(p => {
    const matchesTag = activeTag === 'All' || p.tags.includes(activeTag)
    const matchesQuery =
      !query ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
    return matchesTag && matchesQuery
  })

  return (
    <section id="projects" className={`fade-in ${visible ? 'visible' : ''}`} ref={ref}>
      <h2 className="section-title">Projects</h2>

      <div className="projects-controls">
        <input
          className="projects-search"
          type="search"
          placeholder="Search projects…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <div className="projects-filters">
          {allTags.map(tag => (
            <button
              key={tag}
              className={`filter-btn ${activeTag === tag ? 'active' : ''}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="no-results">No projects match your search.</p>
      ) : (
        <div className="projects-grid">
          {filtered.map(({ title, description, tags, github, demo }, i) => (
            <div
              key={title}
              className="project-card"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="project-tags">
                {tags.map(tag => <span key={tag}>{tag}</span>)}
              </div>
              <div className="project-links">
                {github && <a href={github} target="_blank" rel="noreferrer">GitHub</a>}
                {demo && <a href={demo} target="_blank" rel="noreferrer">Live Demo</a>}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
