import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ArrowDownCircle } from 'lucide-react';
import api from '../api';

const DepositPage = () => {
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleDeposit = async (e) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      toast.error('Please enter a valid amount greater than 0');
      return;
    }

    setIsLoading(true);
    try {
      await api.post('/api/transactions/deposit', { amount: numAmount });
      
      // Update local user state for display purposes
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (user) {
        user.balance = (user.balance || 0) + numAmount;
        localStorage.setItem('user', JSON.stringify(user));
      }
      
      toast.success(`Successfully deposited $${numAmount.toFixed(2)}`);
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Deposit failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
          <div style={{ background: '#E0E7FF', color: 'var(--primary)', padding: '0.75rem', borderRadius: '50%' }}>
            <ArrowDownCircle size={28} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Make a Deposit</h1>
            <p style={{ color: 'var(--text-muted)' }}>Add funds directly to your account</p>
          </div>
        </div>

        <form onSubmit={handleDeposit}>
          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label">Amount (USD)</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: '1.25rem', fontWeight: '500' }}>$</span>
              <input 
                type="number" 
                step="0.01"
                min="0.01"
                className="form-input" 
                placeholder="0.00" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                style={{ paddingLeft: '2.5rem', fontSize: '1.5rem', height: '4rem' }}
                required 
              />
            </div>
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', height: '3.5rem', fontSize: '1.125rem' }} disabled={isLoading}>
            {isLoading ? 'Processing...' : 'Confirm Deposit'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default DepositPage;
