import { useState } from 'react';
import { X, Search } from 'lucide-react';
const DUMMY_PRODUCTS = [
  { id: 1, name: 'Luminous Glow Serum', price: '₹5,600', category: 'serum', image: '/product_1_1776437430658.png', ingredients: ['Vitamin C', 'Sea Kelp'], desc: 'A brightening botanical powerhouse.' },
  { id: 2, name: 'Verdant Night Cream', price: '₹7,000', category: 'moisturizer', image: '/product_1_1776437430658.png', ingredients: ['Bakuchiol', 'Squalane'], desc: 'Cellular repair while you sleep.' },
  { id: 3, name: 'Dew Drops Essence', price: '₹3,700', category: 'toner', image: '/product_1_1776437430658.png', ingredients: ['Rose Water', 'Aloe'], desc: 'Instant hydration and prep.' },
  { id: 4, name: 'Earthy Clay Mask', price: '₹4,500', category: 'mask', image: '/product_1_1776437430658.png', ingredients: ['French Green Clay', 'Matcha'], desc: 'Deep pore purification.' },
];

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal = ({ isOpen, onClose }: SearchModalProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = DUMMY_PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.ingredients.some(ing => ing.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (!isOpen) return null;

  return (
    <div className="search-modal-overlay" onClick={onClose}>
      <div className="search-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="search-modal-close" onClick={onClose}>
          <X size={24} />
        </button>
        
        <div className="search-modal-header">
          <h2>Search Botanical Collection</h2>
        </div>

        <div className="search-input-container">
          <Search size={20} className="search-input-icon" />
          <input
            type="text"
            placeholder="Search by product name, ingredients, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
            autoFocus
          />
        </div>

        <div className="search-results">
          {filteredProducts.length > 0 ? (
            <div className="search-results-grid">
              {filteredProducts.map(product => (
                <div key={product.id} className="search-result-item">
                  <img src={product.image} alt={product.name} />
                  <h3>{product.name}</h3>
                  <p className="search-result-price">{product.price}</p>
                  <p className="search-result-desc">{product.desc}</p>
                  <div className="search-result-tags">
                    {product.ingredients.slice(0, 2).map((ing, i) => (
                      <span key={i} className="search-result-tag">{ing}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="search-no-results">
              <p>No products found. Try searching for different keywords.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
