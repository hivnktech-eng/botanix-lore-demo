const CallToAction = () => {
  return (
    <section className="cta-section bg-primary-green text-white text-center">
      <div className="section-container">
        <h2 className="text-white mb-2">Ready to Transform Your Routine?</h2>
        <p className="mb-4 text-cream max-w-md mx-auto">Join the waitlist for our highly anticipated botanical collection and secure your essentials.</p>
        <div className="cta-buttons flex-center gap-2">
          <button className="btn bg-white text-primary-green hover-bg-cream">PRE-ORDER NOW</button>
          <button className="btn btn-outline-white">Shop on Amazon</button>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
