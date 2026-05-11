import { useState } from 'react';
import { profile } from '../data/portfolio';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with actual form submission (Formspree, EmailJS, etc.)
    if (form.name && form.email && form.message) {
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } else {
      setStatus('error');
    }
    setTimeout(() => setStatus(null), 4000);
  };

  return (
    <section className="contact section" id="contact">
      <div className="glow-blob contact__blob-1" />
      <div className="glow-blob contact__blob-2" />
      <div className="container contact__inner">
        {/* Left Info */}
        <div className="contact__info">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">
            Let's Build Something <span className="gradient-text">Amazing</span>
          </h2>
          <p className="section-subtitle">
            Whether you have a project idea, a job opportunity, or just want to say hi — my inbox is always open.
          </p>

          <div className="contact__details">
            <a href={`mailto:${profile.email}`} className="contact__detail" id="contact-email">
              <div className="contact__detail-icon">✉️</div>
              <div>
                <div className="contact__detail-label">Email</div>
                <div className="contact__detail-value">{profile.email}</div>
              </div>
            </a>

            <a href={profile.github} target="_blank" rel="noreferrer" className="contact__detail" id="contact-github-link">
              <div className="contact__detail-icon">💻</div>
              <div>
                <div className="contact__detail-label">GitHub</div>
                <div className="contact__detail-value">github.com/maxpatel</div>
              </div>
            </a>

            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact__detail" id="contact-linkedin-link">
              <div className="contact__detail-icon">💼</div>
              <div>
                <div className="contact__detail-label">LinkedIn</div>
                <div className="contact__detail-value">linkedin.com/in/maxpatel</div>
              </div>
            </a>
          </div>
        </div>

        {/* Right Form */}
        <form className="contact__form" onSubmit={handleSubmit} id="contact-form" noValidate>
          <div className="contact__form-group">
            <label htmlFor="contact-name">Your Name</label>
            <input
              type="text"
              id="contact-name"
              name="name"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact__form-group">
            <label htmlFor="contact-email-input">Email Address</label>
            <input
              type="email"
              id="contact-email-input"
              name="email"
              placeholder="john@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact__form-group">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Tell me about your project..."
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          {status === 'success' && (
            <div className="contact__alert contact__alert--success">
              ✅ Message sent! I'll get back to you soon.
            </div>
          )}
          {status === 'error' && (
            <div className="contact__alert contact__alert--error">
              ❌ Please fill in all fields.
            </div>
          )}

          <button type="submit" className="btn btn-primary contact__submit" id="contact-submit-btn">
            Send Message 🚀
          </button>
        </form>
      </div>
    </section>
  );
}
