import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, User } from 'lucide-react';
import api from '../api';

const Navbar = ({ user }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // Best effort to clear session on backend, wait for it or just proceed
      await api.post('/api/users/logout').catch(() => {});
    } finally {
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  return (
    <div className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'white', padding: '0.5rem 1rem', borderRadius: '50px', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ background: 'var(--primary)', color: 'white', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={16} />
          </div>
          <span style={{ fontWeight: '500', fontSize: '0.875rem' }}>{user?.name || 'User'}</span>
          <span className="badge badge-neutral" style={{ marginLeft: '0.5rem', fontSize: '0.7rem' }}>
            {user?.role}
          </span>
        </div>
        <div style={{ width: '1px', height: '24px', background: 'var(--border)' }}></div>
        <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem', background: 'transparent' }}>
          <LogOut size={16} />
          <span style={{ transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color='var(--danger)'} onMouseOut={e => e.target.style.color='var(--text-muted)'}>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
