import { useState } from 'react';
import { CONTACT_INFO } from '../data/portfolioData';
import './ContactSection.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard permissions are blocked
      setCopied(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please share a short message (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        {/* Left Column: Direct Contact Info */}
        <div className="contact-info">
          <span className="section-eyebrow contact-eyebrow">
            {CONTACT_INFO.eyebrow}
          </span>
          <h2 className="contact-headline">{CONTACT_INFO.headline}</h2>
          <p className="contact-subtext">{CONTACT_INFO.subtext}</p>

          <div className="contact-email-card">
            <div>
              <span className="contact-email-label">Direct Email</span>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="contact-email-link"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
            <button
              type="button"
              className={copied ? 'btn copy-btn copied' : 'btn copy-btn'}
              onClick={handleCopyEmail}
            >
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
          </div>

          <div className="contact-socials">
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light social-btn"
            >
              GitHub <span aria-hidden="true">&#8599;</span>
            </a>
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light social-btn"
            >
              LinkedIn <span aria-hidden="true">&#8599;</span>
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Message Form */}
        <form
          className="contact-form"
          onSubmit={handleSubmit}
          noValidate
          aria-label="Contact form"
        >
          <div className="form-group">
            <label htmlFor="contact-name" className="form-label">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              className="form-input"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && (
              <span className="form-error" role="alert">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="contact-email" className="form-label">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              className="form-input"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && (
              <span className="form-error" role="alert">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="contact-message" className="form-label">
              Project Details
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              className="form-input form-textarea"
              placeholder="Tell me about the site or app you want to build..."
              value={formData.message}
              onChange={handleChange}
            />
            {errors.message && (
              <span className="form-error" role="alert">
                {errors.message}
              </span>
            )}
          </div>

          <button type="submit" className="btn btn-accent form-submit-btn">
            Send Message
          </button>

          {submitted && (
            <p className="form-success" role="status">
              Message received! This demo form is validated client-side — connect
              EmailJS anytime to deliver submissions directly to your inbox.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}