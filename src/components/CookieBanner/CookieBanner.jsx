import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import { setConsent, useConsent } from '../../utils/consent.js'
import { analyticsOn } from '../../utils/track.js'
import './CookieBanner.css'

// Aviso de privacidad: aparece al entrar y queda hasta que la persona responde.
// Con la medición activada pide permiso; sin ella, solo informa.
export default function CookieBanner() {
  const { totalItems } = useCart()
  const consent = useConsent()
  if (consent) return null

  return (
    <section className={`cookie-banner ${totalItems > 0 ? 'cookie-banner--raised' : ''}`} aria-label="Aviso de privacidad y cookies">
      <p>
        {analyticsOn
          ? 'Guardamos tu pedido en este navegador y, si aceptás, medimos el uso del sitio sin cookies. '
          : 'Guardamos tu pedido en este navegador. No usamos cookies de seguimiento. '}
        <Link to="/privacidad">Privacidad</Link> y <Link to="/terminos">términos</Link>.
      </p>
      <div className="cookie-banner__actions">
        {analyticsOn && (
          <button type="button" onClick={() => setConsent('necessary')}>
            Solo lo necesario
          </button>
        )}
        <button type="button" onClick={() => setConsent(analyticsOn ? 'accepted' : 'necessary')}>
          {analyticsOn ? 'Aceptar' : 'Entendido'}
        </button>
      </div>
    </section>
  )
}
