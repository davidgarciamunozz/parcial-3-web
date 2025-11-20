import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { logout } from '../store/slices/authSlice';
import '../styles/Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/store" className="navbar-brand">
          TechVault
        </Link>
        
        <div className="navbar-links">
          <Link to="/store" className="nav-link">Store</Link>
          
          {user?.role === 'manager' && (
            <Link to="/admin/create" className="nav-link">Create Product</Link>
          )}
          
          {user?.role === 'customer' && (
            <>
              <Link to="/cart" className="nav-link">
                Cart {cartItems.length > 0 && <span className="badge">{cartItems.length}</span>}
              </Link>
              <Link to="/wishlist" className="nav-link">
                Wishlist {wishlistItems.length > 0 && <span className="badge">{wishlistItems.length}</span>}
              </Link>
            </>
          )}
        </div>

        <div className="navbar-user">
          <span className="user-info">
            {user?.name} ({user?.role})
          </span>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

