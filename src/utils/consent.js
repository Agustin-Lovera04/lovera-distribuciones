import { useSyncExternalStore } from 'react'

// Respuesta al aviso de privacidad: 'accepted' (con medición), 'necessary'
// (solo lo necesario) o null si todavía no contestó.
const KEY = 'lovera-privacy-choice'
const listeners = new Set()

function read() {
  try {
    const value = localStorage.getItem(KEY)
    return value === 'accepted' || value === 'necessary' ? value : null
  } catch {
    return null
  }
}

let choice = read()

export const getConsent = () => choice

export function onConsentChange(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function setConsent(value) {
  choice = value
  try {
    if (value) localStorage.setItem(KEY, value)
    else localStorage.removeItem(KEY)
  } catch {
    // Sin almacenamiento disponible: vale solo por esta visita.
  }
  listeners.forEach((listener) => listener())
}

export const resetConsent = () => setConsent(null)
export const useConsent = () => useSyncExternalStore(onConsentChange, getConsent)
