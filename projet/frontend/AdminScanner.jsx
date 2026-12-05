import React, { useState } from 'react';
import { reservationAPI } from '../../api';
import { Button, Input, Card } from '../../components/UI';
import toast from 'react-hot-toast';

const css = `
.scanner-page h1 { font-size: 1.3rem; font-weight: 700; color: var(--gray-900); margin-bottom: 4px; }
.scanner-page .page-sub { font-size: .875rem; color: var(--gray-400); margin-bottom: 32px; }
.scanner-result { padding: 24px; border-radius: var(--radius-xl); text-align: center; border: 2px solid; margin-top: 24px; }
.scanner-result.success { background: var(--green-light); border-color: var(--green); }
.scanner-result.error { background: var(--red-light); border-color: var(--red); }
.scanner-result-icon { font-size: 3rem; margin-bottom: 12px; }
.scanner-result-title { font-size: 1.1rem; font-weight: 700; margin-bottom: 8px; }
.scanner-result.success .scanner-result-title { color: var(--green); }
.scanner-result.error .scanner-result-title { color: var(--red); }
.scanner-result-info { font-size: .875rem; color: var(--gray-600); line-height: 1.6; }
.scanner-box { max-width: 480px; margin: 0 auto; }
.manual-input-area { display: flex; flex-direction: column; gap: 14px; }
.qr-preview-zone { border: 2px dashed var(--gray-300); border-radius: var(--radius-xl); min-height: 200px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; color: var(--gray-400); font-size: .875rem; background: var(--gray-50); padding: 24px; text-align: center; }
.qr-preview-zone .zone-icon { font-size: 3rem; opacity: .4; }
`;

function injectOnce(id, c) {
  if (!document.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = c; document.head.appendChild(s); }
}
injectOnce('scanner-css', css);

export default function AdminScanner() {
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleValidate = async () => {
    if (!token.trim()) { toast.error('Entrez un token QR'); return; }
    setLoading(true);
    setResult(null);
    try {
      const { data } = await reservationAPI.validate(token.trim());
      setResult({ success: true, data });
      toast.success('Réservation validée !');
      setToken('');
    } catch (err) {
      const msg = err.response?.data?.message || 'QR Code invalide ou déjà utilisé';
      setResult({ success: false, message: msg });
    } finally { setLoading(false); }
  };

  return (
    <div className="scanner-page fade-up">
      <h1>Scanner QR Code</h1>
      <div className="page-sub">Validez l'entrée des étudiants en scannant leur QR Code</div>

      <div className="scanner-box">
        <div className="qr-preview-zone">
          <div className="zone-icon">📷</div>
          <div>Zone de scan caméra</div>
          <div style={{ fontSize: '.8rem', color: 'var(--gray-300)' }}>
            Connectez un scanner USB ou utilisez la saisie manuelle ci-dessous
          </div>
        </div>

        <div style={{ margin: '24px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ flex: 1, height: 1, background: 'var(--gray-200)' }} />
          <span style={{ fontSize: '.8rem', color: 'var(--gray-400)' }}>ou saisie manuelle</span>
          <div style={{ flex: 1, height: 1, background: 'var(--gray-200)' }} />
        </div>

        <div className="manual-input-area">
          <Input label="Token QR Code" placeholder="Collez ou tapez le token ici…"
            value={token} onChange={e => setToken(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleValidate()} />
          <Button variant="primary" full size="lg" loading={loading} onClick={handleValidate}>
            ✅ Valider la réservation
          </Button>
        </div>

        {result && (
          <div className={`scanner-result ${result.success ? 'success' : 'error'}`}>
            <div className="scanner-result-icon">{result.success ? '✅' : '❌'}</div>
            <div className="scanner-result-title">
              {result.success ? 'Réservation validée !' : 'Validation échouée'}
            </div>
            {result.success && result.data && (
              <div className="scanner-result-info">
                <strong>{result.data.student?.name || result.data.studentName}</strong><br />
                Plat : {result.data.menu?.name || result.data.menuName}<br />
                Montant déduit : <strong>{Number(result.data.price || result.data.menu?.price || 0).toFixed(3)} DT</strong>
              </div>
            )}
            {!result.success && (
              <div className="scanner-result-info">{result.message}</div>
            )}
          </div>
        )}

        <Card style={{ marginTop: 32 }}>
          <div style={{ fontSize: '.8125rem', fontWeight: 700, color: 'var(--gray-600)', marginBottom: 12 }}>Codes de réponse</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '.8125rem', color: 'var(--gray-500)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.65rem', color: 'var(--green)', fontWeight: 700, flexShrink: 0 }}>✔</span>
              Affichage vert : réservation validée, solde débité
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--red-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.65rem', color: 'var(--red)', fontWeight: 700, flexShrink: 0 }}>✖</span>
              Affichage rouge : solde insuffisant / QR déjà utilisé / non trouvé
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
