import React, { useState, useEffect } from 'react';
import { ShieldCheck, Users, Activity, ShieldAlert, Ban, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../api';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (activeTab === 'users') fetchUsers();
    else if (activeTab === 'transactions') fetchTransactions('/api/admin/transactions');
    else if (activeTab === 'suspicious') fetchTransactions('/api/admin/suspicious');
  }, [activeTab]);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const { data } = await api.get('/api/admin/users');
      setUsers(data);
    } catch {
      toast.error('Failed to load users');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTransactions = async (endpoint) => {
    setIsLoading(true);
    try {
      const { data } = await api.get(endpoint);
      setTransactions(Object.values(data).sort((a, b) => new Date(b.date) - new Date(a.date)));
    } catch {
      toast.error('Failed to load transactions');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBlockToggle = async (email, isBlocked) => {
    try {
      if (isBlocked) {
        await api.put(`/api/admin/unblock?email=${email}`);
        toast.success(`User ${email} unblocked`);
      } else {
        await api.put(`/api/admin/block?email=${email}`);
        toast.warning(`User ${email} blocked`);
      }
      fetchUsers(); // Refresh list after status change
    } catch {
      toast.error('Operation failed');
    }
  };

  const tabs = [
    { id: 'users', label: 'All Users', icon: <Users size={18} /> },
    { id: 'transactions', label: 'All Transactions', icon: <Activity size={18} /> },
    { id: 'suspicious', label: 'Suspicious Activity', icon: <ShieldAlert size={18} /> }
  ];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ background: '#FEE2E2', color: 'var(--danger)', padding: '0.75rem', borderRadius: '50%' }}>
          <ShieldCheck size={28} />
        </div>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '600' }}>System Administrator</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage users and monitor transaction security</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: 'transparent',
              padding: '1rem 1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '1rem',
              fontWeight: '500',
              color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-muted)',
              borderBottom: activeTab === tab.id ? '3px solid var(--primary)' : '3px solid transparent',
              transition: 'all 0.2s'
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="table-container">
        {isLoading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading records...</div>
        ) : activeTab === 'users' ? (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Account #</th>
                <th>Balance</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: '500' }}>{u.name}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{u.email}</td>
                  <td>{u.phone || 'N/A'}</td>
                  <td style={{ fontFamily: 'monospace' }}>{u.accountNumber}</td>
                  <td style={{ fontWeight: '600' }}>${(u.balance || 0).toFixed(2)}</td>
                  <td>
                    {u.blocked ? <span className="badge badge-danger">Blocked</span> : <span className="badge badge-success">Active</span>}
                  </td>
                  <td>
                    <button 
                      onClick={() => handleBlockToggle(u.email, u.blocked)}
                      className={`btn ${u.blocked ? 'btn-success' : 'btn-danger'}`}
                      style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}
                    >
                      {u.blocked ? <><CheckCircle size={14} /> Unblock</> : <><Ban size={14} /> Block</>}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Transaction ID</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Suspicious</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, i) => (
                <tr key={i}>
                  <td style={{ color: 'var(--text-muted)' }}>{new Date(tx.date).toLocaleString()}</td>
                  <td style={{ fontFamily: 'monospace' }}>{tx.id || tx.transactionId || `#${i+1000}`}</td>
                  <td>
                    <span style={{ fontWeight: '500', color: tx.type === 'CREDIT' ? 'var(--success)' : 'var(--text-main)' }}>
                      {tx.type} {tx.type === 'CREDIT' ? '↓' : '↑'}
                    </span>
                  </td>
                  <td style={{ fontWeight: '600' }}>${(tx.amount || 0).toFixed(2)}</td>
                  <td><span className={`badge ${tx.status === 'COMPLETED' || tx.status === 'SUCCESS' ? 'badge-success' : 'badge-neutral'}`}>{tx.status}</span></td>
                  <td>{tx.suspicious ? <span className="badge badge-danger">Yes</span> : <span className="badge badge-neutral">No</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!isLoading && activeTab === 'users' && users.length === 0 && <div style={{ padding: '2rem', textAlign: 'center' }}>No users found</div>}
        {!isLoading && activeTab !== 'users' && transactions.length === 0 && <div style={{ padding: '2rem', textAlign: 'center' }}>No transactions found</div>}
      </div>
    </div>
  );
};

export default AdminDashboard;
