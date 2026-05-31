import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

function App() {
  // Start with no fake feedback. It will populate when a customer submits the form!
  const [reviews, setReviews] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addReview = (newReview) => {
    setReviews([newReview, ...reviews]);
  };

  return (
    <div className="app">
      <Header />
      <main>
        <Hero onOpenFeedback={() => setIsModalOpen(true)} reviewCount={reviews.length} />
        <About />
        <Projects />
        <Testimonials 
          reviews={reviews} 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
        <Contact addReview={addReview} />
      </main>
    </div>
  );
}

export default App;
