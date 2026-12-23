// Verifica que cada imagen de products.js (y de la promo) exista en public/.
// Uso: node scripts/check-images.mjs
import { existsSync } from 'node:fs'
import { products } from '../src/data/products.js'
import { promo } from '../src/config/promo.js'

const items = [...products, ...promo.offers]
const missing = items.filter((p) => p.image && !existsSync(`public/${p.image.replace(/^\//, '')}`))
const noImage = items.filter((p) => !p.image)

for (const p of missing) console.log(`FALTA  ${p.id}  ${p.image}`)
for (const p of noImage) console.log(`SIN FOTO  ${p.id}  ${p.name}`)
console.log(`\n${items.length} productos revisados, ${missing.length} imágenes faltantes, ${noImage.length} sin foto.`)
process.exit(missing.length ? 1 : 0)
