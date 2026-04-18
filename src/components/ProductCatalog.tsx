import { useState } from 'react';
import { ShoppingBag, Eye, X } from 'lucide-react';
const DUMMY_PRODUCTS = [
  { id: 1, name: 'Luminous Glow Serum', price: '₹5,600', category: 'serum', image: '/product_1_1776437430658.png', ingredients: ['Vitamin C', 'Sea Kelp'], desc: 'A brightening botanical powerhouse.' },
  { id: 2, name: 'Verdant Night Cream', price: '₹7,000', category: 'moisturizer', image: '/product_1_1776437430658.png', ingredients: ['Bakuchiol', 'Squalane'], desc: 'Cellular repair while you sleep.' },
  { id: 3, name: 'Dew Drops Essence', price: '₹3,700', category: 'toner', image: '/product_1_1776437430658.png', ingredients: ['Rose Water', 'Aloe'], desc: 'Instant hydration and prep.' },
  { id: 4, name: 'Earthy Clay Mask', price: '₹4,500', category: 'mask', image: '/product_1_1776437430658.png', ingredients: ['French Green Clay', 'Matcha'], desc: 'Deep pore purification.' },
];

interface ProductCatalogProps {
  onAddToCart: (product: any) => void;
}

const ProductCatalog = ({ onAddToCart }: ProductCatalogProps) => {
  const [filter, setFilter] = useState('all');
  const [quickView, setQuickView] = useState<any>(null);

  const filteredProducts = filter === 'all' 
    ? DUMMY_PRODUCTS 
    : DUMMY_PRODUCTS.filter(p => p.category === filter);

  return (
    <section id="products" className="section-container products-section">
      <div className="text-center mb-4">
        <h2>Botanical Collection</h2>
        <div className="product-filters">
          <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
          <button className={`filter-btn ${filter === 'serum' ? 'active' : ''}`} onClick={() => setFilter('serum')}>Serums</button>
          <button className={`filter-btn ${filter === 'moisturizer' ? 'active' : ''}`} onClick={() => setFilter('moisturizer')}>Moisturizers</button>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image-container">
              <img src={product.image} alt={product.name} />
              <div className="product-actions-overlay">
                <button className="icon-btn-circle" onClick={() => setQuickView(product)} aria-label="Quick View"><Eye size={18} /></button>
                <button className="icon-btn-circle" onClick={() => onAddToCart(product)} aria-label="Add to cart"><ShoppingBag size={18} /></button>
              </div>
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-price">{product.price}</p>
              <div className="product-ingredients-tags">
                {product.ingredients.map(ing => <span key={ing} className="tag">{ing}</span>)}
              </div>
              <button className="btn btn-secondary full-width mt-2" onClick={() => onAddToCart(product)}>PRE-ORDER NOW</button>
            </div>
          </div>
        ))}
      </div>

      {quickView && (
        <div className="quick-view-modal">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setQuickView(null)}><X size={24} /></button>
            <div className="modal-grid">
              <div className="modal-image"><img src={quickView.image} alt={quickView.name} /></div>
              <div className="modal-details">
                <h2>{quickView.name}</h2>
                <p className="price text-xl">{quickView.price}</p>
                <p className="desc mt-2">{quickView.desc}</p>
                <div className="mt-2">
                  <strong>Key Ingredients:</strong> {quickView.ingredients.join(', ')}
                </div>
                <div className="modal-actions mt-4">
                  <button className="btn btn-primary full-width mb-1" onClick={() => { onAddToCart(quickView); setQuickView(null); }}>PRE-ORDER NOW</button>
                  <button className="btn btn-secondary full-width">View on Amazon</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductCatalog;
