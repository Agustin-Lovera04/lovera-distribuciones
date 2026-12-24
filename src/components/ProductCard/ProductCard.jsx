import { useState } from 'react'
import Quantity from '../Quantity.jsx'
import { formatPrice } from '../../utils/formatPrice.js'
import { assetUrl } from '../../utils/assetUrl.js'
import { getBulk } from '../../utils/bulk.js'
import { getLabel } from '../../utils/promoLabel.js'
import './productCard.css'

export default function ProductCard({ product, onOpen }) {
  const [imageFailed, setImageFailed] = useState(false)
  const bulk = getBulk(product)
  const label = getLabel(product)

  return (
    <article className="card">
      <button type="button" className="card__open" onClick={() => onOpen(product)} aria-label={`Ver ${product.name}`}>
        {label.isPromo && <span className="card__promo">Promo semanal</span>}
        <span className="card__media">
          {product.image && !imageFailed && (
            <img src={assetUrl(product.image)} alt="" width="400" height="400" loading="lazy" onError={() => setImageFailed(true)} />
          )}
        </span>
      </button>
      <h3 className="card__name">{label.name}</h3>
      {label.detail && <p className="card__detail">{label.detail}</p>}
      <div className="card__foot">
        <p className="card__price">{product.available === false || !product.price ? 'Sin stock' : formatPrice(product.price)}</p>
        {/* El renglón queda siempre para que los precios se alineen entre tarjetas. */}
        <p className="card__bulk">{bulk && `${formatPrice(bulk.price)} c/u llevando ${bulk.qty}`}</p>
        <Quantity product={product} />
      </div>
    </article>
  )
}
