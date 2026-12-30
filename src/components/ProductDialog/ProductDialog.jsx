import { useEffect, useRef } from 'react'
import Quantity from '../Quantity.jsx'
import ShareButton from '../ShareButton/ShareButton.jsx'
import { CloseIcon } from '../Icons/Icons.jsx'
import { formatPrice } from '../../utils/formatPrice.js'
import { assetUrl } from '../../utils/assetUrl.js'
import { getBulk, getDescription } from '../../utils/bulk.js'
import { getLabel } from '../../utils/promoLabel.js'
import { track } from '../../utils/track.js'
import AlcoholNotice from '../AlcoholNotice.jsx'
import './productDialog.css'

// Detalle del producto: foto grande y descripción completa.
export default function ProductDialog({ product, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    ref.current.showModal()
    track('ver-producto', { producto: product.name })
  }, [product])

  const bulk = getBulk(product)
  const label = getLabel(product)
  const description = label.detail || getDescription(product)
  const soldOut = product.available === false || !product.price

  return (
    <dialog
      ref={ref}
      className="detail"
      aria-labelledby="detail-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <div className="detail__inner">
        <button type="button" className="icon-button detail__close" onClick={() => ref.current.close()} aria-label="Cerrar">
          <CloseIcon />
        </button>
        {product.image && (
          <img src={assetUrl(product.image)} alt={product.name} onError={(e) => (e.currentTarget.style.display = 'none')} />
        )}
        <div className="detail__body">
          <h2 id="detail-title">{label.name}</h2>
          {label.isPromo && <p className="detail__promo">Promo semanal</p>}
          <p className="detail__price">{soldOut ? 'Sin stock' : formatPrice(product.price)}</p>
          {bulk && (
            <p className="card__bulk">
              {formatPrice(bulk.price)} c/u llevando {bulk.qty}
            </p>
          )}
          {description && <p className="detail__text">{description}</p>}
          <Quantity product={product} />
          <ShareButton product={product} title={label.name} />
          {product.category === 'bebidas' && <AlcoholNotice />}
        </div>
      </div>
    </dialog>
  )
}
