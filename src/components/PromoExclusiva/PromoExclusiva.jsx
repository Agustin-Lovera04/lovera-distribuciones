import Quantity from '../Quantity.jsx'
import { activeOffers, promo } from '../../config/promo.js'
import { useGoToSection } from '../../hooks/useGoToSection.js'
import { formatPrice } from '../../utils/formatPrice.js'
import { assetUrl } from '../../utils/assetUrl.js'
import './promoExclusiva.css'

// Se activa y se edita en src/config/promo.js

function untilLabel() {
  if (!promo.until) return ''
  const date = new Date(`${promo.until}T12:00:00`)
  return `Hasta el ${date.toLocaleDateString('es-AR', { day: 'numeric', month: 'long' })}`
}

// Franja de arriba de todo
export function PromoBar() {
  const goTo = useGoToSection()
  if (activeOffers.length === 0) return null
  return (
    <a className="promo-bar" href="#/" onClick={goTo('promo')}>
      <strong>{promo.title}:</strong> {activeOffers[0].name} a {formatPrice(activeOffers[0].price)}
    </a>
  )
}

// Sección completa
export default function PromoExclusiva() {
  if (activeOffers.length === 0) return null
  return (
    <section className="promo" id="promo" aria-labelledby="promo-title">
      <div className="container">
        <div className="promo__head">
          <h2 id="promo-title">{promo.title}</h2>
          {promo.until && <p>{untilLabel()}</p>}
        </div>
        <div className="promo__list">
          {activeOffers.map((offer) => (
            <article key={offer.id} className="offer" data-aos="fade-up">
              <img src={assetUrl(offer.image)} alt="" />
              <div className="offer__body">
                <h3>{offer.name}</h3>
                {offer.text && <p className="offer__text">{offer.text}</p>}
                <p className="offer__price">
                  {offer.oldPrice > offer.price && (
                    <s>
                      <span className="visually-hidden">Antes </span>
                      {formatPrice(offer.oldPrice)}
                    </s>
                  )}
                  <strong>{formatPrice(offer.price)}</strong>
                </p>
                <Quantity product={offer} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
