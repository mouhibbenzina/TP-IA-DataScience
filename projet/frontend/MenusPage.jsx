import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { menuAPI } from '../../api';
import { Badge, Card, Spinner, Button } from '../../components/UI';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { fr } from 'date-fns/locale';

const css = `
.menus-page h1 { font-size: 1.4rem; font-weight: 700; color: var(--gray-900); margin-bottom: 4px; letter-spacing: -.02em; }
.menus-page .page-sub { font-size: .875rem; color: var(--gray-400); margin-bottom: 28px; }

.day-selector { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; margin-bottom: 28px; }
.day-btn {
  display: flex; flex-direction: column; align-items: center;
  min-width: 56px; padding: 10px 8px; border-radius: var(--radius-lg);
  border: 1.5px solid var(--gray-200); background: var(--white);
  cursor: pointer; transition: all .15s; font-family: var(--font);
}
.day-btn.active { background: var(--blue); border-color: var(--blue); color: var(--white); }
.day-btn .day-name { font-size: .65rem; font-weight: 700; text-transform: uppercase; opacity: .6; margin-bottom: 4px; }
.day-btn.active .day-name { opacity: .8; }
.day-btn .day-num { font-size: 1rem; font-weight: 700; }

.meal-section { margin-bottom: 24px; }
.meal-type-header { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
.meal-type-line { flex: 1; height: 1px; background: var(--gray-200); }
.meal-type-label { font-size: .75rem; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; color: var(--gray-400); }

.menu-card {
  display: flex; gap: 16px; padding: 18px; border-radius: var(--radius-lg);
  background: var(--white); border: 1px solid var(--gray-200);
  transition: all .2s; cursor: pointer; margin-bottom: 10px;
}
.menu-card:hover { border-color: var(--blue-light); box-shadow: var(--shadow); transform: translateY(-2px); }
.menu-card-img { width: 64px; height: 64px; border-radius: var(--radius); background: var(--gray-100); display: flex; align-items: center; justify-content: center; font-size: 1.8rem; flex-shrink: 0; }
.menu-card-body { flex: 1; }
.menu-card-name { font-size: 1rem; font-weight: 700; color: var(--gray-900); margin-bottom: 4px; }
.menu-card-desc { font-size: .8125rem; color: var(--gray-500); margin-bottom: 8px; line-height: 1.4; }
.menu-card-footer { display: flex; align-items: center; justify-content: space-between; }
.menu-card-price { font-size: .9375rem; font-weight: 700; color: var(--blue); font-family: var(--mono); }
`;

function injectOnce(id, c) {
  if (!document.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = c; document.head.appendChild(s); }
}
injectOnce('menus-css', css);

const MEAL_ICONS = { lunch: '🍛', dinner: '🌙', default: '🍽' };

export default function MenusPage() {
  const navigate = useNavigate();
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 5 }, (_, i) => addDays(weekStart, i));

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await menuAPI.getWeek();
        setMenus(data?.menus || data || []);
      } catch {
        try {
          const { data } = await menuAPI.getAll();
          setMenus(data?.menus || data || []);
        } catch { setMenus([]); }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const dayMenus = menus.filter(m => {
    if (!m.date) return true;
    return isSameDay(new Date(m.date), selectedDate);
  });

  const lunch = dayMenus.filter(m => m.category === 'lunch' || m.slot === 'lunch');
  const dinner = dayMenus.filter(m => m.category === 'dinner' || m.slot === 'dinner');
  const other = dayMenus.filter(m => !m.category && !m.slot);

  return (
    <div className="menus-page fade-up">
      <h1>Menus</h1>
      <div className="page-sub">Consultez les plats disponibles cette semaine</div>

      <div className="day-selector">
        {weekDays.map((d, i) => (
          <button key={i} className={`day-btn ${isSameDay(d, selectedDate) ? 'active' : ''}`}
            onClick={() => setSelectedDate(d)}>
            <span className="day-name">{format(d, 'EEE', { locale: fr })}</span>
            <span className="day-num">{format(d, 'd')}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}><Spinner size="lg" /></div>
      ) : (
        <>
          {[
            { label: 'Déjeuner · 12h00 – 14h00', items: lunch, icon: '🍛' },
            { label: 'Dîner · 19h00 – 21h00', items: dinner, icon: '🌙' },
            ...(other.length ? [{ label: 'Autres', items: other, icon: '🍽' }] : []),
          ].map(({ label, items, icon }) => (
            <div className="meal-section" key={label}>
              <div className="meal-type-header">
                <span style={{ fontSize: '1rem' }}>{icon}</span>
                <span className="meal-type-label">{label}</span>
                <div className="meal-type-line" />
              </div>
              {items.length === 0 ? (
                <div style={{ color: 'var(--gray-400)', fontSize: '.875rem', padding: '12px 0' }}>
                  Aucun plat disponible
                </div>
              ) : items.map((m, i) => (
                <div className="menu-card fade-up" key={m._id || i} style={{ animationDelay: `${i * 0.05}s` }}
                  onClick={() => navigate('/reserver', { state: { menu: m } })}>
                  <div className="menu-card-img">{MEAL_ICONS[m.category] || '🍽'}</div>
                  <div className="menu-card-body">
                    <div className="menu-card-name">{m.name}</div>
                    {m.description && <div className="menu-card-desc">{m.description}</div>}
                    <div className="menu-card-footer">
                      <span className="menu-card-price">{Number(m.price || 0).toFixed(3)} DT</span>
                      <Badge variant={m.available !== false ? 'green' : 'orange'}>
                        {m.available !== false ? 'Disponible' : 'Limité'}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
          {dayMenus.length === 0 && (
            <Card style={{ textAlign: 'center', padding: 40 }}>
              <div style={{ fontSize: '2rem', marginBottom: 12 }}>📋</div>
              <div style={{ color: 'var(--gray-500)', fontSize: '.9rem' }}>
                Aucun menu disponible pour ce jour
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
