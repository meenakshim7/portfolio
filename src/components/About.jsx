import './About.css'
import { useFadeIn } from '../hooks/useFadeIn'

export default function About() {
  const { ref, visible } = useFadeIn()

  return (
    <section id="about" className={`fade-in ${visible ? 'visible' : ''}`} ref={ref}>
      <h2 className="section-title">About</h2>
      <div className="about-content">
        <p>
          Hi, I'm Meenakshi Murali, a Computer Science and Engineering (Cyber Security)
          undergraduate at St. Joseph's College of Engineering, Chennai.
        </p>
        <p>
          I'm passionate about Software Development, Artificial Intelligence, Cloud
          Computing, and Cybersecurity. I enjoy transforming ideas into impactful
          applications while continuously improving my skills through projects,
          hackathons, and problem solving.
        </p>
        <p>
          Currently, I'm exploring modern web development, AI-powered applications,
          cloud technologies, and open-source contributions. I'm always eager to learn,
          collaborate, and build solutions that create real-world impact.
        </p>
        <div className="about-stats">
          <div className="stat">
            <span className="stat-number">300+</span>
            <span className="stat-label">LeetCode Problems Solved</span>
          </div>
        </div>
        <a
          href="https://github.com/meenakshim7"
          target="_blank"
          rel="noreferrer"
          className="about-github"
        >
          GitHub → meenakshim7
        </a>
      </div>
    </section>
  )
}
