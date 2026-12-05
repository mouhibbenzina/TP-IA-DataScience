import React from 'react';

const styles = `
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 0 20px; height: 42px; border-radius: var(--radius);
  font-size: .875rem; font-weight: 600; letter-spacing: .01em;
  transition: all .18s ease; cursor: pointer; border: none; font-family: var(--font);
  white-space: nowrap;
}
.btn:disabled { opacity: .5; cursor: not-allowed; }
.btn-primary { background: var(--blue); color: var(--white); box-shadow: var(--shadow-blue); }
.btn-primary:hover:not(:disabled) { background: var(--blue-mid); transform: translateY(-1px); box-shadow: 0 6px 24px rgba(24,95,165,.35); }
.btn-secondary { background: var(--white); color: var(--blue); border: 1.5px solid var(--blue); }
.btn-secondary:hover:not(:disabled) { background: var(--blue-xlight); }
.btn-ghost { background: transparent; color: var(--gray-600); }
.btn-ghost:hover:not(:disabled) { background: var(--gray-100); color: var(--gray-800); }
.btn-danger { background: var(--red); color: var(--white); }
.btn-danger:hover:not(:disabled) { background: #7e2020; }
.btn-sm { height: 34px; padding: 0 14px; font-size: .8125rem; }
.btn-lg { height: 50px; padding: 0 28px; font-size: 1rem; border-radius: var(--radius-lg); }
.btn-full { width: 100%; }

.input-group { display: flex; flex-direction: column; gap: 6px; }
.input-label { font-size: .8125rem; font-weight: 600; color: var(--gray-600); letter-spacing: .02em; text-transform: uppercase; }
.input-field {
  height: 44px; padding: 0 14px; border-radius: var(--radius);
  border: 1.5px solid var(--gray-200); background: var(--white);
  font-size: .9rem; color: var(--gray-800); width: 100%;
  transition: border-color .15s, box-shadow .15s;
}
.input-field:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(24,95,165,.1); }
.input-field::placeholder { color: var(--gray-400); }
.input-field.error { border-color: var(--red); }
.input-error { font-size: .8rem; color: var(--red); margin-top: 4px; }
.input-hint { font-size: .8rem; color: var(--gray-400); margin-top: 4px; }

.badge {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 3px 10px; border-radius: 20px; font-size: .75rem; font-weight: 600;
}
.badge-blue { background: var(--blue-light); color: var(--blue); }
.badge-green { background: var(--green-light); color: var(--green); }
.badge-orange { background: var(--orange-light); color: var(--orange); }
.badge-red { background: var(--red-light); color: var(--red); }
.badge-gray { background: var(--gray-100); color: var(--gray-500); }

.card {
  background: var(--white); border-radius: var(--radius-lg);
  border: 1px solid var(--gray-200); box-shadow: var(--shadow-sm);
  padding: 24px;
}
.card-hover { transition: box-shadow .2s, transform .2s; }
.card-hover:hover { box-shadow: var(--shadow); transform: translateY(-2px); }

.spinner {
  width: 20px; height: 20px; border: 2.5px solid currentColor;
  border-right-color: transparent; border-radius: 50%;
  animation: spin .6s linear infinite; display: inline-block;
}
.spinner-lg { width: 32px; height: 32px; border-width: 3px; }

.modal-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,.5); backdrop-filter: blur(4px);
  display: flex; align-items: center; justify-content: center;
  z-index: 1000; padding: 20px; animation: fadeIn .2s ease;
}
.modal-box {
  background: var(--white); border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg); max-width: 520px; width: 100%;
  max-height: 90vh; overflow-y: auto; animation: fadeUp .25s ease;
}
.modal-header { padding: 24px 28px 0; display: flex; align-items: center; justify-content: space-between; }
.modal-title { font-size: 1.1rem; font-weight: 700; color: var(--gray-900); }
.modal-body { padding: 20px 28px; }
.modal-footer { padding: 0 28px 24px; display: flex; gap: 10px; justify-content: flex-end; }
.modal-close { width: 32px; height: 32px; border-radius: 50%; background: var(--gray-100); display: flex; align-items: center; justify-content: center; cursor: pointer; border: none; color: var(--gray-500); transition: background .15s; }
.modal-close:hover { background: var(--gray-200); color: var(--gray-700); }

.divider { height: 1px; background: var(--gray-200); margin: 16px 0; }
.text-center { text-align: center; }
.flex { display: flex; }
.items-center { align-items: center; }
.gap-2 { gap: 8px; }
.gap-3 { gap: 12px; }

.empty-state { text-align: center; padding: 48px 24px; color: var(--gray-400); }
.empty-state-icon { font-size: 2.5rem; margin-bottom: 12px; opacity: .5; }
.empty-state-text { font-size: .9rem; }

.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: .875rem; }
th { text-align: left; padding: 12px 16px; font-size: .75rem; font-weight: 700; color: var(--gray-500); text-transform: uppercase; letter-spacing: .06em; border-bottom: 1px solid var(--gray-200); background: var(--gray-50); }
td { padding: 13px 16px; border-bottom: 1px solid var(--gray-100); color: var(--gray-700); vertical-align: middle; }
tr:last-child td { border-bottom: none; }
tbody tr { transition: background .12s; }
tbody tr:hover { background: var(--gray-50); }

.avatar {
  width: 34px; height: 34px; border-radius: 50%; background: var(--blue-light);
  color: var(--blue); font-size: .75rem; font-weight: 700;
  display: inline-flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}

.skeleton { background: linear-gradient(90deg, var(--gray-100) 25%, var(--gray-200) 50%, var(--gray-100) 75%); background-size: 400% 100%; animation: skeleton 1.4s ease infinite; border-radius: var(--radius); }
@keyframes skeleton { 0% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }

.page-loader { display: flex; align-items: center; justify-content: center; height: 60vh; }
`;

const injected = {};
function injectStyles(id, css) {
  if (injected[id]) return;
  const el = document.createElement('style');
  el.textContent = css;
  document.head.appendChild(el);
  injected[id] = true;
}

injectStyles('ui-components', styles);

export function Button({ children, variant = 'primary', size, full, loading, className = '', ...props }) {
  const cls = ['btn', `btn-${variant}`, size && `btn-${size}`, full && 'btn-full', className].filter(Boolean).join(' ');
  return (
    <button className={cls} disabled={loading || props.disabled} {...props}>
      {loading && <span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />}
      {children}
    </button>
  );
}

export function Input({ label, error, hint, className = '', containerClass = '', ...props }) {
  return (
    <div className={`input-group ${containerClass}`}>
      {label && <label className="input-label">{label}</label>}
      <input className={`input-field ${error ? 'error' : ''} ${className}`} {...props} />
      {error && <span className="input-error">{error}</span>}
      {hint && !error && <span className="input-hint">{hint}</span>}
    </div>
  );
}

export function Badge({ children, variant = 'blue', className = '' }) {
  return <span className={`badge badge-${variant} ${className}`}>{children}</span>;
}

export function Card({ children, className = '', hover, ...props }) {
  return <div className={`card ${hover ? 'card-hover' : ''} ${className}`} {...props}>{children}</div>;
}

export function Spinner({ size }) {
  return <span className={`spinner${size === 'lg' ? ' spinner-lg' : ''}`} />;
}

export function Modal({ open, onClose, title, children, footer }) {
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-header">
          <span className="modal-title">{title}</span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

export function Avatar({ name = '' }) {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  return <span className="avatar">{initials}</span>;
}

export function EmptyState({ icon = '📭', text = 'Aucune donnée disponible' }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">{icon}</div>
      <div className="empty-state-text">{text}</div>
    </div>
  );
}

export function PageLoader() {
  return <div className="page-loader"><Spinner size="lg" /></div>;
}
