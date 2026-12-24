// Lee el precio por caja/pack que ya está escrito en la descripción.
// Ej: "Caja de 12 u. $14.200 c/u"  ->  { qty: 12, price: 14200 }
// Si no hay, o no conviene frente al precio unitario, devuelve null.
export function getBulk(product) {
  // Si el precio vino de la planilla, manda ese.
  if (product.bulk !== undefined) {
    const { bulk } = product
    return bulk && bulk.qty > 1 && bulk.price < product.price ? bulk : null
  }
  const text = product.description || ''
  const qty = text.match(/^(?:caja|pack)[^\d$]*(\d+)/i)
  const price = text.match(/\$\s*([\d.]+)\s*(?:c\s*)?\/\s*u/i)
  if (!qty || !price) return null
  const value = Number(price[1].replace(/\./g, ''))
  if (!value || value >= product.price) return null
  return { qty: Number(qty[1]), price: value }
}

// Descripción sin la parte del precio por caja.
export function getDescription(product) {
  const text = (product.description || '').trim()
  if (text === '0') return ''
  if (/^(caja|pack|\$)/i.test(text)) return (text.split(/-{3,}/)[1] || '').trim()
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// Precio de cada unidad según cuántas se llevan: al llegar a la cantidad
// del pack ("llevando 3"), todas las unidades pasan al precio por cantidad.
export function getUnitPrice(product, quantity) {
  const bulk = getBulk(product)
  return bulk && quantity >= bulk.qty ? bulk.price : product.price
}
