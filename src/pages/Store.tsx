import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { setProducts, setLoading, setError } from '../store/slices/productsSlice';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import '../styles/Store.css';

const Store = () => {
  const dispatch = useAppDispatch();
  const { items: products, loading, error } = useAppSelector((state) => state.products);
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        dispatch(setLoading(true));
        const response = await fetch('https://fakestoreapi.com/products?limit=20');
        const apiProducts = await response.json();
        
        // Merge API products with existing local products
        const localProducts = products.filter(p => p.isLocal);
        const allProducts = [...apiProducts, ...localProducts];
        
        dispatch(setProducts(allProducts));
      } catch (err) {
        dispatch(setError('Failed to fetch products'));
        console.error('Error fetching products:', err);
      }
    };

    // Only fetch if we don't have products yet or only have local products
    if (products.length === 0 || products.every(p => p.isLocal)) {
      fetchProducts();
    }
  }, [dispatch]);

  if (loading) {
    return (
      <div className="store-container">
        <div className="loading">Loading products...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="store-container">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="store-container">
      <div className="store-header">
        <h1>Product Catalog</h1>
        {user?.role === 'manager' && (
          <Link to="/admin/create" className="btn btn-primary">
            + Create New Product
          </Link>
        )}
      </div>

      {products.length === 0 ? (
        <div className="empty-state">
          <p>No products available</p>
          {user?.role === 'manager' && (
            <Link to="/admin/create" className="btn btn-primary">
              Create Your First Product
            </Link>
          )}
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Store;

