import { useState } from 'react'
import Quantity from '../Quantity.jsx'
import { formatPrice } from '../../utils/formatPrice.js'
import { assetUrl } from '../../utils/assetUrl.js'
import { getBulk } from '../../utils/bulk.js'
import './productCard.css'

export default function ProductCard({ product, onOpen }) {
  const [imageFailed, setImageFailed] = useState(false)
  const bulk = getBulk(product)

  return (
    <article className="card">
      <button type="button" className="card__open" onClick={() => onOpen(product)} aria-label={`Ver ${product.name}`}>
        <span className="card__media">
          {product.image && !imageFailed && (
            <img src={assetUrl(product.image)} alt="" width="400" height="400" loading="lazy" onError={() => setImageFailed(true)} />
          )}
        </span>
      </button>
      <h3 className="card__name">{product.name}</h3>
      <div className="card__foot">
        <p className="card__price">{product.available === false || !product.price ? 'Sin stock' : formatPrice(product.price)}</p>
        {bulk && (
          <p className="card__bulk">
            {formatPrice(bulk.price)} c/u llevando {bulk.qty}
          </p>
        )}
        <Quantity product={product} />
      </div>
    </article>
  )
}
