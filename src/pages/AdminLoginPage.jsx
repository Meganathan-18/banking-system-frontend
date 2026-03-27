import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ShieldCheck } from 'lucide-react';
import api from '../api';

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Assuming successful login doesn't necessarily return standard user info exactly, we adapt
      const response = await api.post('/api/admin/login', { email, password });
      
      localStorage.setItem('user', JSON.stringify({ 
        name: 'Administrator', 
        email, 
        role: 'ADMIN' 
      }));
      
      toast.success('Admin access granted');
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unauthorized access. Verification failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card" style={{ borderTop: '4px solid var(--danger)' }}>
        <div className="auth-header">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', color: 'var(--danger)' }}>
            <ShieldCheck size={40} />
          </div>
          <h1 className="auth-title">Admin Portal</h1>
          <p className="auth-subtitle">Restricted access for system administrators</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Admin Email</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="admin@sys.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label className="form-label">Admin Password</label>
            <input 
              type="password" 
              className="form-input" 
              placeholder="Enter secured password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          
          <button type="submit" className="btn btn-danger" style={{ width: '100%', marginTop: '1rem' }} disabled={isLoading}>
            {isLoading ? 'Authenticating...' : 'Access Portal'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
          <p><Link to="/login" style={{ color: 'var(--text-muted)' }}>← Back to User Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
