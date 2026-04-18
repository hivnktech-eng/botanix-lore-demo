import { Package, Truck, Recycle, Star } from 'lucide-react';

const FeatureGrid = () => {
  const features = [
    { icon: <Package size={28} />, title: 'Eco-Packaging', desc: '100% recyclable glass and PCR plastics.' },
    { icon: <Truck size={28} />, title: 'Carbon Neutral Shipping', desc: 'Every delivery is offset to protect our planet.' },
    { icon: <Recycle size={28} />, title: 'Empty Return Program', desc: 'Return your empties for 15% off your next order.' },
    { icon: <Star size={28} />, title: 'Dermatologist Tested', desc: 'Safe for sensitive skin types, non-comedogenic.' }
  ];

  return (
    <section className="section-container feature-grid-section bg-cream">
      <div className="features-grid-container">
        {features.map((feature, idx) => (
          <div key={idx} className="feature-item text-center">
            <div className="feature-icon-wrapper mb-2">{feature.icon}</div>
            <h4 className="mb-1">{feature.title}</h4>
            <p className="text-sm text-muted">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureGrid;
