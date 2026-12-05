import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const css = `
.admin-layout { display: flex; min-height: 100vh; background: var(--gray-50); }
.admin-sidebar {
  width: 220px; min-width: 220px; background: var(--gray-900);
  display: flex; flex-direction: column; position: sticky; top: 0; height: 100vh; overflow-y: auto;
}
@media(max-width:900px) { .admin-sidebar { width: 64px; min-width: 64px; } .admin-sidebar .nav-text { display: none; } .admin-sidebar .sidebar-logo-sub { display: none; } }
.admin-sidebar-logo { padding: 24px 20px 20px; border-bottom: 1px solid rgba(255,255,255,.08); }
.admin-logo-mark { font-size: 1rem; font-weight: 700; color: var(--white); letter-spacing: -.01em; }
.admin-logo-sub { font-size: .7rem; color: rgba(255,255,255,.4); margin-top: 3px; }
.admin-nav { padding: 12px 8px; flex: 1; }
.admin-nav-group-label { font-size: .6rem; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; color: rgba(255,255,255,.3); padding: 14px 12px 6px; }
.admin-nav-item {
  display: flex; align-items: center; gap: 10px; padding: 10px 12px;
  border-radius: var(--radius); font-size: .8375rem; font-weight: 500;
  color: rgba(255,255,255,.55); transition: all .15s; text-decoration: none;
  margin-bottom: 2px;
}
.admin-nav-item:hover { background: rgba(255,255,255,.07); color: var(--white); }
.admin-nav-item.active { background: var(--blue); color: var(--white); }
.admin-nav-item .nav-icon { font-size: 1rem; width: 20px; text-align: center; flex-shrink: 0; }
.admin-sidebar-footer { padding: 14px 8px; border-top: 1px solid rgba(255,255,255,.08); }
.admin-logout-btn { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: var(--radius); color: rgba(255,255,255,.45); cursor: pointer; background: none; border: none; font-family: var(--font); font-size: .8125rem; width: 100%; transition: all .15s; }
.admin-logout-btn:hover { background: rgba(255,0,0,.15); color: #ff8080; }

.admin-main { flex: 1; overflow: auto; }
.admin-topbar { background: var(--white); border-bottom: 1px solid var(--gray-200); padding: 0 28px; height: 56px; display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 10; }
.admin-topbar-title { font-size: .9375rem; font-weight: 700; color: var(--gray-900); }
.admin-topbar-right { display: flex; align-items: center; gap: 12px; }
.admin-user-chip { display: flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 20px; background: var(--gray-100); }
.admin-user-name { font-size: .8125rem; font-weight: 600; color: var(--gray-700); }
.admin-user-badge { font-size: .65rem; font-weight: 700; background: var(--blue); color: var(--white); padding: 2px 7px; border-radius: 10px; }

.admin-content { padding: 28px; }
@media(max-width:600px) { .admin-content { padding: 16px; } }
`;

function injectOnce(id, c) {
  if (!document.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = c; document.head.appendChild(s); }
}
injectOnce('admin-layout-css', css);

const navItems = [
  { to: '/admin', icon: '📊', label: 'Tableau de bord', end: true },
  { to: '/admin/etudiants', icon: '👤', label: 'Étudiants' },
  { to: '/admin/menus', icon: '🍽', label: 'Menus' },
  { to: '/admin/reservations', icon: '📅', label: 'Réservations' },
  { to: '/admin/finances', icon: '💳', label: 'Finances' },
  { to: '/admin/scanner', icon: '📷', label: 'Scanner QR' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <div className="admin-logo-mark">🍽 Resto-Connect</div>
          <div className="admin-logo-sub sidebar-logo-sub">Administration</div>
        </div>
        <nav className="admin-nav">
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to} end={item.end}
              className={({ isActive }) => `admin-nav-item${isActive ? ' active' : ''}`}>
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-text">{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <button className="admin-logout-btn" onClick={handleLogout}>
            <span className="nav-icon">←</span>
            <span className="nav-text">Déconnexion</span>
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <div className="admin-topbar">
          <div className="admin-topbar-title">Resto-Connect · Administration</div>
          <div className="admin-topbar-right">
            <div className="admin-user-chip">
              <span style={{ fontSize: '.8rem' }}>👤</span>
              <span className="admin-user-name">{user?.name}</span>
              <span className="admin-user-badge">Admin</span>
            </div>
          </div>
        </div>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
