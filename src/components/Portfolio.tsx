import prodImg from '../assets/product_1_1776437430658.png';
import ingImg from '../assets/ingredients_1776437472586.png';

const Portfolio = () => {
  return (
    <section className="section-container portfolio-section">
      <div className="text-center mb-4">
        <h2>The Botanix Aesthetic</h2>
        <p>Pure, minimal, and unapologetically natural.</p>
      </div>
      <div className="portfolio-grid">
        <div className="portfolio-item large"><img src={prodImg} alt="Lifestyle product display" /></div>
        <div className="portfolio-item"><img src={ingImg} alt="Ingredient flatlay" /></div>
        <div className="portfolio-item"><img src={prodImg} alt="Product texture" /></div>
      </div>
    </section>
  );
};

export default Portfolio;
