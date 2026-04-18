import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const TESTIMONIALS = [
  { id: 1, name: 'Priya Sharma', text: "The Luminous Glow Serum completely transformed my skin texture in just two weeks. It feels incredibly clean and lightweight.", rating: 5 },
  { id: 2, name: 'Anjali Verma', text: "Finally, a natural brand that actually delivers clinical results. The Verdant Night Cream is a staple in my routine now.", rating: 5 },
  { id: 3, name: 'Neha Gupta', text: "I love the eco-conscious approach. Beautiful packaging, amazing botanical scent, and my sensitive skin loves it.", rating: 4 }
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));
  const prev = () => setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));

  return (
    <section className="section-container testimonials-section bg-sand">
      <div className="text-center mb-4">
        <h2>What Our Community Says</h2>
      </div>
      <div className="testimonial-carousel">
        <button className="carousel-btn left" onClick={prev}><ChevronLeft size={24} /></button>
        <div className="testimonial-content text-center">
          <div className="stars flex-center mb-2">
            {[...Array(TESTIMONIALS[current].rating)].map((_, i) => <Star key={i} size={20} className="star-icon" fill="currentColor" />)}
          </div>
          <p className="testimonial-text text-lg italic mb-2">"{TESTIMONIALS[current].text}"</p>
          <p className="testimonial-author font-bold">- {TESTIMONIALS[current].name}</p>
        </div>
        <button className="carousel-btn right" onClick={next}><ChevronRight size={24} /></button>
      </div>
    </section>
  );
};

export default Testimonials;
