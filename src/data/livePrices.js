// =======================================================================
//  PRECIOS EN VIVO DESDE LA PLANILLA
//
//  Pegá acá el link de la pestaña "Web" de "Lovera - Precios":
//  Archivo > Compartir > Publicar en la web > hoja "Web" > formato CSV.
//
//  Si el link está vacío, o la planilla no responde, la web usa los
//  precios guardados en products.js. Nunca se queda sin precios.
// =======================================================================
export const SHEET_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vQNnhWateHIaaYTU2WfI5Dcs70pxQhZI2YCvcPXzOKlR1ivn_7KjkxTTcVtNw4vRbvamvvFiR7pysZX/pub?gid=1728644908&single=true&output=csv'

// ---- De acá para abajo no hace falta tocar nada ----
import { products } from './products.js'

const toNumber = (text) => Number(String(text || '').replace(/[^\d]/g, ''))
const toCells = (line) => line.split(',').map((cell) => cell.replace(/^"|"$/g, '').trim())

export function applyPrices(csv) {
  const [header, ...lines] = csv.trim().split(/\r?\n/)
  if (!header.startsWith('id,precio,disponible')) return
  const byId = new Map(lines.map(toCells).map((cells) => [cells[0], cells]))
  for (const product of products) {
    const cells = byId.get(product.id)
    if (!cells) continue
    const [, price, stock, packQty, packPrice] = cells
    product.available = stock === 'Sí' && toNumber(price) > 0
    if (toNumber(price) > 0) product.price = toNumber(price)
    product.bulk = toNumber(packPrice) > 0 ? { qty: toNumber(packQty), price: toNumber(packPrice) } : null
  }
}

export async function loadPrices() {
  if (!SHEET_URL) return
  const control = new AbortController()
  const timer = setTimeout(() => control.abort(), 2500)
  try {
    const response = await fetch(SHEET_URL, { signal: control.signal })
    if (response.ok) applyPrices(await response.text())
  } catch {
    // Sin conexión con la planilla: quedan los precios de products.js.
  } finally {
    clearTimeout(timer)
  }
}
