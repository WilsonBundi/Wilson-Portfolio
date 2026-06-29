import React, { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi'

const initialForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Failed')

      setStatus('success')
      setForm(initialForm)
    } catch (err) {
      console.error(err)
      setStatus('error')
      setErrorMsg('Something went wrong. Please email me directly at bundiiwilson@gmail.com')
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <div className="section-line" />
          <p className="section-subtitle">Let's work together or just say hi</p>
        </div>

        <div className="contact-grid">
          {/* Info */}
          <div className="contact-info">
            <h3>Let's Talk</h3>
            <p>
              I'm open to full-time roles, internships, freelance projects,
              and collaborations. Whether you have a project in mind or just
              want to connect — my inbox is always open.
            </p>

            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-item-icon"><FiMail /></div>
                <div className="contact-item-text">
                  <label>Email</label>
                  <span>bundiiwilson@gmail.com</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon"><FiPhone /></div>
                <div className="contact-item-text">
                  <label>Phone</label>
                  <span>+254 714 978 525</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon"><FiMapPin /></div>
                <div className="contact-item-text">
                  <label>Location</label>
                  <span>Nairobi, Kenya</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            {status === 'success' ? (
              <div className="form-success">
                <h4>Message Sent!</h4>
                <p>Thanks for reaching out. I'll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your Name</label>
                    <input
                      id="name" name="name" type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email" name="email" type="email"
                      placeholder="Your email address"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject" name="subject" type="text"
                    placeholder="What is this about?"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message" name="message"
                    placeholder="Write your message here..."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {status === 'error' && (
                  <p className="form-error">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  className="submit-btn"
                  disabled={status === 'loading'}
                >
                  <FiSend />
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
