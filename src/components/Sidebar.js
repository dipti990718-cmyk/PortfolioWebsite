import { Link, useLocation } from 'react-router-dom';
import React from 'react';

export default function Sidebar() {
  const location = useLocation();
  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Portfolios', path: '/portfolios/focused' },
    { label: 'Experimentals', path: '/experimentals' },
    { label: 'Slack Archives', path: '/archives' },
    { label: 'Refer a friend', path: '/refer' },
    { label: 'Gift a subscription', path: '/gift' },
    { label: 'Account', path: '/account' },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">C.</div>
        <div>
          <div className="brand-name">capitalmind</div>
          <div className="brand-tier">premium</div>
        </div>
      </div>

      <nav className="nav">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="subscriber">
        <div className="avatar">RN</div>
        <div>
          <div className="subscriber-name">CMP1Y</div>
          <div className="subscriber-meta">Valid till Apr 19, 2025</div>
        </div>
      </div>
    </aside>
  );
}
