import React from 'react';
import './Testimonials.css';

const Testimonials = ({ reviews, isOpen, onClose }) => {
  if (!isOpen) return null;

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <span key={index} className={`review-star ${index < rating ? 'filled' : ''}`}>★</span>
    ));
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content glass animate-fade-in" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2 className="section-title text-center">Client Feedback</h2>
        <div className="divider mx-auto"></div>
        
        {reviews.length === 0 ? (
          <p className="contact-text text-center" style={{ marginTop: "2rem" }}>
            No feedback yet. Be the first to leave a review in the Contact section!
          </p>
        ) : (
          <div className="testimonials-grid scrollable-grid">
            {reviews.map((review) => (
              <div key={review.id} className="testimonial-card glass">
                <div className="testimonial-header">
                  <div className="client-info">
                    <h3 className="client-name">{review.name}</h3>
                    <p className="client-role">{review.role}</p>
                  </div>
                  <div className="client-rating">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className="testimonial-content">"{review.content}"</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Testimonials;
