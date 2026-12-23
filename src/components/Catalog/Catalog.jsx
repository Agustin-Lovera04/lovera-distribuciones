import { useEffect, useState } from 'react'
import ProductCard from '../ProductCard/ProductCard.jsx'
import { categories, drinkTypes } from '../../data/categories.js'
import { waLink } from '../../utils/whatsapp.js'
import { track } from '../../utils/track.js'
import AlcoholNotice from '../AlcoholNotice.jsx'
import './catalog.css'

const FIRST_PAGE = 12 // cuántos productos se muestran al principio
const NEXT_PAGE = 24 // cuántos se suman con "Ver más"

export default function Catalog({ products, search, category, subcategory, sort, onCategory, onSubcategory, onSort, onReset, onOpen }) {
  const [limit, setLimit] = useState(FIRST_PAGE)

  // al cambiar filtros, búsqueda u orden, vuelve a empezar
  useEffect(() => {
    setLimit(FIRST_PAGE)
  }, [products])

  // Lo que la gente busca y no encuentra: sirve para saber qué sumar al catálogo.
  const missed = products.length === 0 ? search.trim() : ''
  useEffect(() => {
    if (missed.length < 3) return
    const timer = setTimeout(() => track('busqueda-sin-resultado', { texto: missed.slice(0, 60) }), 1500)
    return () => clearTimeout(timer)
  }, [missed])

  return (
    <section className="catalog" id="catalogo" aria-labelledby="catalog-title">
      <div className="container catalog__head">
        <h2 id="catalog-title">Todo el catálogo</h2>
        <label className="catalog__sort">
          Ordenar
          <select value={sort} onChange={(e) => onSort(e.target.value)}>
            <option value="">Por rubro</option>
            <option value="asc">Menor precio</option>
            <option value="desc">Mayor precio</option>
          </select>
        </label>
      </div>

      <div className="filters">
        <div className="container">
          <div className="filters__row" role="group" aria-label="Rubro">
            <button type="button" aria-pressed={!category} onClick={() => onCategory(null)}>
              Todo
            </button>
            {categories.map((c) => (
              <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => onCategory(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
          {category === 'bebidas' && (
            <div className="filters__row filters__row--sub" role="group" aria-label="Tipo de bebida">
              {drinkTypes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={subcategory === t.id}
                  onClick={() => onSubcategory(subcategory === t.id ? null : t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="container">
        <p className="catalog__count" role="status">
          {products.length} {products.length === 1 ? 'producto' : 'productos'}
          {search.trim() && ` para “${search.trim()}”`}
        </p>
        {products.some((p) => p.category === 'bebidas') && <AlcoholNotice />}

        {products.length === 0 ? (
          <div className="catalog__empty">
            <p>No lo tenemos publicado. Preguntanos, quizás lo podemos conseguir.</p>
            <a className="button" href={waLink(`Hola! Busco este producto: ${search.trim()}`)} target="_blank" rel="noopener noreferrer">
              Preguntar por WhatsApp
            </a>
            <button type="button" className="text-button" onClick={onReset}>
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          <ul className="grid">
            {products.slice(0, limit).map((product) => (
              <li key={product.id}>
                <ProductCard product={product} onOpen={onOpen} />
              </li>
            ))}
          </ul>
        )}

        {products.length > limit && (
          <>
          <p className="catalog__progress">
            Viste {limit} de {products.length}
          </p>
          <button type="button" className="button button--line catalog__more" onClick={() => setLimit(limit + NEXT_PAGE)}>
            Ver más productos
          </button>
          </>
        )}
      </div>
    </section>
  )
}
