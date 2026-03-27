import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { History } from 'lucide-react';
import api from '../api';

const TransactionHistoryPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await api.get('/api/transactions/history');
      // Sort by date descending if the backend doesn't already
      // The backend returns a ResponseDTO { message: "...", data: [...] }
      const historyList = response.data.data || [];
      const sorted = historyList.sort((a, b) => new Date(b.date) - new Date(a.date));
      setTransactions(sorted);
    } catch (error) {
      toast.error('Failed to load transaction history');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    if (status === 'COMPLETED' || status === 'SUCCESS') return <span className="badge badge-success">Completed</span>;
    if (status === 'PENDING') return <span className="badge badge-warning">Pending</span>;
    if (status === 'FAILED') return <span className="badge badge-danger">Failed</span>;
    return <span className="badge badge-neutral">{status}</span>;
  };

  const maskEmail = (email) => {
    if (!email) return 'N/A';
    const [name, domain] = email.split('@');
    return `${name.substring(0, 2)}***@${domain}`;
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ background: '#D1FAE5', color: 'var(--success)', padding: '0.75rem', borderRadius: '50%' }}>
          <History size={28} />
        </div>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Transaction History</h1>
          <p style={{ color: 'var(--text-muted)' }}>View your recent account activity</p>
        </div>
      </div>

      <div className="table-container">
        {isLoading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading transactions...</div>
        ) : transactions.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No transactions found for this account.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Other Party</th>
                <th>Status</th>
                <th>Suspicious</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id || tx.transactionId}>
                  <td style={{ color: 'var(--text-muted)' }}>{new Date(tx.date).toLocaleDateString()} {new Date(tx.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                  <td>
                    <span style={{ fontWeight: '500', color: tx.type === 'CREDIT' ? 'var(--success)' : 'var(--text-main)' }}>
                      {tx.type} {tx.type === 'CREDIT' ? '↓' : '↑'}
                    </span>
                  </td>
                  <td style={{ fontWeight: '600' }}>${tx.amount.toFixed(2)}</td>
                  <td>
                    <div>{tx.otherPersonName || 'System'}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{maskEmail(tx.otherPersonEmail)}</div>
                  </td>
                  <td>{getStatusBadge(tx.status)}</td>
                  <td>
                    {tx.suspicious ? <span className="badge badge-danger">Yes</span> : <span className="badge badge-neutral">No</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default TransactionHistoryPage;
