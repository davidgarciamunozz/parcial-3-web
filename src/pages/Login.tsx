import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../store/hooks';
import { login } from '../store/slices/authSlice';
import type { UserRole } from '../store/slices/authSlice';
import '../styles/Login.css';

const Login = () => {
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('customer');
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (name.trim()) {
      dispatch(login({ name: name.trim(), role }));
      navigate('/store');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">TechVault</h1>
        <h2 className="login-subtitle">Inventory System</h2>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Role</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="form-select"
            >
              <option value="customer">Customer</option>
              <option value="manager">Manager</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Enter System
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;

