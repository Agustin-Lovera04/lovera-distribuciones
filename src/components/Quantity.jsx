import { useCart } from '../context/CartContext.jsx'
import { MinusIcon, PlusIcon } from './Icons/Icons.jsx'
import { waLink } from '../utils/whatsapp.js'
import { track } from '../utils/track.js'

// Control para pedir: "Agregar", o sumar/restar si ya está en el pedido.
export default function Quantity({ product }) {
  const { items, addItem, setQuantity, removeItem } = useCart()
  const inCart = items.find((item) => item.id === product.id)

  if (product.available === false || !product.price) {
    return (
      <a
        className="add-button add-button--ask"
        href={waLink(`Hola! ¿Tienen ${product.name}?`)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('consultar-sin-stock', { producto: product.name })}
      >
        Consultar
      </a>
    )
  }

  function add() {
    addItem(product, 1)
    track('agregar-producto', { producto: product.name, rubro: product.category || 'promo' })
  }

  if (!inCart) {
    return (
      <button type="button" className="add-button" onClick={add} aria-label={`Agregar ${product.name}`}>
        Agregar
      </button>
    )
  }

  return (
    <div className="stepper" role="group" aria-label={`Cantidad de ${product.name}`}>
      <button
        type="button"
        onClick={() => (inCart.quantity <= 1 ? removeItem(product.id) : setQuantity(product.id, inCart.quantity - 1))}
        aria-label="Restar una unidad"
      >
        <MinusIcon size={18} />
      </button>
      <output aria-live="polite">{inCart.quantity}</output>
      <button
        type="button"
        onClick={() => setQuantity(product.id, inCart.quantity + 1)}
        disabled={inCart.quantity >= 99}
        aria-label="Sumar una unidad"
      >
        <PlusIcon size={18} />
      </button>
    </div>
  )
}
