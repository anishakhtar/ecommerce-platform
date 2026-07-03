import React, { useState } from 'react';
import { FiShoppingCart, FiPlus, FiMinus, FiTrash2, FiX, FiArrowLeft } from 'react-icons/fi';

const products = [
  { id: 1, name: 'Wireless Headphones', price: 79.99, image: 'https://picsum.photos/seed/headphones/400/400', category: 'Electronics' },
  { id: 2, name: 'Leather Backpack', price: 59.99, image: 'https://picsum.photos/seed/backpack/400/400', category: 'Accessories' },
  { id: 3, name: 'Running Shoes', price: 129.99, image: 'https://picsum.photos/seed/shoes/400/400', category: 'Footwear' },
  { id: 4, name: 'Smart Watch', price: 199.99, image: 'https://picsum.photos/seed/watch/400/400', category: 'Electronics' },
  { id: 5, name: 'Cotton T-Shirt', price: 24.99, image: 'https://picsum.photos/seed/tshirt/400/400', category: 'Clothing' },
  { id: 6, name: 'Ceramic Mug', price: 14.99, image: 'https://picsum.photos/seed/mug/400/400', category: 'Home' },
  { id: 7, name: 'Sunglasses', price: 49.99, image: 'https://picsum.photos/seed/sunglasses/400/400', category: 'Accessories' },
  { id: 8, name: 'Denim Jacket', price: 89.99, image: 'https://picsum.photos/seed/jacket/400/400', category: 'Clothing' },
];

const ECommerceDemo = ({ onBack }) => {
  const [cart, setCart] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', address: '', city: '', zip: '' });

  const addToCart = (product) => {
    setCart((prev) => ({
      ...prev,
      [product.id]: { ...product, quantity: (prev[product.id]?.quantity || 0) + 1 },
    }));
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) => {
      const newQty = prev[id].quantity + delta;
      if (newQty <= 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: { ...prev[id], quantity: newQty } };
    });
  };

  const removeFromCart = (id) => {
    const { [id]: _, ...rest } = cart;
    setCart(rest);
  };

  const cartItems = Object.values(cart);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckoutChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const placeOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    setCheckoutStep(null);
  };

  const handleBackToShop = () => {
    setCart({});
    setOrderPlaced(false);
    setCheckoutStep(null);
    setIsCartOpen(false);
  };

  return (
    <section className="ecommerce-demo">
      <div className="container">
        <div className="demo-header">
          <button className="btn-back" onClick={onBack}>
            <FiArrowLeft size={20} /> Back to Portfolio
          </button>
          <h2 className="section-title">E-Commerce Platform Demo</h2>
          <p className="section-subtitle">A fully functional shopping experience built with React</p>
        </div>

        {orderPlaced ? (
          <div className="order-confirmation">
            <div className="confirmation-card">
              <div className="confirmation-icon">✓</div>
              <h3>Order Placed Successfully!</h3>
              <p>Thank you, {formData.name}! Your order of <strong>${cartTotal.toFixed(2)}</strong> has been confirmed.</p>
              <p className="confirmation-email">A receipt has been sent to {formData.email}</p>
              <button className="btn btn-primary" onClick={handleBackToShop}>Continue Shopping</button>
            </div>
          </div>
        ) : checkoutStep === 'checkout' ? (
          <div className="checkout-form">
            <h3>Checkout</h3>
            <div className="checkout-summary">
              {cartItems.map((item) => (
                <div key={item.id} className="checkout-item">
                  <img src={item.image} alt={item.name} />
                  <span>{item.name} x{item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="checkout-total"><strong>Total: ${cartTotal.toFixed(2)}</strong></div>
            </div>
            <form onSubmit={placeOrder}>
              <div className="form-row">
                <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleCheckoutChange} required />
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleCheckoutChange} required />
              </div>
              <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleCheckoutChange} required />
              <div className="form-row">
                <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleCheckoutChange} required />
                <input type="text" name="zip" placeholder="ZIP Code" value={formData.zip} onChange={handleCheckoutChange} required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 16 }}>Place Order - ${cartTotal.toFixed(2)}</button>
            </form>
          </div>
        ) : (
          <>
            <div className="demo-controls">
              <div className="cart-summary" onClick={() => setIsCartOpen(true)}>
                <FiShoppingCart size={22} />
                <span className="cart-count">{cartCount}</span>
                <span className="cart-total-text">${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="product-grid">
              {products.map((product) => {
                const inCart = cart[product.id];
                return (
                  <div key={product.id} className="product-card">
                    <div className="product-image-wrapper">
                      <img src={product.image} alt={product.name} />
                      <span className="product-category">{product.category}</span>
                    </div>
                    <div className="product-info">
                      <h3>{product.name}</h3>
                      <p className="product-price">${product.price.toFixed(2)}</p>
                      <button className="btn btn-primary add-to-cart-btn" onClick={() => addToCart(product)}>
                        {inCart ? 'Add More' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {isCartOpen && (
          <div className="cart-sidebar-overlay" onClick={() => setIsCartOpen(false)}>
            <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
              <div className="cart-sidebar-header">
                <h3>Shopping Cart ({cartCount})</h3>
                <button className="cart-close" onClick={() => setIsCartOpen(false)}><FiX size={22} /></button>
              </div>
              {cartItems.length === 0 ? (
                <div className="cart-empty">
                  <FiShoppingCart size={48} />
                  <p>Your cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cartItems.map((item) => (
                      <div key={item.id} className="cart-item">
                        <img src={item.image} alt={item.name} />
                        <div className="cart-item-details">
                          <h4>{item.name}</h4>
                          <p>${item.price.toFixed(2)}</p>
                          <div className="cart-qty-controls">
                            <button onClick={() => updateQuantity(item.id, -1)}><FiMinus size={14} /></button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)}><FiPlus size={14} /></button>
                          </div>
                        </div>
                        <div className="cart-item-total">
                          <p>${(item.price * item.quantity).toFixed(2)}</p>
                          <button className="cart-remove" onClick={() => removeFromCart(item.id)}><FiTrash2 size={16} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="cart-footer">
                    <div className="cart-total-row">
                      <span>Total</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => { setIsCartOpen(false); setCheckoutStep('checkout'); }}>
                      Proceed to Checkout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ECommerceDemo;

