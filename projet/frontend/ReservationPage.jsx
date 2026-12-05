import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { menuAPI, reservationAPI, userAPI } from '../../api';
import { Badge, Button, Spinner, Card } from '../../components/UI';
import { format, addDays, isSameDay } from 'date-fns';
import { fr } from 'date-fns/locale';
import toast from 'react-hot-toast';

const css = `
.res-page h1 { font-size: 1.4rem; font-weight: 700; color: var(--gray-900); margin-bottom: 4px; }
.res-page .page-sub { font-size: .875rem; color: var(--gray-400); margin-bottom: 28px; }
.res-step { margin-bottom: 28px; }
.res-step-title { font-size: .75rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--gray-400); margin-bottom: 12px; display: flex; align-items: center; gap: 8px; }
.res-step-num { width: 20px; height: 20px; border-radius: 50%; background: var(--blue); color: var(--white); font-size: .65rem; display: flex; align-items: center; justify-content: center; }

.date-scroll { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; }
.date-btn { min-width: 60px; padding: 10px 8px; border-radius: var(--radius-lg); border: 1.5px solid var(--gray-200); background: var(--white); cursor: pointer; text-align: center; font-family: var(--font); transition: all .15s; }
.date-btn.active { background: var(--blue); border-color: var(--blue); color: var(--white); }
.date-btn .d-name { font-size: .65rem; font-weight: 700; text-transform: uppercase; opacity: .6; margin-bottom: 4px; }
.date-btn.active .d-name { opacity: .8; }
.date-btn .d-num { font-size: 1.05rem; font-weight: 700; }

.slot-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.slot-btn { padding: 16px; border-radius: var(--radius-lg); border: 1.5px solid var(--gray-200); background: var(--white); cursor: pointer; font-family: var(--font); transition: all .15s; text-align: center; }
.slot-btn.active { border-color: var(--blue); background: var(--blue-xlight); }
.slot-btn .slot-name { font-size: .9375rem; font-weight: 600; color: var(--gray-800); margin-bottom: 4px; }
.slot-btn .slot-time { font-size: .775rem; color: var(--gray-400); }
.slot-btn.active .slot-name { color: var(--blue); }

.menu-select-item {
  display: flex; align-items: center; gap: 14px; padding: 14px 16px;
  border-radius: var(--radius-lg); border: 1.5px solid var(--gray-200);
  background: var(--white); cursor: pointer; transition: all .15s; margin-bottom: 8px;
}
.menu-select-item.active { border-color: var(--blue); background: var(--blue-xlight); }
.menu-select-item .msi-icon { width: 42px; height: 42px; border-radius: var(--radius); background: var(--gray-100); display: flex; align-items: center; justify-content: center; font-size: 1.3rem; flex-shrink: 0; }
.menu-select-item .msi-name { font-size: .9375rem; font-weight: 600; color: var(--gray-800); margin-bottom: 3px; }
.menu-select-item .msi-price { font-size: .8125rem; color: var(--gray-500); font-family: var(--mono); }
.menu-select-item.active .msi-name { color: var(--blue); }

.summary-box { background: var(--gray-50); border-radius: var(--radius-lg); padding: 20px; border: 1px solid var(--gray-200); }
.summary-row { display: flex; justify-content: space-between; font-size: .875rem; margin-bottom: 10px; color: var(--gray-600); }
.summary-row.total { font-size: 1rem; font-weight: 700; color: var(--gray-900); padding-top: 10px; border-top: 1px solid var(--gray-200); margin-top: 10px; margin-bottom: 0; }
.summary-row.total .amount { color: var(--green); }
.summary-row .insufficient { color: var(--red); }
`;

function injectOnce(id, c) {
  if (!document.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = c; document.head.appendChild(s); }
}
injectOnce('res-css', css);

const SLOTS = [
  { id: 'lunch', name: '🍛 Déjeuner', time: '12h00 – 14h00' },
  { id: 'dinner', name: '🌙 Dîner', time: '19h00 – 21h00' },
];

export default function ReservationPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const today = new Date();
  const days = Array.from({ length: 5 }, (_, i) => addDays(today, i + 1));

  const [selectedDate, setSelectedDate] = useState(days[0]);
  const [selectedSlot, setSelectedSlot] = useState('lunch');
  const [selectedMenu, setSelectedMenu] = useState(location.state?.menu || null);
  const [menus, setMenus] = useState([]);
  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [menusLoading, setMenusLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    userAPI.myBalance().then(r => setBalance(r.data?.balance)).catch(() => {});
  }, []);

  useEffect(() => {
    setMenusLoading(true);
    menuAPI.getAll({ date: format(selectedDate, 'yyyy-MM-dd'), category: selectedSlot })
      .then(r => setMenus(r.data?.menus || r.data || []))
      .catch(() => setMenus([]))
      .finally(() => setMenusLoading(false));
    setSelectedMenu(null);
  }, [selectedDate, selectedSlot]);

  const price = selectedMenu?.price || 0;
  const remaining = balance !== null ? balance - price : null;
  const insufficient = remaining !== null && remaining < 0;

  const handleConfirm = async () => {
    if (!selectedMenu) { toast.error('Sélectionnez un plat'); return; }
    if (insufficient) { toast.error('Solde insuffisant'); return; }
    setSubmitting(true);
    try {
      await reservationAPI.create({
        menuId: selectedMenu._id,
        date: format(selectedDate, 'yyyy-MM-dd'),
        slot: selectedSlot,
      });
      toast.success('Réservation confirmée !');
      navigate('/qrcode');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur lors de la réservation');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="res-page fade-up">
      <h1>Réserver un repas</h1>
      <div className="page-sub">Réservez à l'avance jusqu'à la veille à 22h</div>

      <div className="res-step">
        <div className="res-step-title"><span className="res-step-num">1</span> Choisir la date</div>
        <div className="date-scroll">
          {days.map((d, i) => (
            <button key={i} className={`date-btn ${isSameDay(d, selectedDate) ? 'active' : ''}`}
              onClick={() => setSelectedDate(d)}>
              <div className="d-name">{format(d, 'EEE', { locale: fr })}</div>
              <div className="d-num">{format(d, 'd')}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="res-step">
        <div className="res-step-title"><span className="res-step-num">2</span> Créneau</div>
        <div className="slot-row">
          {SLOTS.map(s => (
            <button key={s.id} className={`slot-btn ${selectedSlot === s.id ? 'active' : ''}`}
              onClick={() => setSelectedSlot(s.id)}>
              <div className="slot-name">{s.name}</div>
              <div className="slot-time">{s.time}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="res-step">
        <div className="res-step-title"><span className="res-step-num">3</span> Choisir le plat</div>
        {menusLoading ? (
          <div style={{ textAlign: 'center', padding: 24 }}><Spinner /></div>
        ) : menus.length === 0 ? (
          <Card style={{ textAlign: 'center', padding: 24, color: 'var(--gray-400)', fontSize: '.875rem' }}>
            Aucun plat disponible pour ce créneau
          </Card>
        ) : menus.map((m, i) => (
          <div key={m._id || i} className={`menu-select-item ${selectedMenu?._id === m._id ? 'active' : ''}`}
            onClick={() => setSelectedMenu(m)}>
            <div className="msi-icon">{selectedSlot === 'lunch' ? '🍛' : '🌙'}</div>
            <div style={{ flex: 1 }}>
              <div className="msi-name">{m.name}</div>
              <div className="msi-price">{Number(m.price || 0).toFixed(3)} DT</div>
            </div>
            <Badge variant={m.available !== false ? 'green' : 'orange'}>
              {m.available !== false ? 'Dispo' : 'Limité'}
            </Badge>
          </div>
        ))}
      </div>

      {selectedMenu && (
        <div className="res-step fade-up">
          <div className="res-step-title"><span className="res-step-num">4</span> Résumé</div>
          <div className="summary-box">
            <div className="summary-row">
              <span>{selectedMenu.name}</span>
              <span>{Number(price).toFixed(3)} DT</span>
            </div>
            <div className="summary-row">
              <span>Date</span>
              <span>{format(selectedDate, 'd MMMM yyyy', { locale: fr })}</span>
            </div>
            <div className="summary-row">
              <span>Créneau</span>
              <span>{selectedSlot === 'lunch' ? 'Déjeuner' : 'Dîner'}</span>
            </div>
            {balance !== null && (
              <>
                <div className="summary-row">
                  <span>Solde actuel</span>
                  <span>{Number(balance).toFixed(3)} DT</span>
                </div>
                <div className="summary-row total">
                  <span>Solde restant</span>
                  <span className={`amount ${insufficient ? 'insufficient' : ''}`}>
                    {Number(remaining).toFixed(3)} DT
                  </span>
                </div>
              </>
            )}
          </div>
          <div style={{ marginTop: 16 }}>
            <Button variant="primary" full size="lg" loading={submitting}
              onClick={handleConfirm} disabled={insufficient}>
              {insufficient ? '⚠ Solde insuffisant' : '✅ Confirmer la réservation'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
