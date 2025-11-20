import { useAppSelector, useAppDispatch } from '../store/hooks';
import { removeFromWishlist } from '../store/slices/wishlistSlice';
import { addToCart } from '../store/slices/cartSlice';
import { useNavigate } from 'react-router-dom';
import '../styles/Wishlist.css';

const Wishlist = () => {
  const { items } = useAppSelector((state) => state.wishlist);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleRemove = (id: number) => {
    dispatch(removeFromWishlist(id));
  };

  const handleMoveToCart = (product: typeof items[0]) => {
    dispatch(addToCart(product));
    dispatch(removeFromWishlist(product.id));
  };

  if (items.length === 0) {
    return (
      <div className="wishlist-container">
        <h1>My Wishlist</h1>
        <div className="empty-wishlist">
          <p>Your wishlist is empty</p>
          <button onClick={() => navigate('/store')} className="btn btn-primary">
            Go to Store
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-container">
      <h1>My Wishlist</h1>
      
      <div className="wishlist-items">
        {items.map((item) => (
          <div key={item.id} className="wishlist-item">
            <img src={item.image} alt={item.title} className="wishlist-item-image" />
            
            <div className="wishlist-item-details">
              <h3>{item.title}</h3>
              <p className="wishlist-item-category">{item.category}</p>
              <p className="wishlist-item-description">{item.description}</p>
              <p className="wishlist-item-price">${item.price.toFixed(2)}</p>
            </div>

            <div className="wishlist-item-actions">
              <button onClick={() => handleMoveToCart(item)} className="btn btn-primary">
                Move to Cart
              </button>
              <button onClick={() => handleRemove(item.id)} className="btn btn-remove">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;

