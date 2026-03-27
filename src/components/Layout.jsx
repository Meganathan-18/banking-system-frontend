import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="app-layout">
      <Sidebar role={user.role} />
      <div className="main-content">
        <Navbar user={user} />
        <div style={{ animation: 'slideUp 0.3s ease-out' }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
