import ingredientsImg from '../assets/ingredients_1776437472586.png';

const Ingredients = () => {
  return (
    <section id="ingredients" className="section-container ingredients-section">
      <div className="ingredients-grid">
        <div className="ingredients-content">
          <h2>Hero Ingredients</h2>
          <p>We believe in the power of transparency. Our formulas proudly feature high-concentration active botanicals.</p>
          <ul className="ingredient-list">
            <li>
              <strong>Aloe Vera Base</strong>
              <p>Replacing water with organic aloe juice for superior soothing hydration.</p>
            </li>
            <li>
              <strong>Chamomile Extract</strong>
              <p>Clinically proven to calm inflammation and reduce redness.</p>
            </li>
            <li>
              <strong>Green Tea Antioxidants</strong>
              <p>Protects the skin barrier against environmental stressors and free radicals.</p>
            </li>
          </ul>
        </div>
        <div className="ingredients-image">
          <img src={ingredientsImg} alt="Fresh botanicals showcasing aloe, chamomile and green tea" className="rounded-lg shadow-soft" />
        </div>
      </div>
    </section>
  );
};

export default Ingredients;
