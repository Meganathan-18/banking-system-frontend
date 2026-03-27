import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowDownCircle, Send, History, Users, Activity, ShieldAlert, Wallet } from 'lucide-react';

const Sidebar = ({ role }) => {
  const isAdmin = role === 'ADMIN';

  const userLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Deposit', path: '/deposit', icon: <ArrowDownCircle size={20} /> },
    { name: 'Transfer', path: '/transfer', icon: <Send size={20} /> },
    { name: 'Transactions', path: '/history', icon: <History size={20} /> },
  ];

  const adminLinks = [
    { name: 'Admin Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'All Users', path: '/admin/users', icon: <Users size={20} /> },
    { name: 'All Transactions', path: '/admin/transactions', icon: <Activity size={20} /> },
    { name: 'Suspicious Activity', path: '/admin/suspicious', icon: <ShieldAlert size={20} /> },
  ];

  const links = isAdmin ? adminLinks : userLinks;

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <Wallet color="var(--primary)" size={28} />
        <span>Bank System</span>
      </div>
      <div className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
          >
            {link.icon}
            {link.name}
          </NavLink>
        ))}
      </div>
      <div style={{ padding: '1.5rem', fontSize: '0.75rem', color: 'var(--text-muted)', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        © 2026 AntiGravity Bank
      </div>
    </div>
  );
};

export default Sidebar;
