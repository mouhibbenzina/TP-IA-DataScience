import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { menuAPI, reservationAPI, userAPI } from '../../api';
import { Badge, Card, Spinner, Button } from '../../components/UI';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const css = `
.dash-greeting { margin-bottom: 28px; }
.dash-greeting-name { font-size: 1.6rem; font-weight: 700; color: var(--gray-900); letter-spacing: -.02em; }
.dash-greeting-date { font-size: .875rem; color: var(--gray-400); margin-top: 4px; }

.balance-card {
  background: linear-gradient(135deg, var(--blue-dark) 0%, var(--blue) 100%);
  border-radius: var(--radius-xl); padding: 28px; color: var(--white);
  display: flex; justify-content: space-between; align-items: flex-end;
  margin-bottom: 24px; box-shadow: var(--shadow-blue); position: relative; overflow: hidden;
}
.balance-card::before {
  content: ''; position: absolute; right: -30px; top: -30px;
  width: 180px; height: 180px; border-radius: 50%;
  background: rgba(255,255,255,.07);
}
.balance-label { font-size: .8rem; opacity: .75; margin-bottom: 6px; letter-spacing: .04em; text-transform: uppercase; }
.balance-amount { font-size: 2.2rem; font-weight: 700; letter-spacing: -.03em; font-family: var(--mono); }
.balance-recharge { background: rgba(255,255,255,.2); border: 1px solid rgba(255,255,255,.3); color: var(--white); border-radius: var(--radius); padding: 8px 16px; font-size: .8125rem; font-weight: 600; cursor: pointer; transition: background .15s; font-family: var(--font); }
.balance-recharge:hover { background: rgba(255,255,255,.3); }

.section-title { font-size: .75rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--gray-400); margin-bottom: 14px; }
.menu-item-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px 0; border-bottom: 1px solid var(--gray-100);
}
.menu-item-row:last-child { border-bottom: none; }
.menu-item-name { font-size: .9375rem; font-weight: 600; color: var(--gray-800); margin-bottom: 3px; }
.menu-item-meta { font-size: .8rem; color: var(--gray-400); }
.menu-item-price { font-size: .9375rem; font-weight: 700; color: var(--gray-700); font-family: var(--mono); }

.next-res-card {
  background: var(--blue-xlight); border: 1.5px solid var(--blue-light);
  border-radius: var(--radius-lg); padding: 18px;
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
}
.next-res-info { flex: 1; }
.next-res-label { font-size: .75rem; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; color: var(--blue); margin-bottom: 6px; }
.next-res-name { font-size: 1rem; font-weight: 700; color: var(--gray-900); margin-bottom: 4px; }
.next-res-when { font-size: .8125rem; color: var(--gray-500); }
.next-res-qr { width: 54px; height: 54px; background: var(--blue); border-radius: var(--radius); display: flex; align-items: center; justify-content: center; color: var(--white); font-size: 1.4rem; cursor: pointer; transition: transform .15s; }
.next-res-qr:hover { transform: scale(1.05); }

.stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 24px; }
.stat-mini { background: var(--white); border: 1px solid var(--gray-200); border-radius: var(--radius-lg); padding: 16px; text-align: center; }
.stat-mini-val { font-size: 1.4rem; font-weight: 700; color: var(--blue); font-family: var(--mono); }
.stat-mini-lbl { font-size: .75rem; color: var(--gray-400); margin-top: 4px; }
`;

function injectOnce(id, c) {
  if (!document.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = c; document.head.appendChild(s); }
}
injectOnce('dash-css', css);

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [todayMenus, setTodayMenus] = useState([]);
  const [nextRes, setNextRes] = useState(null);
  const [balance, setBalance] = useState(user?.balance || 0);
  const [loading, setLoading] = useState(true);
  const [recentCount, setRecentCount] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const [menusRes, resRes, balRes] = await Promise.allSettled([
          menuAPI.getToday(),
          reservationAPI.getMine(),
          userAPI.myBalance(),
        ]);
        if (menusRes.status === 'fulfilled') setTodayMenus(menusRes.value.data?.menus || menusRes.value.data || []);
        if (resRes.status === 'fulfilled') {
          const all = resRes.value.data?.reservations || resRes.value.data || [];
          setRecentCount(all.length);
          const upcoming = all.find(r => r.status === 'confirmed' || r.status === 'pending');
          setNextRes(upcoming || null);
        }
        if (balRes.status === 'fulfilled') setBalance(balRes.value.data?.balance ?? balance);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const firstName = user?.name?.split(' ')[0] || 'Étudiant';
  const today = format(new Date(), "EEEE d MMMM yyyy", { locale: fr });
  const todayCapitalized = today.charAt(0).toUpperCase() + today.slice(1);

  return (
    <div className="fade-up">
      <div className="dash-greeting">
        <div className="dash-greeting-name">Bonjour, {firstName} 👋</div>
        <div className="dash-greeting-date">{todayCapitalized}</div>
      </div>

      <div className="balance-card">
        <div>
          <div className="balance-label">Solde disponible</div>
          <div className="balance-amount">{Number(balance).toFixed(3)} DT</div>
        </div>
        <button className="balance-recharge" onClick={() => navigate('/compte')}>+ Recharger</button>
      </div>

      <div className="stats-row">
        {[
          { val: recentCount, lbl: 'Réservations' },
          { val: todayMenus.length, lbl: 'Plats dispo' },
          { val: nextRes ? '1' : '0', lbl: 'À venir' },
        ].map((s, i) => (
          <div className="stat-mini fade-up" key={i} style={{ animationDelay: `${i * 0.06}s` }}>
            <div className="stat-mini-val">{loading ? '—' : s.val}</div>
            <div className="stat-mini-lbl">{s.lbl}</div>
          </div>
        ))}
      </div>

      {nextRes && (
        <div style={{ marginBottom: 24 }}>
          <div className="section-title">Prochaine réservation</div>
          <div className="next-res-card">
            <div className="next-res-info">
              <div className="next-res-label">Réservé</div>
              <div className="next-res-name">{nextRes.menu?.name || nextRes.menuName || 'Repas réservé'}</div>
              <div className="next-res-when">
                {nextRes.date ? format(new Date(nextRes.date), 'EEEE d MMM · HH:mm', { locale: fr }) : 'Date à venir'}
                {nextRes.slot === 'dinner' ? ' · Dîner' : ' · Déjeuner'}
              </div>
            </div>
            <div className="next-res-qr" onClick={() => navigate('/qrcode')} title="Voir QR Code">◈</div>
          </div>
        </div>
      )}

      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div className="section-title" style={{ marginBottom: 0 }}>Menu du jour</div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/menus')}>Voir tout →</Button>
        </div>
        <Card style={{ padding: '6px 20px' }}>
          {loading ? (
            <div style={{ padding: '20px 0', textAlign: 'center' }}><Spinner /></div>
          ) : todayMenus.length === 0 ? (
            <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--gray-400)', fontSize: '.875rem' }}>
              Aucun menu disponible aujourd'hui
            </div>
          ) : todayMenus.slice(0, 3).map((m, i) => (
            <div className="menu-item-row" key={m._id || i}>
              <div>
                <div className="menu-item-name">{m.name}</div>
                <div className="menu-item-meta">{m.category === 'lunch' ? 'Déjeuner' : 'Dîner'}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="menu-item-price">{Number(m.price || 0).toFixed(3)} DT</div>
                <Badge variant={m.available ? 'green' : 'orange'}>{m.available ? 'Dispo' : 'Limité'}</Badge>
              </div>
            </div>
          ))}
        </Card>
      </div>

      <Button variant="primary" full size="lg" onClick={() => navigate('/reserver')}>
        🍽 Réserver un repas
      </Button>
    </div>
  );
}
