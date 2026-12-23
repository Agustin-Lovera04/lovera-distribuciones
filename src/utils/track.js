import { analytics } from '../config/analytics.js'
import { getConsent, onConsentChange } from './consent.js'

// Solo se mide el sitio publicado, no las pruebas en tu computadora, y
// solo si la persona lo aceptó en el aviso de privacidad.
export const analyticsOn = analytics.websiteId !== ''
const allowed = () => analyticsOn && import.meta.env.PROD && getConsent() === 'accepted'

let loaded = false
function load() {
  if (loaded || !allowed()) return
  loaded = true
  const script = document.createElement('script')
  script.defer = true
  script.src = analytics.scriptUrl
  script.dataset.websiteId = analytics.websiteId
  // Umami consulta esta función antes de cada envío: si se retira el permiso, no sale nada.
  window.loveraBeforeSend = (type, payload) => (allowed() ? payload : false)
  script.dataset.beforeSend = 'loveraBeforeSend'
  document.head.append(script)
}

export function startAnalytics() {
  load()
  onConsentChange(load)
}

// Registra una acción. Si la medición está apagada o bloqueada, no hace nada:
// nunca puede frenar un pedido.
export function track(event, data) {
  if (!allowed()) return
  try {
    window.umami?.track(event, data)
  } catch {
    // La medición es opcional.
  }
}
