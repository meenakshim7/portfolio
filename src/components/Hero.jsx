import './Hero.css'
import { useTyping } from '../hooks/useTyping'
import { useFadeIn } from '../hooks/useFadeIn'
import photo from '../assets/meenakshi.jpeg'

const roles = [
  'Software Developer',
  'AI Enthusiast',
  'Cloud Explorer',
  'Cybersecurity Learner',
  'Problem Solver',
]

export default function Hero() {
  const typed = useTyping(roles)
  const { ref, visible } = useFadeIn(0.1)

  return (
    <section className={`hero-section fade-in ${visible ? 'visible' : ''}`} ref={ref}>
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-name">MEENAKSHI MURALI</h1>
          <p className="hero-typed">
            <span>{typed}</span>
            <span className="cursor">|</span>
          </p>
          <p className="hero-tagline">
            Code with Purpose. Create with Passion.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn-primary">View Projects</a>
            <a href="#contact" className="btn-outline">Get in Touch</a>
            <a
              href="/portfolio/resume.pdf"
              download="Meenakshi_Murali_Resume.pdf"
              className="btn-outline"
            >
              ↓ Resume
            </a>
          </div>
        </div>
        <div className="hero-photo-wrap">
          <img src={photo} alt="Meenakshi Murali" className="hero-photo" />
        </div>
      </div>
    </section>
  )
}
