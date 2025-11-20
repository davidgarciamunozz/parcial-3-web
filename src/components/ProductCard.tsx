import { useAppSelector, useAppDispatch } from '../store/hooks';
import type { Product } from '../store/slices/productsSlice';
import { removeProduct } from '../store/slices/productsSlice';
import { addToCart } from '../store/slices/cartSlice';
import { addToWishlist } from '../store/slices/wishlistSlice';
import '../styles/ProductCard.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(removeProduct(product.id));
    }
  };

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const handleAddToWishlist = () => {
    dispatch(addToWishlist(product));
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" />
        {product.isLocal && <span className="badge-local">Local</span>}
      </div>
      
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description}</p>
        <p className="product-price">${product.price.toFixed(2)}</p>
      </div>

      <div className="product-actions">
        {user?.role === 'manager' && (
          <button onClick={handleDelete} className="btn btn-delete">
            Delete
          </button>
        )}

        {user?.role === 'customer' && (
          <>
            <button onClick={handleAddToCart} className="btn btn-cart">
              Add to Cart
            </button>
            <button onClick={handleAddToWishlist} className="btn btn-wishlist">
              Add to Wishlist
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductCard;

