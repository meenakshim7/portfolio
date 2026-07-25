import './Skills.css'
import { useFadeIn } from '../hooks/useFadeIn'

const skills = [
  { category: 'Languages', items: [
    { name: 'Python', level: 80 },
    { name: 'C', level: 75 },
    { name: 'C++', level: 70 },
    { name: 'Java', level: 65 },
  ]},
  { category: 'Frontend', items: [
    { name: 'HTML', level: 85 },
    { name: 'CSS', level: 80 },
  ]},
  { category: 'Database', items: [
    { name: 'MySQL', level: 70 },
  ]},
  { category: 'Cloud', items: [
    { name: 'AWS', level: 65 },
  ]},
  { category: 'Tools', items: [
    { name: 'Git', level: 80 },
    { name: 'GitHub', level: 80 },
    { name: 'VS Code', level: 90 },
  ]},
  { category: 'Core Subjects', items: [
    { name: 'Data Structures & Algorithms', level: 80 },
    { name: 'Object-Oriented Programming', level: 75 },
    { name: 'DBMS', level: 70 },
    { name: 'Operating Systems', level: 70 },
    { name: 'Computer Networks', level: 65 },
    { name: 'Cyber Security', level: 70 },
  ]},
]

export default function Skills() {
  const { ref, visible } = useFadeIn()

  return (
    <section id="skills" className={`fade-in ${visible ? 'visible' : ''}`} ref={ref}>
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {skills.map(({ category, items }) => (
          <div key={category} className="skills-card">
            <h3>{category}</h3>
            <ul>
              {items.map(({ name, level }) => (
                <li key={name}>
                  <div className="skill-row">
                    <span>{name}</span>
                    <span className="skill-pct">{level}%</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-bar"
                      style={{ '--target': `${level}%` }}
                      data-animate={visible ? 'true' : 'false'}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
