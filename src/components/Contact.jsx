import React, { useState } from 'react';
import './Contact.css';

const Contact = ({ addReview }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Add dynamically to the state for the UI
    const newFeedback = {
      id: Date.now(),
      name: formData.name,
      role: "Portfolio Visitor",
      content: formData.message,
      rating: rating,
    };

    if(addReview) addReview(newFeedback);

    // Forward the feedback directly to your email
    const subject = encodeURIComponent("⭐⭐⭐⭐⭐ New Portfolio Feedback from " + formData.name);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nRating: ${rating} Stars\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:ayush.pandey1809@outlook.com?subject=${subject}&body=${body}`;

    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setRating(0);
      setTimeout(() => setStatus(null), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section container">
      <div className="contact-container glass animate-fade-in">
        <h2 className="section-title text-center">Let's Connect</h2>
        <div className="divider mx-auto"></div>
        <p className="contact-text text-center">
          Whether you have a project in mind, an opportunity to discuss, or just want to leave some feedback,
          I'm always open to talking about web development, design, or new ideas!
        </p>

        <div className="contact-content-wrapper">
          <div className="contact-links-column">
            <a href="mailto:ayush.pandey1809@outlook.com" className="contact-card glass">
              <h3>Email</h3>
              <p>ayush.pandey1809@outlook.com</p>
            </a>
            <a href="https://github.com/ayushpandey004" target="_blank" rel="noreferrer" className="contact-card glass">
              <h3>GitHub</h3>
              <p>@ayushpandey004</p>
            </a>
            <a href="https://www.linkedin.com/in/ayush-pandey-dev/" target="_blank" rel="noreferrer" className="contact-card glass">
              <h3>LinkedIn</h3>
              <p>Ayush Pandey</p>
            </a>
          </div>

          <div className="feedback-form-column glass">
            <h3 className="form-title">Send a Message</h3>
            <form onSubmit={handleSubmit} className="feedback-form">
              <div className="form-group form-flex">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="form-input"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group rating-group">
                <label className="rating-label">Rate My Portfolio:</label>
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`star ${star <= (hoverRating || rating) ? 'active' : ''}`}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Feedback or Message"
                  required
                  className="form-input form-textarea"
                  rows="4"
                ></textarea>
              </div>
              <button
                type="submit"
                className={`btn btn-primary form-submit ${status === 'sending' ? 'sending' : ''}`}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'success' && (
                <div className="success-message">
                  Message sent! You can view the feedback data in your browser console to test it.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
      <footer className="footer text-center">
        <p>&copy; {new Date().getFullYear()} Ayush Pandey. All rights reserved.</p>
        <p className="footer-subtext">Built with React & Vite using Glassmorphism</p>
      </footer>
    </section>
  );
};

export default Contact;
