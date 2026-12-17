import { useEffect, useState } from 'react'
import ProductCard from '../ProductCard/ProductCard.jsx'
import { categories, drinkTypes } from '../../data/categories.js'
import { waLink } from '../../utils/whatsapp.js'
import './catalog.css'

const PAGE_SIZE = 12 // cuántos productos se muestran por vez

export default function Catalog({ products, search, category, subcategory, sort, onCategory, onSubcategory, onSort, onReset, onOpen }) {
  const [limit, setLimit] = useState(PAGE_SIZE)

  // al cambiar filtros, búsqueda u orden, vuelve a empezar
  useEffect(() => {
    setLimit(PAGE_SIZE)
  }, [products])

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
          <button type="button" className="button button--line catalog__more" onClick={() => setLimit(limit + PAGE_SIZE)}>
            Ver más productos
          </button>
        )}
      </div>
    </section>
  )
}
