const Footer = () => {
  return (
    <footer className="footer bg-primary-green text-cream">
      <div className="section-container footer-grid">
        <div className="footer-brand">
          <h3 className="text-white mb-1">Botanix Lore</h3>
          <p className="text-sm">Ethically sourced, scientifically formulated botanical skincare.</p>
          <div className="social-links mt-2">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Twitter">TW</a>
          </div>
        </div>
        
        <div className="footer-links">
          <h4 className="text-white mb-1">Explore</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#products">Shop All</a></li>
            <li><a href="#about">Our Story</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>
        
        <div className="footer-qr text-center">
          <div className="qr-box">
             {/* Simulating a QR Code for demo purposes */}
             <div className="qr-placeholder" style={{width: '100px', height: '100px', backgroundColor: '#fff', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', borderRadius: '12px'}}>QR Code</div>
          </div>
          <p className="text-sm mt-1">Scan for Instagram exclusive offers</p>
        </div>
      </div>
      <div className="footer-bottom text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Botanix Lore. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
