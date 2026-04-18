import heroBgImage from '../assets/hero_bg_1776437411813.png'; // Make sure this matches the copied file

const Hero = () => {
  return (
    <section id="home" className="hero" style={{ backgroundImage: `url(${heroBgImage})` }}>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Nature's Purest Essence</h1>
        <p>Discover the transformative power of botanical intelligence. Ethically sourced, scientifically formulated for radiant, healthy skin.</p>
        <div className="hero-buttons">
          <a href="#products" className="btn btn-primary">Shop Collection</a>
          <a href="#contact" className="btn btn-secondary pre-order-btn">PRE-ORDER NOW</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
