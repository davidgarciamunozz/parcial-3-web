import { useAppSelector, useAppDispatch } from '../store/hooks';
import { removeFromCart, clearCart } from '../store/slices/cartSlice';
import { useNavigate } from 'react-router-dom';
import '../styles/Cart.css';

const Cart = () => {
  const { items } = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleRemove = (id: number) => {
    dispatch(removeFromCart(id));
  };

  const handleCheckout = () => {
    if (window.confirm('Are you sure you want to complete your purchase?')) {
      dispatch(clearCart());
      alert('Purchase completed successfully!');
      navigate('/store');
    }
  };

  if (items.length === 0) {
    return (
      <div className="cart-container">
        <h1>Shopping Cart</h1>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button onClick={() => navigate('/store')} className="btn btn-primary">
            Go to Store
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>
      
      <div className="cart-items">
        {items.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} className="cart-item-image" />
            
            <div className="cart-item-details">
              <h3>{item.title}</h3>
              <p className="cart-item-category">{item.category}</p>
              <p className="cart-item-price">${item.price.toFixed(2)} x {item.quantity}</p>
            </div>

            <div className="cart-item-actions">
              <p className="cart-item-subtotal">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button onClick={() => handleRemove(item.id)} className="btn btn-remove">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-total">
          <span>Total:</span>
          <span className="total-amount">${total.toFixed(2)}</span>
        </div>
        <button onClick={handleCheckout} className="btn btn-checkout">
          Finalizar Compra
        </button>
      </div>
    </div>
  );
};

export default Cart;

