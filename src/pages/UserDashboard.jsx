import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Wallet, ArrowDownCircle, Send, History } from 'lucide-react';
import api from '../api';

const UserDashboard = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
  const [loading, setLoading] = useState(false);

  // Normally we would refetch user balance here to keep it up to date
  // For now we simulate or use the stored value, assuming backend doesn't have a specific point for fetching current user
  // We can fetch from API history to recalculate or just rely on stored and local updates if the API has a /api/users/me (not specified)

  return (
    <div>
      <h1 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '0.25rem' }}>
        Welcome back, {user.name} 👋
      </h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        Here is what's happening with your account today.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%)', color: 'white' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '500', opacity: 0.9 }}>Current Balance</h3>
            <Wallet size={24} opacity={0.8} />
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: '700', letterSpacing: '-0.02em' }}>
            ${user.balance?.toLocaleString('en-US', { minimumFractionDigits: 2 }) || '0.00'}
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '500' }}>Account Number</h3>
            <CreditCard size={24} />
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: '600', letterSpacing: '0.1em', fontFamily: 'monospace' }}>
            {user.accountNumber || '**** **** **** 1234'}
          </div>
        </div>
      </div>

      <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Quick Actions</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <Link to="/deposit" className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '2rem', transition: 'all 0.2s', textDecoration: 'none', color: 'inherit' }} onMouseOver={e => e.currentTarget.style.transform='translateY(-4px)'} onMouseOut={e => e.currentTarget.style.transform='none'}>
          <div style={{ background: '#E0E7FF', color: 'var(--primary)', padding: '1rem', borderRadius: '50%' }}>
            <ArrowDownCircle size={32} />
          </div>
          <span style={{ fontWeight: '600' }}>Make a Deposit</span>
        </Link>
        <Link to="/transfer" className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '2rem', transition: 'all 0.2s', textDecoration: 'none', color: 'inherit' }} onMouseOver={e => e.currentTarget.style.transform='translateY(-4px)'} onMouseOut={e => e.currentTarget.style.transform='none'}>
          <div style={{ background: '#FEF3C7', color: 'var(--warning)', padding: '1rem', borderRadius: '50%' }}>
            <Send size={32} />
          </div>
          <span style={{ fontWeight: '600' }}>Transfer Funds</span>
        </Link>
        <Link to="/history" className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '2rem', transition: 'all 0.2s', textDecoration: 'none', color: 'inherit' }} onMouseOver={e => e.currentTarget.style.transform='translateY(-4px)'} onMouseOut={e => e.currentTarget.style.transform='none'}>
          <div style={{ background: '#D1FAE5', color: 'var(--success)', padding: '1rem', borderRadius: '50%' }}>
            <History size={32} />
          </div>
          <span style={{ fontWeight: '600' }}>View History</span>
        </Link>
      </div>
    </div>
  );
};

export default UserDashboard;
