import { useEffect, useRef, useState } from 'react'
import { assetUrl } from '../../utils/assetUrl.js'
import AlcoholNotice from '../AlcoholNotice.jsx'
import './hero.css'

// Portada: cada frase del título trae su producto a escena. Al entrar pasan los
// tres una vez y queda el vino; después se cambia tocando (o señalando) la frase.
// Las fotos son recortes con fondo transparente de public/hero/.
const scenes = [
  { id: 'vino', line: 'Buen vino.', image: 'vino', alt: 'Vino Callejón del Crimen Reserva', width: 275, height: 1069 },
  { id: 'piel', line: 'Buena piel.', image: 'bronceador', alt: 'Bronceador Nivea Sun', width: 309, height: 889 },
  { id: 'off', line: 'Cero mosquitos.', image: 'off', alt: 'Repelente Off! Family', width: 331, height: 779 },
]
const STEP = 1500 // cuánto dura cada producto en la pasada inicial (ms)

export default function Hero({ onCatalog }) {
  const [active, setActive] = useState(0)
  const [focused, setFocused] = useState(false) // atenúa las otras frases
  const images = useRef([])
  const timers = useRef([])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let cancelled = false
    // Espera a que las tres fotos estén listas: nunca entra una escena vacía.
    Promise.all(images.current.map((img) => img.decode()))
      .then(() => {
        if (cancelled) return
        timers.current = [
          setTimeout(() => { setFocused(true); setActive(1) }, STEP),
          setTimeout(() => setActive(2), STEP * 2),
          setTimeout(() => { setActive(0); setFocused(false) }, STEP * 3),
        ]
      })
      .catch(() => {}) // si una foto falla, queda el vino
    return () => {
      cancelled = true
      timers.current.forEach(clearTimeout)
    }
  }, [])

  function show(index) {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setActive(index)
    setFocused(true)
  }

  return (
    <section className="hero" aria-labelledby="hero-title" data-scene={scenes[active].id}>
      <div className="hero__inner">
        <div className="hero__disc">
          {scenes.map((scene, i) => (
            <span key={scene.id} className={`hero__light hero__light--${scene.id} ${i === active ? 'is-on' : ''}`} />
          ))}
        </div>
        <div className="hero__stage">
          {scenes.map((scene, i) => (
            <img
              key={scene.id}
              ref={(el) => { images.current[i] = el }}
              className={`hero__product hero__product--${scene.id} ${i === active ? 'is-on' : ''}`}
              src={assetUrl(`hero/${scene.image}.webp`)}
              alt={i === active ? scene.alt : ''}
              width={scene.width}
              height={scene.height}
            />
          ))}
        </div>
        <h1 id="hero-title" className={focused ? 'is-focused' : ''} onPointerLeave={(e) => e.pointerType === 'mouse' && setFocused(false)}>
          {scenes.map((scene, i) => (
            <button
              key={scene.id}
              type="button"
              className={i === active ? 'is-on' : ''}
              aria-pressed={i === active}
              onClick={() => show(i)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && show(i)}
            >
              {scene.id === 'off' ? <>Cero <br className="hero__break" />mosquitos.</> : scene.line}
            </button>
          ))}
        </h1>
        <div className="hero__foot">
          <button type="button" className="button button--gold" onClick={onCatalog}>
            Ver catálogo
          </button>
          <p>Distribuidora en Santa Fe. Elegís acá, pedís por WhatsApp.</p>
        </div>
        <AlcoholNotice className="hero__legal" />
      </div>
    </section>
  )
}
