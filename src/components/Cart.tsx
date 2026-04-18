import { X, Plus, Minus, Trash2 } from 'lucide-react';

export interface CartItem {
  id: number;
  name: string;
  price: string;
  quantity: number;
  image: string;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
}

const Cart = ({ isOpen, onClose, items, onUpdateQuantity, onRemoveItem }: CartProps) => {
  if (!isOpen) return null;

  const extractPrice = (priceStr: string): number => {
    const numStr = priceStr.replace(/[₹,]/g, '');
    return parseInt(numStr) || 0;
  };

  const totalPrice = items.reduce((sum, item) => {
    return sum + (extractPrice(item.price) * item.quantity);
  }, 0);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <div className="cart-overlay" onClick={onClose}></div>
      <div className="cart-modal">
        <div className="cart-header">
          <h2>Shopping Bag</h2>
          <button className="cart-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {items.length > 0 ? (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <h3>{item.name}</h3>
                    <p className="cart-item-price">{item.price}</p>
                    <div className="cart-item-actions">
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="qty-display">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus size={16} />
                      </button>
                      <button
                        className="remove-btn"
                        onClick={() => onRemoveItem(item.id)}
                        title="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span>Total Items:</span>
                <span>{totalItems}</span>
              </div>
              <div className="summary-row total">
                <span>Total Price:</span>
                <span>₹{totalPrice.toLocaleString('en-IN')}</span>
              </div>
              <button className="btn btn-primary full-width mt-2">Proceed to Checkout</button>
            </div>
          </>
        ) : (
          <div className="cart-empty">
            <p>Your shopping bag is empty</p>
            <p className="cart-empty-subtext">Add some botanical products to get started!</p>
            <button className="btn btn-primary mt-4" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
