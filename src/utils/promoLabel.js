// Las promos se cargan en products.js con el nombre "... - Promo semanal" y el
// contenido en la descripción. Acá se separa para mostrarlo claro:
//   name: "PACK DE 3u. - Promo semanal", description: "Body Milk 125ml - Pack de 3u. ..."
//   ->  { isPromo: true, name: "Pack de 3u.", detail: "Body Milk 125ml" }
const SUFFIX = /\s*-\s*promo semanal\s*$/i

export function getLabel(product) {
  if (!SUFFIX.test(product.name)) return { isPromo: false, name: product.name, detail: '' }
  const name = product.name
    .replace(SUFFIX, '')
    .replace(/^PROMO EXCLUSIVA\.?$/, 'Promo exclusiva')
    .replace(/^PACK DE\b/, 'Pack de')
    .replace(/^PACK\b/, 'Pack')
  const detail = (product.description || '').split(/\s+-\s+pack\b/i)[0].replaceAll(' / ', ' + ').trim()
  return { isPromo: true, name, detail }
}
