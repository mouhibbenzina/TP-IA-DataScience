import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../api';
import { Button, Input } from '../../components/UI';
import toast from 'react-hot-toast';

const css = `
.auth-root {
  min-height: 100vh; display: flex;
  background: linear-gradient(135deg, var(--blue-dark) 0%, var(--blue) 60%, #2d87d0 100%);
}
.auth-left {
  flex: 1; display: flex; flex-direction: column; justify-content: center;
  padding: 60px; color: var(--white); display: none;
}
@media(min-width:900px) { .auth-left { display: flex; } }
.auth-left-logo { font-size: 2rem; font-weight: 700; letter-spacing: -.03em; margin-bottom: 8px; }
.auth-left-sub { font-size: 1rem; opacity: .75; margin-bottom: 48px; }
.auth-left-feature { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 20px; }
.auth-left-icon { width: 40px; height: 40px; border-radius: var(--radius); background: rgba(255,255,255,.15); display: flex; align-items: center; justify-content: center; font-size: 1.1rem; flex-shrink: 0; }
.auth-left-feat-title { font-weight: 600; font-size: .95rem; margin-bottom: 3px; }
.auth-left-feat-desc { font-size: .825rem; opacity: .7; line-height: 1.5; }

.auth-right {
  width: 100%; max-width: 500px; background: var(--white);
  display: flex; flex-direction: column; justify-content: center;
  padding: 48px 40px; min-height: 100vh;
}
@media(max-width:600px) { .auth-right { padding: 32px 24px; } }
.auth-header-logo { font-size: 1.4rem; font-weight: 700; color: var(--blue); margin-bottom: 4px; letter-spacing: -.02em; }
.auth-header-sub { font-size: .85rem; color: var(--gray-400); margin-bottom: 36px; }
.auth-title { font-size: 1.5rem; font-weight: 700; color: var(--gray-900); margin-bottom: 6px; }
.auth-subtitle { font-size: .875rem; color: var(--gray-500); margin-bottom: 28px; }
.auth-form { display: flex; flex-direction: column; gap: 18px; }
.auth-footer-link { text-align: center; margin-top: 24px; font-size: .875rem; color: var(--gray-500); }
.auth-footer-link a { color: var(--blue); font-weight: 600; }
.auth-tabs { display: flex; gap: 4px; background: var(--gray-100); padding: 4px; border-radius: var(--radius); margin-bottom: 32px; }
.auth-tab { flex: 1; height: 36px; border-radius: 6px; font-size: .875rem; font-weight: 500; cursor: pointer; border: none; background: transparent; color: var(--gray-500); transition: all .15s; }
.auth-tab.active { background: var(--white); color: var(--gray-900); box-shadow: var(--shadow-sm); }
.auth-divider { position: relative; text-align: center; margin: 20px 0; }
.auth-divider::before { content: ''; position: absolute; top: 50%; left: 0; right: 0; height: 1px; background: var(--gray-200); }
.auth-divider span { position: relative; background: var(--white); padding: 0 12px; font-size: .8rem; color: var(--gray-400); }
.forgot-link { text-align: right; font-size: .825rem; color: var(--blue); font-weight: 500; cursor: pointer; }
.forgot-link:hover { text-decoration: underline; }
`;

function injectOnce(id, c) {
  if (!document.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = c; document.head.appendChild(s); }
}
injectOnce('auth-css', css);

export default function AuthPage() {
  const [tab, setTab] = useState('login');
  const [showForgot, setShowForgot] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="auth-root fade-in">
      <div className="auth-left">
        <div className="auth-left-logo">🍽 Resto-Connect</div>
        <div className="auth-left-sub">Restaurant Universitaire — Université de Zaghouan</div>
        {[
          { icon: '📅', title: 'Réservez à l\'avance', desc: 'Choisissez votre repas et réservez jusqu\'à la veille à 22h.' },
          { icon: '💳', title: 'Suivi du solde', desc: 'Consultez votre solde et l\'historique de vos transactions en temps réel.' },
          { icon: '📷', title: 'Entrée par QR Code', desc: 'Un QR code unique généré après chaque réservation confirmée.' },
          { icon: '📊', title: 'Menus à jour', desc: 'Consultez le menu du jour et de la semaine depuis votre smartphone.' },
        ].map((f) => (
          <div className="auth-left-feature" key={f.title}>
            <div className="auth-left-icon">{f.icon}</div>
            <div>
              <div className="auth-left-feat-title">{f.title}</div>
              <div className="auth-left-feat-desc">{f.desc}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="auth-right">
        <div className="auth-header-logo">🍽 Resto-Connect</div>
        <div className="auth-header-sub">Plateforme de gestion du restaurant universitaire</div>

        {showForgot ? (
          <ForgotForm onBack={() => setShowForgot(false)} />
        ) : (
          <>
            <div className="auth-tabs">
              <button className={`auth-tab ${tab === 'login' ? 'active' : ''}`} onClick={() => setTab('login')}>Connexion</button>
              <button className={`auth-tab ${tab === 'register' ? 'active' : ''}`} onClick={() => setTab('register')}>Créer un compte</button>
            </div>
            {tab === 'login'
              ? <LoginForm onLogin={async (email, password) => { const u = await login(email, password); navigate(u.role === 'admin' ? '/admin' : '/'); }}
                  onForgot={() => setShowForgot(true)} />
              : <RegisterForm onSuccess={() => setTab('login')} />
            }
          </>
        )}
      </div>
    </div>
  );
}

function LoginForm({ onLogin, onForgot }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { toast.error('Veuillez remplir tous les champs'); return; }
    setLoading(true);
    try {
      await onLogin(form.email, form.password);
      toast.success('Connexion réussie');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Identifiants incorrects');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <Input label="Adresse e-mail académique" type="email" placeholder="nom@univ-zaghouan.tn"
        value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
      <div>
        <Input label="Mot de passe" type="password" placeholder="••••••••"
          value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
        <div style={{ marginTop: 8 }}>
          <span className="forgot-link" onClick={onForgot}>Mot de passe oublié ?</span>
        </div>
      </div>
      <Button type="submit" full loading={loading}>Se connecter</Button>
    </form>
  );
}

function RegisterForm({ onSuccess }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { toast.error('Les mots de passe ne correspondent pas'); return; }
    if (form.password.length < 8) { toast.error('Mot de passe trop court (8 caractères min)'); return; }
    setLoading(true);
    try {
      await authAPI.register({ name: form.name, email: form.email, password: form.password });
      toast.success('Compte créé ! Vous pouvez vous connecter.');
      onSuccess();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur lors de l\'inscription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <Input label="Nom complet" placeholder="Prénom Nom" value={form.name} onChange={set('name')} required />
      <Input label="E-mail académique" type="email" placeholder="nom@univ-zaghouan.tn" value={form.email} onChange={set('email')} required />
      <Input label="Mot de passe" type="password" placeholder="8 caractères minimum" value={form.password} onChange={set('password')} required hint="Minimum 8 caractères" />
      <Input label="Confirmer le mot de passe" type="password" placeholder="••••••••" value={form.confirmPassword} onChange={set('confirmPassword')} required />
      <Button type="submit" full loading={loading}>Créer mon compte</Button>
    </form>
  );
}

function ForgotForm({ onBack }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authAPI.forgotPassword({ email });
      setSent(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--blue)', fontWeight: 600, fontSize: '.875rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font)' }}>
          ← Retour
        </button>
      </div>
      <div className="auth-title">Réinitialiser le mot de passe</div>
      <div className="auth-subtitle">Entrez votre e-mail pour recevoir un lien de réinitialisation.</div>
      {sent ? (
        <div style={{ background: 'var(--green-light)', color: 'var(--green)', padding: 16, borderRadius: 'var(--radius)', fontSize: '.9rem', fontWeight: 500 }}>
          ✅ E-mail envoyé ! Vérifiez votre boîte mail.
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit}>
          <Input label="Adresse e-mail" type="email" placeholder="nom@univ-zaghouan.tn" value={email} onChange={e => setEmail(e.target.value)} required />
          <Button type="submit" full loading={loading}>Envoyer le lien</Button>
        </form>
      )}
    </div>
  );
}
