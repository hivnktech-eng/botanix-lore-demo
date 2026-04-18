import { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';

interface NavbarProps {
  onSearchClick: () => void;
  onCartClick: () => void;
  cartCount: number;
}

const Navbar = ({ onSearchClick, onCartClick, cartCount }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <a href="#home">Botanix Lore</a>
        </div>
        
        <div className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>Story</a>
          <a href="#products" onClick={() => setIsMobileMenuOpen(false)}>Shop</a>
          <a href="#ingredients" onClick={() => setIsMobileMenuOpen(false)}>Ingredients</a>
          <a href="#faq" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a>
        </div>

        <div className="navbar-actions">
          <button className="icon-btn" onClick={onSearchClick} aria-label="Search">
            <Search size={20} />
          </button>
          <button className="icon-btn" onClick={onCartClick} aria-label="Cart">
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          <button 
            className="mobile-menu-btn" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
