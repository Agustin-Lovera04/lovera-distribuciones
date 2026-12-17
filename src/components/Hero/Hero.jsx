import { assetUrl } from '../../utils/assetUrl.js'
import './hero.css'

// Portada. La botella es public/hero/vino.webp (recorte con fondo transparente).
export default function Hero({ onCatalog }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__disc" />
        <div className="hero__bottle" data-aos="fade-up" data-aos-duration="1000">
          <img src={assetUrl('hero/vino.webp')} alt="Vino Callejón del Crimen Reserva" width="275" height="1069" />
        </div>
        <h1 id="hero-title">
          Buen vino.
          <br />
          Buena piel.
          <br />
          Cero <br className="hero__break" />
          mosquitos.
        </h1>
        <div className="hero__foot">
          <button type="button" className="button button--gold" onClick={onCatalog}>
            Ver catálogo
          </button>
          <p>Distribuidora en Santa Fe. Elegís acá, pedís por WhatsApp.</p>
        </div>
      </div>
    </section>
  )
}
