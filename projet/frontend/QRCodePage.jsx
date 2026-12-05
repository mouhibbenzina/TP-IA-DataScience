import React, { useEffect, useState } from 'react';
import { reservationAPI } from '../../api';
import { QRCodeSVG } from 'qrcode.react';
import { Badge, Card, Spinner, Button } from '../../components/UI';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';

const css = `
.qr-page h1 { font-size: 1.4rem; font-weight: 700; color: var(--gray-900); margin-bottom: 4px; }
.qr-page .page-sub { font-size: .875rem; color: var(--gray-400); margin-bottom: 32px; }
.qr-center { display: flex; flex-direction: column; align-items: center; }
.qr-box { background: var(--white); border-radius: var(--radius-xl); padding: 32px; box-shadow: var(--shadow-lg); border: 1px solid var(--gray-200); display: flex; flex-direction: column; align-items: center; gap: 20px; margin-bottom: 24px; width: 100%; max-width: 360px; }
.qr-res-name { font-size: 1.1rem; font-weight: 700; color: var(--gray-900); text-align: center; }
.qr-res-meta { font-size: .8125rem; color: var(--gray-500); text-align: center; line-height: 1.6; }
.qr-svg-wrap { padding: 12px; background: var(--white); border-radius: var(--radius-lg); border: 2px solid var(--blue-light); }
.qr-hint { font-size: .8rem; color: var(--gray-400); text-align: center; max-width: 280px; line-height: 1.6; }

.past-res-item { display: flex; align-items: center; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid var(--gray-100); }
.past-res-item:last-child { border-bottom: none; }
.past-res-name { font-size: .9rem; font-weight: 600; color: var(--gray-800); margin-bottom: 3px; }
.past-res-date { font-size: .775rem; color: var(--gray-400); }
`;

function injectOnce(id, c) {
  if (!document.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = c; document.head.appendChild(s); }
}
injectOnce('qr-css', css);

function statusBadge(status) {
  const map = { confirmed: ['green', 'Confirmé'], pending: ['blue', 'En attente'], cancelled: ['gray', 'Annulé'], used: ['orange', 'Utilisé'] };
  const [v, l] = map[status] || ['gray', status];
  return <Badge variant={v}>{l}</Badge>;
}

export default function QRCodePage() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    reservationAPI.getMine()
      .then(r => setReservations(r.data?.reservations || r.data || []))
      .catch(() => setReservations([]))
      .finally(() => setLoading(false));
  }, []);

  const upcoming = reservations.find(r => r.status === 'confirmed' || r.status === 'pending');
  const past = reservations.filter(r => r.status === 'used' || r.status === 'cancelled');

  return (
    <div className="qr-page fade-up">
      <h1>Mon QR Code</h1>
      <div className="page-sub">Présentez ce code à l'entrée du restaurant</div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 48 }}><Spinner size="lg" /></div>
      ) : !upcoming ? (
        <Card style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>📭</div>
          <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: 8 }}>
            Aucune réservation active
          </div>
          <div style={{ fontSize: '.875rem', color: 'var(--gray-400)', marginBottom: 24 }}>
            Réservez un repas pour obtenir votre QR Code
          </div>
          <Button variant="primary" onClick={() => navigate('/reserver')}>Faire une réservation</Button>
        </Card>
      ) : (
        <div className="qr-center">
          <div className="qr-box">
            <div style={{ textAlign: 'center' }}>
              {statusBadge(upcoming.status)}
            </div>
            <div className="qr-res-name">{upcoming.menu?.name || upcoming.menuName || 'Repas réservé'}</div>
            <div className="qr-svg-wrap">
              <QRCodeSVG
                value={upcoming.qrToken || upcoming._id || 'RESTO-' + upcoming._id}
                size={180}
                level="H"
                fgColor="#185FA5"
                includeMargin={false}
              />
            </div>
            <div className="qr-res-meta">
              {upcoming.date && format(new Date(upcoming.date), 'EEEE d MMMM yyyy', { locale: fr })}
              <br />
              {upcoming.slot === 'dinner' ? '🌙 Dîner · 19h00 – 21h00' : '🍛 Déjeuner · 12h00 – 14h00'}
            </div>
            <div className="qr-hint">
              Ce QR Code est à usage unique. Présentez-le au scanner à l'entrée du restaurant.
            </div>
          </div>
          <Button variant="secondary" onClick={() => reservationAPI.cancel(upcoming._id).then(() => window.location.reload())}>
            Annuler la réservation
          </Button>
        </div>
      )}

      {past.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <div style={{ fontSize: '.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--gray-400)', marginBottom: 14 }}>
            Historique
          </div>
          <Card style={{ padding: '6px 20px' }}>
            {past.slice(0, 5).map((r, i) => (
              <div className="past-res-item" key={r._id || i}>
                <div>
                  <div className="past-res-name">{r.menu?.name || r.menuName || 'Repas'}</div>
                  <div className="past-res-date">
                    {r.date ? format(new Date(r.date), 'd MMM yyyy', { locale: fr }) : '—'}
                    {' · '}{r.slot === 'dinner' ? 'Dîner' : 'Déjeuner'}
                  </div>
                </div>
                {statusBadge(r.status)}
              </div>
            ))}
          </Card>
        </div>
      )}
    </div>
  );
}
