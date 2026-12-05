import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { userAPI } from '../../api';
import { Card, Badge, Spinner } from '../../components/UI';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const css = `
.compte-page h1 { font-size: 1.4rem; font-weight: 700; color: var(--gray-900); margin-bottom: 28px; }
.profile-header { display: flex; align-items: center; gap: 20px; margin-bottom: 28px; padding: 24px; background: var(--white); border-radius: var(--radius-xl); border: 1px solid var(--gray-200); }
.profile-avatar-big { width: 64px; height: 64px; border-radius: 50%; background: linear-gradient(135deg, var(--blue-dark), var(--blue)); color: var(--white); font-size: 1.3rem; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.profile-name { font-size: 1.1rem; font-weight: 700; color: var(--gray-900); margin-bottom: 4px; }
.profile-email { font-size: .8125rem; color: var(--gray-400); margin-bottom: 8px; }

.balance-big { background: linear-gradient(135deg, var(--blue-dark), var(--blue)); color: var(--white); border-radius: var(--radius-xl); padding: 24px 28px; margin-bottom: 20px; }
.balance-big-label { font-size: .75rem; opacity: .75; text-transform: uppercase; letter-spacing: .06em; margin-bottom: 8px; }
.balance-big-val { font-size: 2.4rem; font-weight: 700; font-family: var(--mono); letter-spacing: -.03em; }
.balance-note { font-size: .75rem; opacity: .6; margin-top: 8px; }

.tx-item { display: flex; align-items: center; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid var(--gray-100); }
.tx-item:last-child { border-bottom: none; }
.tx-icon { width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: .9rem; flex-shrink: 0; }
.tx-icon.credit { background: var(--green-light); }
.tx-icon.debit { background: var(--red-light); }
.tx-label { font-size: .875rem; font-weight: 600; color: var(--gray-800); margin-bottom: 3px; }
.tx-date { font-size: .775rem; color: var(--gray-400); }
.tx-amount { font-family: var(--mono); font-size: .9375rem; font-weight: 700; }
.tx-amount.credit { color: var(--green); }
.tx-amount.debit { color: var(--red); }
`;

function injectOnce(id, c) {
  if (!document.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = c; document.head.appendChild(s); }
}
injectOnce('compte-css', css);

export default function ComptePage() {
  const { user } = useAuth();
  const [balance, setBalance] = useState(user?.balance || null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([userAPI.myBalance(), userAPI.myTransactions()]).then(([b, t]) => {
      if (b.status === 'fulfilled') setBalance(b.value.data?.balance);
      if (t.status === 'fulfilled') setTransactions(t.value.data?.transactions || t.value.data || []);
    }).finally(() => setLoading(false));
  }, []);

  const initials = (user?.name || '').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="compte-page fade-up">
      <h1>Mon compte</h1>

      <div className="profile-header">
        <div className="profile-avatar-big">{initials}</div>
        <div>
          <div className="profile-name">{user?.name}</div>
          <div className="profile-email">{user?.email}</div>
          <Badge variant="blue">Étudiant</Badge>
        </div>
      </div>

      <div className="balance-big">
        <div className="balance-big-label">Solde disponible</div>
        <div className="balance-big-val">{balance !== null ? Number(balance).toFixed(3) : '—'} DT</div>
        <div className="balance-note">Rechargement disponible au guichet du restaurant</div>
      </div>

      <div style={{ fontSize: '.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--gray-400)', marginBottom: 14 }}>
        Historique des transactions
      </div>

      <Card style={{ padding: '6px 20px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: 24 }}><Spinner /></div>
        ) : transactions.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 24, color: 'var(--gray-400)', fontSize: '.875rem' }}>
            Aucune transaction
          </div>
        ) : transactions.map((tx, i) => {
          const isCredit = tx.type === 'credit' || tx.type === 'recharge' || tx.amount > 0;
          return (
            <div className="tx-item" key={tx._id || i}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className={`tx-icon ${isCredit ? 'credit' : 'debit'}`}>
                  {isCredit ? '↑' : '↓'}
                </div>
                <div>
                  <div className="tx-label">{tx.description || (isCredit ? 'Rechargement' : 'Repas consommé')}</div>
                  <div className="tx-date">
                    {tx.createdAt ? format(new Date(tx.createdAt), 'd MMM yyyy · HH:mm', { locale: fr }) : '—'}
                  </div>
                </div>
              </div>
              <div className={`tx-amount ${isCredit ? 'credit' : 'debit'}`}>
                {isCredit ? '+' : '-'}{Math.abs(tx.amount || 0).toFixed(3)} DT
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
}
