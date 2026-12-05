import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const css = `
.student-layout { display: flex; min-height: 100vh; background: var(--gray-50); }
.student-sidebar {
  width: 240px; min-width: 240px; background: var(--white);
  border-right: 1px solid var(--gray-200); display: flex; flex-direction: column;
  padding: 0; position: sticky; top: 0; height: 100vh; overflow-y: auto;
}
@media(max-width: 768px) { .student-sidebar { display: none; } }
.sidebar-logo { padding: 24px 20px 20px; border-bottom: 1px solid var(--gray-100); }
.sidebar-logo-mark { font-size: 1.15rem; font-weight: 700; color: var(--blue); letter-spacing: -.02em; }
.sidebar-logo-sub { font-size: .75rem; color: var(--gray-400); margin-top: 2px; }
.sidebar-nav { padding: 12px 10px; flex: 1; }
.sidebar-nav-item {
  display: flex; align-items: center; gap: 10px; padding: 10px 12px;
  border-radius: var(--radius); font-size: .875rem; font-weight: 500;
  color: var(--gray-600); transition: all .15s; text-decoration: none;
  margin-bottom: 2px;
}
.sidebar-nav-item:hover { background: var(--gray-100); color: var(--gray-800); }
.sidebar-nav-item.active { background: var(--blue-light); color: var(--blue); }
.sidebar-nav-item .nav-icon { width: 20px; text-align: center; font-size: 1rem; }
.sidebar-footer { padding: 16px; border-top: 1px solid var(--gray-100); }
.sidebar-user { display: flex; align-items: center; gap: 10px; }
.sidebar-user-name { font-size: .875rem; font-weight: 600; color: var(--gray-800); }
.sidebar-user-role { font-size: .75rem; color: var(--gray-400); }
.sidebar-logout { margin-top: 10px; width: 100%; text-align: left; background: none; border: none; color: var(--gray-500); font-size: .8125rem; cursor: pointer; padding: 8px 12px; border-radius: var(--radius); display: flex; align-items: center; gap: 8px; font-family: var(--font); transition: background .15s; }
.sidebar-logout:hover { background: var(--red-light); color: var(--red); }

.student-main { flex: 1; overflow: auto; }
.student-content { max-width: 900px; margin: 0 auto; padding: 32px 28px; }
@media(max-width:600px) { .student-content { padding: 20px 16px; } }

.mobile-nav {
  display: none; position: fixed; bottom: 0; left: 0; right: 0;
  background: var(--white); border-top: 1px solid var(--gray-200);
  z-index: 100; padding: 6px 0 8px;
}
@media(max-width:768px) { .mobile-nav { display: flex; } }
.mobile-nav-item {
  flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px;
  font-size: .65rem; font-weight: 500; color: var(--gray-400);
  text-decoration: none; transition: color .15s; padding: 4px 0;
}
.mobile-nav-item .mn-icon { font-size: 1.2rem; }
.mobile-nav-item.active { color: var(--blue); }
`;

function injectOnce(id, c) {
  if (!document.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = c; document.head.appendChild(s); }
}
injectOnce('student-layout-css', css);

const navItems = [
  { to: '/dashboard', icon: '⌂', label: 'Accueil' },
  { to: '/menus', icon: '🍽', label: 'Menus' },
  { to: '/reserver', icon: '+', label: 'Réserver' },
  { to: '/qrcode', icon: '◎', label: 'QR Code' },
  { to: '/compte', icon: '○', label: 'Mon compte' },
];

export default function StudentLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  const avatarInitials = (user?.name || '').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="student-layout">
      <aside className="student-sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-mark">🍽 Resto-Connect</div>
          <div className="sidebar-logo-sub">Restaurant Universitaire</div>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `sidebar-nav-item${isActive ? ' active' : ''}`}>
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--blue-light)', color: 'var(--blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.75rem', fontWeight: 700 }}>
              {avatarInitials}
            </div>
            <div>
              <div className="sidebar-user-name">{user?.name}</div>
              <div className="sidebar-user-role">Étudiant</div>
            </div>
          </div>
          <button className="sidebar-logout" onClick={handleLogout}>
            ← Se déconnecter
          </button>
        </div>
      </aside>

      <main className="student-main">
        <div className="student-content">
          <Outlet />
        </div>
      </main>

      <nav className="mobile-nav">
        {navItems.map(item => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => `mobile-nav-item${isActive ? ' active' : ''}`}>
            <span className="mn-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
