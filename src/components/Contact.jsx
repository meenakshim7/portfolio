import './Contact.css'
import { useFadeIn } from '../hooks/useFadeIn'
import ContactForm from './ContactForm'

export default function Contact() {
  const { ref, visible } = useFadeIn()

  return (
    <section id="contact" className={`fade-in ${visible ? 'visible' : ''}`} ref={ref}>
      <h2 className="section-title">Contact</h2>
      <p className="contact-intro">
        Have a project in mind or just want to say hi? My inbox is open.
      </p>
      <div className="contact-layout">
        <div className="contact-links">
          <a href="mailto:meenakshimurali007@gmail.com" className="contact-item">
            <span className="contact-icon">✉</span>
            meenakshimurali007@gmail.com
          </a>
          <a href="https://github.com/meenakshim7" target="_blank" rel="noreferrer" className="contact-item">
            <span className="contact-icon">⌥</span>
            meenakshim7
          </a>
          <a href="https://www.linkedin.com/in/meenakshi-murali" target="_blank" rel="noreferrer" className="contact-item">
            <span className="contact-icon">in</span>
            meenakshi-murali
          </a>
          <a href="https://leetcode.com/u/meenakshi007/" target="_blank" rel="noreferrer" className="contact-item">
            <span className="contact-icon">LC</span>
            meenakshi007
          </a>
          <a href="https://codeforces.com/profile/MEENAKSHI_M7" target="_blank" rel="noreferrer" className="contact-item">
            <span className="contact-icon">CF</span>
            MEENAKSHI_M7
          </a>
          <a href="https://atcoder.jp/users/MEENAKSHI_M7" target="_blank" rel="noreferrer" className="contact-item">
            <span className="contact-icon">AC</span>
            MEENAKSHI_M7
          </a>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
