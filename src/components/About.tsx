import { Leaf, Shield, Droplets } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Leaf className="icon-green" size={32} />,
      title: "100% Natural Origin",
      description: "Our ingredients are derived from the purest botanical sources, undiluted and potent."
    },
    {
      icon: <Shield className="icon-green" size={32} />,
      title: "Ethically Sourced",
      description: "We work directly with farmers who prioritize regenerative agriculture and fair trade."
    },
    {
      icon: <Droplets className="icon-green" size={32} />,
      title: "Scientifically Proven",
      description: "Every formula is rigorously tested to ensure it delivers visible, lasting results."
    }
  ];

  return (
    <section id="about" className="section-container about-section bg-sand">
      <div className="text-center mb-4">
        <h2>What Makes Us Unique</h2>
        <p className="max-w-md mx-auto">We bridge the gap between ancient botanical wisdom and modern clinical science.</p>
      </div>
      <div className="values-grid">
        {values.map((value, index) => (
          <div key={index} className="value-card text-center">
            <div className="value-icon">{value.icon}</div>
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
