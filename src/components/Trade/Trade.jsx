import { useEffect, useRef, useState } from 'react'
import { assetUrl } from '../../utils/assetUrl.js'
import { waLink } from '../../utils/whatsapp.js'
import { track } from '../../utils/track.js'
import AlcoholNotice from '../AlcoholNotice.jsx'
import './trade.css'

// Sección para kioscos y negocios. Cada producto: archivo de public/hero/,
// alto, distancia a la izquierda y al piso (en % de la zona de imágenes).
const lineup = [
  { src: 'whisky', height: 74, left: 0, bottom: 4 },
  { src: 'champagne', height: 91, left: 64, bottom: 4 },
  { src: 'lyso', height: 67, left: 85, bottom: 4 },
  { src: 'vino', height: 94, left: 23, bottom: 4 },
  { src: 'lata', height: 30, left: 31, bottom: 1 },
  { src: 'off', height: 40, left: 55, bottom: 0 },
]

export default function Trade() {
  // Los productos llegan de a uno cuando la sección entra en pantalla.
  const stage = useRef(null)
  const [arrived, setArrived] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setArrived(true), { threshold: 0.25 })
    observer.observe(stage.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="trade" id="negocios" aria-labelledby="trade-title">
      <div className="container trade__inner">
        <div className="trade__text">
          <h2 id="trade-title">¿Tenés un kiosco?</h2>
          <p>Te pasamos la lista mayorista y te armamos un pedido a medida de tu negocio.</p>
          <a
            className="button button--gold"
            href={waLink('Hola! Tengo un negocio y quiero la lista mayorista.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('lista-mayorista')}
          >
            Pedir lista mayorista
          </a>
          <AlcoholNotice />
        </div>
        <div className="trade__stage" ref={stage} data-arrived={arrived}>
          {lineup.map((p, i) => (
            <div key={p.src} className="trade__item" style={{ height: `${p.height}%`, left: `${p.left}%`, bottom: `${p.bottom}%`, '--order': i }}>
              <img src={assetUrl(`hero/${p.src}.webp`)} alt="" loading="lazy" />
              <img className="trade__reflection" src={assetUrl(`hero/${p.src}.webp`)} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
