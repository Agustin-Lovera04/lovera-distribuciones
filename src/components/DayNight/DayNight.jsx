import { products } from '../../data/products.js'
import { formatPrice } from '../../utils/formatPrice.js'
import { assetUrl } from '../../utils/assetUrl.js'
import './dayNight.css'

// Sección de temporada. `product` es el principio del nombre en products.js
// (de ahí sale el precio) y `search` es lo que busca el botón en el catálogo.
const sides = [
  {
    id: 'day',
    title: 'De día, sol.',
    label: 'Bronceador Nivea Sun',
    product: 'Bronceador Solar Nivea Intense Bronze',
    button: 'Ver solares',
    search: 'solar',
    image: 'hero/bronceador.webp',
  },
  {
    id: 'night',
    title: 'De noche, mosquitos.',
    label: 'Off! Family aerosol',
    product: 'Off Family Aerosol',
    button: 'Ver repelentes',
    search: 'off',
    image: 'hero/off.webp',
  },
]

export default function DayNight({ onSearch }) {
  return (
    <section className="day-night" aria-label="De temporada">
      {sides.map((side) => {
        const product = products.find((p) => p.name.startsWith(side.product))
        return (
          <div key={side.id} className={`season season--${side.id}`}>
            <h2>{side.title}</h2>
            <div className="season__image" data-aos="fade-up">
              <img src={assetUrl(side.image)} alt="" loading="lazy" />
            </div>
            <div className="season__foot">
              <p>
                {side.label}
                {product && product.available !== false && (
                  <>
                    <br />
                    {formatPrice(product.price)}
                  </>
                )}
              </p>
              <button type="button" className="button" onClick={() => onSearch(side.search)}>
                {side.button}
              </button>
            </div>
          </div>
        )
      })}
    </section>
  )
}
