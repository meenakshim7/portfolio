import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import './ContactForm.css'

// Replace these with your EmailJS credentials from emailjs.com
const SERVICE_ID = 'service_nbm3nx7'
const TEMPLATE_ID = 'template_utals7u'
const PUBLIC_KEY = '0m7HeNXG9eLbdtZx1'

export default function ContactForm() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, { publicKey: PUBLIC_KEY })
      setStatus('success')
      formRef.current.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="cf-name">Name</label>
          <input id="cf-name" name="from_name" type="text" placeholder="Your name" required />
        </div>
        <div className="form-group">
          <label htmlFor="cf-email">Email</label>
          <input id="cf-email" name="reply_to" type="email" placeholder="your@email.com" required />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="cf-subject">Subject</label>
        <input id="cf-subject" name="subject" type="text" placeholder="What's this about?" required />
      </div>
      <div className="form-group">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" rows={5} placeholder="Your message..." required />
      </div>
      <button type="submit" className="btn-primary form-btn" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </button>
      {status === 'success' && <p className="form-feedback success">Message sent! I'll get back to you soon.</p>}
      {status === 'error' && <p className="form-feedback error">Something went wrong. Please try again.</p>}
    </form>
  )
}
