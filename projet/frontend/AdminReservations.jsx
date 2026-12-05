import React, { useEffect, useState, useCallback } from 'react';
import { reservationAPI } from '../../api';
import { Badge, Card, Spinner } from '../../components/UI';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const css = `
.admin-res h1 { font-size: 1.3rem; font-weight: 700; color: var(--gray-900); margin-bottom: 28px; }
.res-filters { display: flex; gap: 10px; margin-bottom: 20px; flex-wrap: wrap; }
.filter-chip { padding: 7px 16px; border-radius: 20px; border: 1.5px solid var(--gray-200); background: var(--white); font-size: .8125rem; font-weight: 500; cursor: pointer; font-family: var(--font); color: var(--gray-600); transition: all .15s; }
.filter-chip.active { background: var(--blue); border-color: var(--blue); color: var(--white); }
`;

function injectOnce(id, c) {
  if (!document.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = c; document.head.appendChild(s); }
}
injectOnce('admin-res-css', css);

const STATUS_FILTERS = [
  { id: 'all', label: 'Toutes' },
  { id: 'confirmed', label: '✅ Validées' },
  { id: 'pending', label: '⏳ En attente' },
  { id: 'used', label: '🍽 Consommées' },
  { id: 'cancelled', label: '❌ Annulées' },
];

function statusBadge(s) {
  const m = { confirmed: ['green', 'Confirmé'], pending: ['orange', 'En attente'], cancelled: ['gray', 'Annulé'], used: ['blue', 'Consommé'] };
  const [v, l] = m[s] || ['gray', s];
  return <Badge variant={v}>{l}</Badge>;
}

export default function AdminReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const params = filter !== 'all' ? { status: filter } : {};
    setLoading(true);
    reservationAPI.getAll(params)
      .then(r => setReservations(r.data?.reservations || r.data || []))
      .catch(() => setReservations([]))
      .finally(() => setLoading(false));
  }, [filter]);

  return (
    <div className="admin-res fade-up">
      <h1>Réservations</h1>
      <div className="res-filters">
        {STATUS_FILTERS.map(f => (
          <button key={f.id} className={`filter-chip ${filter === f.id ? 'active' : ''}`}
            onClick={() => setFilter(f.id)}>{f.label}</button>
        ))}
      </div>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Étudiant</th>
                <th>Plat</th>
                <th>Date</th>
                <th>Créneau</th>
                <th>Prix</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: 32 }}><Spinner /></td></tr>
              ) : reservations.length === 0 ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: 32, color: 'var(--gray-400)' }}>Aucune réservation</td></tr>
              ) : reservations.map((r, i) => (
                <tr key={r._id || i}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--blue-light)', color: 'var(--blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.7rem', fontWeight: 700 }}>
                        {(r.student?.name || r.studentName || 'ET').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                      </div>
                      <span style={{ fontWeight: 500 }}>{r.student?.name || r.studentName || '—'}</span>
                    </div>
                  </td>
                  <td>{r.menu?.name || r.menuName || '—'}</td>
                  <td>{r.date ? format(new Date(r.date), 'd MMM yyyy', { locale: fr }) : '—'}</td>
                  <td>{r.slot === 'dinner' ? '🌙 Dîner' : '🍛 Déjeuner'}</td>
                  <td style={{ fontFamily: 'var(--mono)', fontWeight: 600 }}>{Number(r.price || r.menu?.price || 0).toFixed(3)} DT</td>
                  <td>{statusBadge(r.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
