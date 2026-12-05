import React, { useEffect, useState } from 'react';
import { userAPI } from '../../api';
import { Card, Spinner, Badge } from '../../components/UI';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const css = `
.admin-fin h1 { font-size: 1.3rem; font-weight: 700; color: var(--gray-900); margin-bottom: 28px; }
.fin-kpi-row { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; margin-bottom: 28px; }
@media(max-width:600px){.fin-kpi-row{grid-template-columns:1fr 1fr;}}
.fin-kpi { background: var(--white); border: 1px solid var(--gray-200); border-radius: var(--radius-lg); padding: 20px; }
.fin-kpi-val { font-size: 1.8rem; font-weight: 700; font-family: var(--mono); color: var(--blue); }
.fin-kpi-lbl { font-size: .75rem; color: var(--gray-400); margin-top: 4px; }
.tx-type-credit { color: var(--green); font-weight: 700; font-family: var(--mono); }
.tx-type-debit { color: var(--red); font-weight: 700; font-family: var(--mono); }
`;

function injectOnce(id, c) {
  if (!document.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = c; document.head.appendChild(s); }
}
injectOnce('admin-fin-css', css);

export default function AdminFinances() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userAPI.getAll()
      .then(r => {
        const users = r.data?.users || r.data || [];
        const allTx = users.flatMap(u => (u.transactions || []).map(t => ({ ...t, studentName: u.name })));
        allTx.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setTransactions(allTx);
      })
      .catch(() => setTransactions([]))
      .finally(() => setLoading(false));
  }, []);

  const totalRecharges = transactions.filter(t => t.type === 'credit' || t.type === 'recharge').reduce((s, t) => s + Math.abs(t.amount || 0), 0);
  const totalRepas = transactions.filter(t => t.type === 'debit' || t.type === 'meal').reduce((s, t) => s + Math.abs(t.amount || 0), 0);

  return (
    <div className="admin-fin fade-up">
      <h1>Finances</h1>
      <div className="fin-kpi-row">
        {[
          { val: totalRecharges.toFixed(3) + ' DT', lbl: 'Total rechargé', color: 'var(--green)' },
          { val: totalRepas.toFixed(3) + ' DT', lbl: 'Total consommé', color: 'var(--blue)' },
          { val: transactions.length, lbl: 'Transactions totales', color: 'var(--orange)' },
        ].map((k, i) => (
          <div className="fin-kpi" key={i}>
            <div className="fin-kpi-val" style={{ color: k.color }}>{k.val}</div>
            <div className="fin-kpi-lbl">{k.lbl}</div>
          </div>
        ))}
      </div>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Étudiant</th><th>Type</th><th>Montant</th><th>Description</th><th>Date</th></tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: 32 }}><Spinner /></td></tr>
              ) : transactions.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: 32, color: 'var(--gray-400)' }}>Aucune transaction</td></tr>
              ) : transactions.slice(0, 50).map((t, i) => {
                const isCredit = t.type === 'credit' || t.type === 'recharge';
                return (
                  <tr key={t._id || i}>
                    <td style={{ fontWeight: 500 }}>{t.studentName || '—'}</td>
                    <td><Badge variant={isCredit ? 'green' : 'blue'}>{isCredit ? 'Recharge' : 'Repas'}</Badge></td>
                    <td className={isCredit ? 'tx-type-credit' : 'tx-type-debit'}>
                      {isCredit ? '+' : '-'}{Math.abs(t.amount || 0).toFixed(3)} DT
                    </td>
                    <td style={{ color: 'var(--gray-500)', fontSize: '.8125rem' }}>{t.description || '—'}</td>
                    <td style={{ color: 'var(--gray-400)', fontSize: '.8125rem' }}>
                      {t.createdAt ? format(new Date(t.createdAt), 'd MMM yyyy · HH:mm', { locale: fr }) : '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
