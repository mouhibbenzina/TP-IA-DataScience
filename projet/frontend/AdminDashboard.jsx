import React, { useEffect, useState } from 'react';
import { statsAPI, reservationAPI } from '../../api';
import { Badge, Card, Spinner } from '../../components/UI';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const css = `
.admin-dash h1 { font-size: 1.3rem; font-weight: 700; color: var(--gray-900); margin-bottom: 4px; }
.admin-dash .page-sub { font-size: .8125rem; color: var(--gray-400); margin-bottom: 28px; }
.kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 28px; }
@media(max-width:900px) { .kpi-grid { grid-template-columns: repeat(2, 1fr); } }
@media(max-width:500px) { .kpi-grid { grid-template-columns: 1fr 1fr; } }
.kpi-card { background: var(--white); border-radius: var(--radius-lg); border: 1px solid var(--gray-200); padding: 20px; }
.kpi-val { font-size: 2rem; font-weight: 700; letter-spacing: -.03em; font-family: var(--mono); }
.kpi-label { font-size: .75rem; color: var(--gray-500); margin-top: 4px; }
.kpi-trend { font-size: .75rem; margin-top: 8px; color: var(--green); font-weight: 500; }

.admin-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
@media(max-width:860px) { .admin-grid2 { grid-template-columns: 1fr; } }
.section-head { font-size: .8125rem; font-weight: 700; color: var(--gray-700); margin-bottom: 16px; }

.status-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; margin-right: 6px; }
`;

function injectOnce(id, c) {
  if (!document.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = c; document.head.appendChild(s); }
}
injectOnce('admin-dash-css', css);

const FREQ_DATA = [
  { day: 'Lun', count: 287 }, { day: 'Mar', count: 312 }, { day: 'Mer', count: 245 },
  { day: 'Jeu', count: 298 }, { day: 'Ven', count: 189 },
];

function statusBadge(status) {
  const m = { confirmed: ['green', 'Validé'], pending: ['orange', 'En attente'], cancelled: ['gray', 'Annulé'], used: ['blue', 'Consommé'], 'solde-insuffisant': ['red', 'Solde insuff.'] };
  const [v, l] = m[status] || ['gray', status];
  return <Badge variant={v}>{l}</Badge>;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [freqData, setFreqData] = useState(FREQ_DATA);

  useEffect(() => {
    Promise.allSettled([
      statsAPI.dashboard(),
      reservationAPI.getAll({ limit: 8, sort: '-createdAt' }),
      statsAPI.frequency(),
    ]).then(([s, r, f]) => {
      if (s.status === 'fulfilled') setStats(s.value.data);
      if (r.status === 'fulfilled') setRecent(r.value.data?.reservations || r.value.data || []);
      if (f.status === 'fulfilled' && f.value.data?.data) setFreqData(f.value.data.data);
    }).finally(() => setLoading(false));
  }, []);

  const today = format(new Date(), "EEEE d MMMM yyyy", { locale: fr });

  const kpis = [
    { val: stats?.totalStudents ?? '—', label: 'Étudiants inscrits', color: 'var(--blue)', icon: '👤' },
    { val: stats?.todayReservations ?? '—', label: 'Réservations aujourd\'hui', color: 'var(--green)', icon: '📅' },
    { val: stats?.servedMeals ?? '—', label: 'Repas servis', color: 'var(--orange)', icon: '🍽' },
    { val: stats?.pendingValidation ?? '—', label: 'À valider', color: 'var(--red)', icon: '⏳' },
  ];

  return (
    <div className="admin-dash fade-up">
      <h1>Tableau de bord</h1>
      <div className="page-sub">{today.charAt(0).toUpperCase() + today.slice(1)}</div>

      <div className="kpi-grid">
        {kpis.map((k, i) => (
          <div className="kpi-card fade-up" key={i} style={{ animationDelay: `${i * 0.06}s` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: '1.2rem' }}>{k.icon}</span>
            </div>
            <div className="kpi-val" style={{ color: k.color }}>{loading ? <span className="skeleton" style={{ width: 60, height: 32, display: 'block', borderRadius: 6 }} /> : k.val}</div>
            <div className="kpi-label">{k.label}</div>
          </div>
        ))}
      </div>

      <div className="admin-grid2">
        <Card>
          <div className="section-head">Fréquentation de la semaine</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={freqData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f2f5" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#9aa3b0' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#9aa3b0' }} />
              <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid var(--gray-200)', fontSize: 12 }} />
              <Bar dataKey="count" fill="#185FA5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <div className="section-head">Répartition des statuts</div>
          {loading ? <div style={{ textAlign: 'center', padding: 40 }}><Spinner /></div> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Validés', pct: 65, color: 'var(--green)', bg: 'var(--green-light)' },
                { label: 'En attente', pct: 25, color: 'var(--orange)', bg: 'var(--orange-light)' },
                { label: 'Annulés', pct: 10, color: 'var(--red)', bg: 'var(--red-light)' },
              ].map(r => (
                <div key={r.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.8125rem', marginBottom: 6, color: 'var(--gray-600)', fontWeight: 500 }}>
                    <span>{r.label}</span><span style={{ color: r.color }}>{r.pct}%</span>
                  </div>
                  <div style={{ height: 8, background: r.bg, borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${r.pct}%`, background: r.color, borderRadius: 4 }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Card>
        <div className="section-head">Dernières réservations</div>
        {loading ? <div style={{ textAlign: 'center', padding: 24 }}><Spinner /></div> : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Étudiant</th>
                  <th>Plat</th>
                  <th>Date</th>
                  <th>Créneau</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {recent.length === 0 ? (
                  <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--gray-400)', padding: 24 }}>Aucune réservation</td></tr>
                ) : recent.map((r, i) => (
                  <tr key={r._id || i}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--blue-light)', color: 'var(--blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.7rem', fontWeight: 700 }}>
                          {(r.student?.name || r.studentName || 'ET').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                        </div>
                        <span style={{ fontWeight: 500 }}>{r.student?.name || r.studentName || 'Étudiant'}</span>
                      </div>
                    </td>
                    <td>{r.menu?.name || r.menuName || '—'}</td>
                    <td>{r.date ? format(new Date(r.date), 'd MMM', { locale: fr }) : '—'}</td>
                    <td>{r.slot === 'dinner' ? '🌙 Dîner' : '🍛 Déjeuner'}</td>
                    <td>{statusBadge(r.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
