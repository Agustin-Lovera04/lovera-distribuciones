import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

// Al publicar (npm run build) crea una página chiquita por producto en /p/ID/.
// WhatsApp lee de ahí la foto y el nombre para la vista previa, y a la persona
// la lleva directo al producto abierto en el catálogo.
// Se arma solo desde products.js: no hay que tocar nada al sumar productos.
const ORIGIN = 'https://agustin-lovera04.github.io'

const escape = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

function page({ title, description, url, image, target }) {
  return `<!doctype html>
<html lang="es-AR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>${escape(title)} | Lovera Distribuciones</title>
    <meta name="description" content="${escape(description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Lovera Distribuciones" />
    <meta property="og:locale" content="es_AR" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:url" content="${escape(url)}" />
    <meta property="og:image" content="${escape(image)}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <script>location.replace(${JSON.stringify(target)})</script>
  </head>
  <body><a href="${escape(target)}">Ver ${escape(title)}</a></body>
</html>
`
}

export default function sharePages() {
  let config
  return {
    name: 'share-pages',
    apply: 'build',
    configResolved(resolved) {
      config = resolved
    },
    async closeBundle() {
      const load = (file) => import(pathToFileURL(join(config.root, file)).href)
      const { default: sharp } = await import('sharp')
      const { products } = await load('src/data/products.js')
      const { getLabel } = await load('src/utils/promoLabel.js')
      const out = join(config.root, config.build.outDir)

      for (const product of products) {
        const label = getLabel(product)
        const folder = join(out, 'p', product.id)
        const url = `${ORIGIN}${config.base}p/${product.id}/`
        let image = `${ORIGIN}${config.base}og-image.jpg`
        await mkdir(folder, { recursive: true })
        try {
          // Fondo blanco y formato apaisado: así WhatsApp la muestra entera.
          await sharp(join(config.publicDir, product.image))
            .rotate()
            .resize(1120, 570, { fit: 'inside' })
            .flatten({ background: '#fff' })
            .toBuffer({ resolveWithObject: true })
            .then(({ data, info }) => {
              const x = 1200 - info.width
              const y = 630 - info.height
              return sharp(data)
                .extend({ left: x >> 1, right: x - (x >> 1), top: y >> 1, bottom: y - (y >> 1), background: '#fff' })
                .jpeg({ quality: 82 })
                .toFile(join(folder, 'foto.jpg'))
            })
          image = `${url}foto.jpg`
        } catch (error) {
          // Una foto con problemas no puede frenar la publicación del sitio.
          config.logger.warn(`Sin foto para compartir ${product.id}: ${error.message}`)
        }
        await writeFile(
          join(folder, 'index.html'),
          page({
            title: label.detail ? `${label.name}: ${label.detail}` : label.name,
            // Sin precio: WhatsApp guarda la vista previa y quedaría viejo.
            description: `Mirá el precio y pedilo por WhatsApp.${product.category === 'bebidas' ? ' Prohibida su venta a menores de 18 años.' : ''}`,
            url,
            image,
            target: `${config.base}#/?producto=${product.id}`,
          })
        )
      }

      // Link de un producto que ya no está: lleva al catálogo.
      await writeFile(
        join(out, '404.html'),
        `<!doctype html><html lang="es-AR"><head><meta charset="UTF-8" /><title>Lovera Distribuciones</title><script>location.replace(${JSON.stringify(config.base)})</script></head><body><a href="${config.base}">Ver el catálogo</a></body></html>\n`
      )
      config.logger.info(`${products.length} links de productos para compartir`)
    },
  }
}
