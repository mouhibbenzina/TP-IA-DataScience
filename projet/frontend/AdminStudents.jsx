import React, { useEffect, useState, useCallback } from 'react';
import { userAPI } from '../../api';
import { Button, Badge, Modal, Input, Spinner, Card } from '../../components/UI';
import toast from 'react-hot-toast';

const css = `
.admin-students h1 { font-size: 1.3rem; font-weight: 700; color: var(--gray-900); margin-bottom: 28px; }
.search-bar { display: flex; gap: 10px; margin-bottom: 20px; }
.search-input { flex: 1; height: 40px; padding: 0 14px; border-radius: var(--radius); border: 1.5px solid var(--gray-200); background: var(--white); font-size: .875rem; color: var(--gray-800); font-family: var(--font); transition: border-color .15s; }
.search-input:focus { border-color: var(--blue); outline: none; }
.action-btns { display: flex; gap: 8px; }
.student-actions button { padding: 0 10px; height: 30px; font-size: .75rem; }
`;

function injectOnce(id, c) {
  if (!document.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = c; document.head.appendChild(s); }
}
injectOnce('admin-students-css', css);

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [rechargeModal, setRechargeModal] = useState(null);
  const [rechargeAmount, setRechargeAmount] = useState('');
  const [recharging, setRecharging] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await userAPI.getAll({ search });
      setStudents(data?.users || data || []);
    } catch { setStudents([]); }
    finally { setLoading(false); }
  }, [search]);

  useEffect(() => { load(); }, [load]);

  const toggleActive = async (id) => {
    try {
      await userAPI.toggleActive(id);
      setStudents(s => s.map(u => u._id === id ? { ...u, active: !u.active } : u));
      toast.success('Statut mis à jour');
    } catch { toast.error('Erreur'); }
  };

  const handleRecharge = async () => {
    const amount = parseFloat(rechargeAmount);
    if (!amount || amount <= 0) { toast.error('Montant invalide'); return; }
    setRecharging(true);
    try {
      await userAPI.recharge(rechargeModal._id, { amount });
      toast.success(`${amount.toFixed(3)} DT rechargé pour ${rechargeModal.name}`);
      setRechargeModal(null);
      setRechargeAmount('');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur');
    } finally { setRecharging(false); }
  };

  const filtered = students.filter(s =>
    s.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-students fade-up">
      <h1>Gestion des étudiants</h1>
      <div className="search-bar">
        <input className="search-input" placeholder="🔍 Rechercher par nom ou e-mail…"
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Étudiant</th>
                <th>E-mail</th>
                <th>Solde</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: 32 }}><Spinner /></td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: 32, color: 'var(--gray-400)' }}>Aucun étudiant</td></tr>
              ) : filtered.map((s, i) => (
                <tr key={s._id || i}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--blue-light)', color: 'var(--blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.7rem', fontWeight: 700 }}>
                        {(s.name || '').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                      </div>
                      <span style={{ fontWeight: 600 }}>{s.name}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--gray-500)', fontSize: '.8125rem' }}>{s.email}</td>
                  <td style={{ fontFamily: 'var(--mono)', fontWeight: 600 }}>{Number(s.balance || 0).toFixed(3)} DT</td>
                  <td><Badge variant={s.active !== false ? 'green' : 'red'}>{s.active !== false ? 'Actif' : 'Inactif'}</Badge></td>
                  <td>
                    <div className="action-btns student-actions">
                      <Button size="sm" variant="secondary" onClick={() => setRechargeModal(s)}>+ Recharger</Button>
                      <Button size="sm" variant={s.active !== false ? 'ghost' : 'ghost'} onClick={() => toggleActive(s._id)}>
                        {s.active !== false ? 'Désactiver' : 'Activer'}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={!!rechargeModal} onClose={() => setRechargeModal(null)}
        title={`Recharger – ${rechargeModal?.name}`}
        footer={<>
          <Button variant="ghost" onClick={() => setRechargeModal(null)}>Annuler</Button>
          <Button variant="primary" loading={recharging} onClick={handleRecharge}>Confirmer</Button>
        </>}>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: '.875rem', color: 'var(--gray-500)', marginBottom: 12 }}>
            Solde actuel : <strong style={{ color: 'var(--gray-900)' }}>{Number(rechargeModal?.balance || 0).toFixed(3)} DT</strong>
          </div>
          <Input label="Montant à créditer (DT)" type="number" step="0.001" min="0" placeholder="ex: 10.000"
            value={rechargeAmount} onChange={e => setRechargeAmount(e.target.value)} />
        </div>
      </Modal>
    </div>
  );
}
