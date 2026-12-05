import React, { useEffect, useState, useCallback } from 'react';
import { menuAPI } from '../../api';
import { Button, Badge, Modal, Input, Spinner, Card } from '../../components/UI';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import toast from 'react-hot-toast';

const css = `
.admin-menus h1 { font-size: 1.3rem; font-weight: 700; color: var(--gray-900); margin-bottom: 28px; }
.menus-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.menu-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
.menu-admin-card { background: var(--white); border: 1px solid var(--gray-200); border-radius: var(--radius-lg); overflow: hidden; transition: box-shadow .2s; }
.menu-admin-card:hover { box-shadow: var(--shadow); }
.menu-admin-card-body { padding: 16px; }
.menu-admin-card-img { height: 100px; background: var(--gray-100); display: flex; align-items: center; justify-content: center; font-size: 3rem; }
.menu-admin-name { font-size: 1rem; font-weight: 700; color: var(--gray-900); margin-bottom: 4px; }
.menu-admin-desc { font-size: .8rem; color: var(--gray-400); margin-bottom: 10px; line-height: 1.4; }
.menu-admin-meta { display: flex; align-items: center; justify-content: space-between; }
.menu-admin-price { font-family: var(--mono); font-weight: 700; color: var(--blue); }
.menu-admin-actions { display: flex; gap: 6px; padding: 12px 16px; border-top: 1px solid var(--gray-100); }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px; }
.form-group { margin-bottom: 14px; }
.form-label { font-size: .8125rem; font-weight: 600; color: var(--gray-600); text-transform: uppercase; letter-spacing: .04em; margin-bottom: 6px; display: block; }
.form-select { height: 44px; padding: 0 14px; border-radius: var(--radius); border: 1.5px solid var(--gray-200); background: var(--white); font-size: .875rem; color: var(--gray-800); width: 100%; font-family: var(--font); cursor: pointer; transition: border-color .15s; }
.form-select:focus { border-color: var(--blue); outline: none; }
`;

function injectOnce(id, c) {
  if (!document.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = c; document.head.appendChild(s); }
}
injectOnce('admin-menus-css', css);

const emptyForm = { name: '', description: '', price: '', category: 'lunch', date: format(new Date(), 'yyyy-MM-dd'), available: true };

export default function AdminMenus() {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try { const { data } = await menuAPI.getAll(); setMenus(data?.menus || data || []); }
    catch { setMenus([]); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const openCreate = () => { setForm(emptyForm); setModal('create'); };
  const openEdit = (m) => { setForm({ name: m.name, description: m.description || '', price: m.price, category: m.category || 'lunch', date: m.date ? format(new Date(m.date), 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'), available: m.available !== false, _id: m._id }); setModal('edit'); };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSave = async () => {
    if (!form.name || !form.price) { toast.error('Nom et prix requis'); return; }
    setSaving(true);
    try {
      if (modal === 'create') await menuAPI.create(form);
      else await menuAPI.update(form._id, form);
      toast.success(modal === 'create' ? 'Menu créé' : 'Menu mis à jour');
      setModal(null); load();
    } catch (err) { toast.error(err.response?.data?.message || 'Erreur'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer ce menu ?')) return;
    try { await menuAPI.delete(id); toast.success('Menu supprimé'); load(); }
    catch { toast.error('Erreur'); }
  };

  const ICONS = { lunch: '🍛', dinner: '🌙' };

  return (
    <div className="admin-menus fade-up">
      <div className="menus-top">
        <h1 style={{ marginBottom: 0 }}>Gestion des menus</h1>
        <Button variant="primary" onClick={openCreate}>+ Ajouter un menu</Button>
      </div>

      {loading ? <div style={{ textAlign: 'center', padding: 48 }}><Spinner size="lg" /></div> : (
        <div className="menu-grid">
          {menus.length === 0 ? (
            <Card style={{ textAlign: 'center', padding: 40, gridColumn: '1/-1' }}>
              <div style={{ fontSize: '2rem', marginBottom: 12 }}>🍽</div>
              <div style={{ color: 'var(--gray-400)' }}>Aucun menu créé</div>
            </Card>
          ) : menus.map((m, i) => (
            <div className="menu-admin-card fade-up" key={m._id || i} style={{ animationDelay: `${i * 0.04}s` }}>
              <div className="menu-admin-card-img">{ICONS[m.category] || '🍽'}</div>
              <div className="menu-admin-card-body">
                <div className="menu-admin-name">{m.name}</div>
                <div className="menu-admin-desc">{m.description || 'Aucune description'}</div>
                <div className="menu-admin-meta">
                  <span className="menu-admin-price">{Number(m.price || 0).toFixed(3)} DT</span>
                  <Badge variant={m.available !== false ? 'green' : 'orange'}>
                    {m.available !== false ? 'Disponible' : 'Limité'}
                  </Badge>
                </div>
              </div>
              <div className="menu-admin-actions">
                <Button size="sm" variant="secondary" onClick={() => openEdit(m)}>✏ Modifier</Button>
                <Button size="sm" variant="ghost" onClick={() => handleDelete(m._id)} style={{ color: 'var(--red)' }}>🗑</Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={!!modal} onClose={() => setModal(null)} title={modal === 'create' ? 'Nouveau menu' : 'Modifier le menu'}
        footer={<>
          <Button variant="ghost" onClick={() => setModal(null)}>Annuler</Button>
          <Button variant="primary" loading={saving} onClick={handleSave}>
            {modal === 'create' ? 'Créer' : 'Enregistrer'}
          </Button>
        </>}>
        <div className="form-row">
          <Input label="Nom du plat" placeholder="Couscous Poulet" value={form.name} onChange={set('name')} />
          <Input label="Prix (DT)" type="number" step="0.001" placeholder="2.800" value={form.price} onChange={set('price')} />
        </div>
        <div className="form-group">
          <label className="form-label">Description</label>
          <input className="search-input" style={{ width: '100%', borderRadius: 'var(--radius)', border: '1.5px solid var(--gray-200)', padding: '10px 14px', fontSize: '.875rem', color: 'var(--gray-800)', fontFamily: 'var(--font)' }}
            placeholder="Description du plat (optionnel)" value={form.description} onChange={set('description')} />
        </div>
        <div className="form-row">
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Catégorie</label>
            <select className="form-select" value={form.category} onChange={set('category')}>
              <option value="lunch">🍛 Déjeuner</option>
              <option value="dinner">🌙 Dîner</option>
            </select>
          </div>
          <Input label="Date de disponibilité" type="date" value={form.date} onChange={set('date')} />
        </div>
        <div className="form-group">
          <label className="form-label">Disponibilité</label>
          <select className="form-select" value={form.available ? 'true' : 'false'}
            onChange={e => setForm(f => ({ ...f, available: e.target.value === 'true' }))}>
            <option value="true">✅ Disponible</option>
            <option value="false">⚠ Limité / Indisponible</option>
          </select>
        </div>
      </Modal>
    </div>
  );
}
