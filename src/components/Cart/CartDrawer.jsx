import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { findProduct, useCart } from '../../context/CartContext.jsx'
import { formatPrice } from '../../utils/formatPrice.js'
import { assetUrl } from '../../utils/assetUrl.js'
import { buildWhatsAppOrderLink } from '../../utils/whatsapp.js'
import { getBulk } from '../../utils/bulk.js'
import { getLabel } from '../../utils/promoLabel.js'
import { track } from '../../utils/track.js'
import { CloseIcon, MinusIcon, PlusIcon, TrashIcon, WhatsAppIcon } from '../Icons/Icons.jsx'
import AlcoholNotice from '../AlcoholNotice.jsx'
import './cartDrawer.css'

const FOCUSABLE = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'

// Cuánto falta para el precio por cantidad, o que ya está aplicado.
function bulkHint(product, quantity) {
  const bulk = product && getBulk(product)
  if (!bulk) return ''
  const missing = bulk.qty - quantity
  if (missing > 0) return `Sumá ${missing} más y te queda a ${formatPrice(bulk.price)} c/u`
  return `Precio por cantidad aplicado: ahorrás ${formatPrice((product.price - bulk.price) * quantity)}`
}

export default function CartDrawer({ onClose }) {
  const { items, totalItems, totalPrice, totalSaved, removeItem, setQuantity, clear } = useCart()
  const dialogRef = useRef(null)

  useEffect(() => {
    track('abrir-pedido')
    dialogRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden' // evita scroll de fondo mientras está abierto
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  function onKeyDown(e) {
    if (e.key === 'Escape') {
      onClose()
      return
    }
    if (e.key !== 'Tab') return
    // el foco se queda dentro del carrito mientras está abierto
    const nodes = dialogRef.current?.querySelectorAll(FOCUSABLE)
    if (!nodes || nodes.length === 0) return
    const first = nodes[0]
    const last = nodes[nodes.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const hasAlcohol = items.some((item) => findProduct(item.id)?.category === 'bebidas')
  const whatsappLink = items.length > 0 ? buildWhatsAppOrderLink(items) : null

  // Se dibuja en <body> para que nada (encabezado, barra de pedido) quede por encima.
  return createPortal(
    <div className="cart-overlay" onClick={onClose}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        tabIndex={-1}
        ref={dialogRef}
        onKeyDown={onKeyDown}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-drawer__head">
          <h2 id="cart-title">Tu pedido</h2>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Cerrar carrito">
            <CloseIcon />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-drawer__empty">
            <p className="cart-drawer__empty-title">Tu carrito está vacío.</p>
            <p>Sumá productos del catálogo y los ves acá antes de enviar el pedido.</p>
            <button type="button" className="button" onClick={onClose}>
              Ver catálogo
            </button>
          </div>
        ) : (
          <>
            <ul className="cart-drawer__list">
              {items.map((item) => {
                const product = findProduct(item.id)
                const label = getLabel(product || item)
                const hint = bulkHint(product, item.quantity)
                return (
                <li key={item.id} className="cart-item">
                  <div className="cart-item__thumb">
                    {item.image && (
                      <img src={assetUrl(item.image)} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.display = 'none')} />
                    )}
                  </div>
                  <div className="cart-item__info">
                    <p className="cart-item__name">{label.name}</p>
                    {label.detail && <p className="cart-item__detail">{label.detail}</p>}
                    <p className="cart-item__unit">{item.unitPrice < item.price && <s>{formatPrice(item.price)}</s>} {formatPrice(item.unitPrice)} c/u</p>
                    <div className="stepper" role="group" aria-label={`Cantidad de ${item.name}`}>
                      <button
                        type="button"
                        onClick={() => setQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        aria-label="Restar una unidad"
                      >
                        <MinusIcon size={18} />
                      </button>
                      <output aria-live="polite">{item.quantity}</output>
                      <button
                        type="button"
                        onClick={() => setQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= 99}
                        aria-label="Sumar una unidad"
                      >
                        <PlusIcon size={18} />
                      </button>
                    </div>
                    {hint && <p className="cart-item__hint">{hint}</p>}
                  </div>
                  <div className="cart-item__side">
                    <p className="cart-item__subtotal">{formatPrice(item.unitPrice * item.quantity)}</p>
                    <button
                      type="button"
                      className="icon-button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Quitar ${item.name} del carrito`}
                    >
                      <TrashIcon size={20} />
                    </button>
                  </div>
                </li>
                )
              })}
            </ul>

            <div className="cart-drawer__foot">
              <div className="cart-drawer__total">
                <span>Total estimado</span>
                <strong>{formatPrice(totalPrice)}</strong>
              </div>
              {totalSaved > 0 && (
                <p className="cart-drawer__saved">
                  <span>Ahorro por cantidad</span>
                  <strong>{formatPrice(totalSaved)}</strong>
                </p>
              )}
              <p className="cart-drawer__note">
                Te confirmamos stock, precio final, pago y entrega por WhatsApp. Tenés 10 días corridos para <Link to="/arrepentimiento" onClick={onClose}>arrepentirte</Link>. Mirá los <Link to="/terminos" onClick={onClose}>términos</Link>.
              </p>
              {hasAlcohol && <AlcoholNotice />}
              <a
                className="button button--block"
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('enviar-pedido', { productos: totalItems, total: totalPrice })}
              >
                <WhatsAppIcon />
                Enviar pedido por WhatsApp
              </a>
              <button type="button" className="text-button" onClick={clear}>
                Vaciar carrito
              </button>
            </div>
          </>
        )}
      </aside>
    </div>,
    document.body
  )
}
