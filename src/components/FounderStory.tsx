import founderImage from '../assets/founder_1776437454560.png';

const FounderStory = () => {
  return (
    <section id="story" className="section-container founder-section">
      <div className="founder-grid">
        <div className="founder-image">
          <img src={founderImage} alt="Sam - Founder of Botanix Lore" />
        </div>
        <div className="founder-content">
          <h2 className="section-title">Our Roots</h2>
          <p className="subtitle">The story behind Botanix Lore</p>
          <p>
            "Growing up surrounded by my grandmother's lush garden, I learned early on that nature holds the key to true vitality. Realizing that conventional skincare often stripped skin of its natural harmony, I set out to create something different."
          </p>
          <p>
            Botanix Lore was born from a simple belief: the earth provides everything we need to glow. We meticulously source every ingredient, ensuring ethical practices and scientific efficacy. This isn't just skincare; it's a return to our roots.
          </p>
          <div className="founder-signature">
            <h4>Sam</h4>
            <span>Founder & Formulator</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderStory;
