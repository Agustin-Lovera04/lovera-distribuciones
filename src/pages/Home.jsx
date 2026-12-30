import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { products } from '../data/products.js'
import { categories } from '../data/categories.js'
import Hero from '../components/Hero/Hero.jsx'
import PromoExclusiva from '../components/PromoExclusiva/PromoExclusiva.jsx'
import DayNight from '../components/DayNight/DayNight.jsx'
import Trade from '../components/Trade/Trade.jsx'
import ProductCard from '../components/ProductCard/ProductCard.jsx'
import ProductDialog from '../components/ProductDialog/ProductDialog.jsx'
import Catalog from '../components/Catalog/Catalog.jsx'
import { useSearch } from '../context/SearchContext.jsx'
import { scrollToId } from '../utils/scrollTo.js'
import { normalizeText } from '../utils/text.js'

// Orden del catálogo: por rubro (según categories.js), primero los marcados
// con featured: true, y al final lo que no tiene stock.
const rank = (p) => (p.available === false ? 1000 : 0) + categories.findIndex((c) => c.id === p.category) * 10 + (p.featured ? 0 : 1)
const ordered = [...products].sort((a, b) => rank(a) - rank(b))

// "Lo que más sale": los productos con featured: true en products.js (hasta 8).
const best = ordered.filter((p) => p.featured && p.available !== false).slice(0, 8)

export default function Home() {
  const { search, setSearch } = useSearch()
  const [category, setCategory] = useState(null)
  const [subcategory, setSubcategory] = useState(null)
  const [sort, setSort] = useState('')

  // El producto abierto va en la dirección (?producto=ID): así cada uno tiene
  // su link para compartir y el botón "atrás" del celular cierra el detalle.
  const [params] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()
  const open = products.find((p) => p.id === params.get('producto'))

  function openProduct(product) {
    navigate(`/?producto=${product.id}`, { state: { fromCatalog: true } })
  }

  function closeProduct() {
    if (location.state?.fromCatalog) navigate(-1)
    else navigate('/', { replace: true }) // entró directo por el link
  }

  const visible = useMemo(() => {
    const words = normalizeText(search).split(/\s+/).filter(Boolean)
    const list = ordered.filter((p) => {
      // Al buscar por nombre se busca en todo el catálogo.
      if (words.length > 0) {
        const text = normalizeText(`${p.name} ${p.category} ${p.subcategory || ''}`)
        return words.every((w) => text.includes(w))
      }
      return (!category || p.category === category) && (!subcategory || p.subcategory === subcategory)
    })
    if (!sort) return list
    const price = (p) => (p.available === false || !p.price ? Infinity : p.price)
    return [...list].sort((a, b) => {
      if (price(a) === price(b)) return 0
      if (price(a) === Infinity) return 1
      if (price(b) === Infinity) return -1
      return sort === 'asc' ? price(a) - price(b) : price(b) - price(a)
    })
  }, [search, category, subcategory, sort])

  // Al empezar a escribir en el buscador, baja al catálogo para ver los resultados.
  const searching = search.trim() !== ''
  useEffect(() => {
    if (searching) scrollToId('catalogo')
  }, [searching])

  // Si estabas muy abajo, al filtrar vuelve al principio de la lista
  // (si no, la lista se acorta y quedás en otra sección).
  function backToCatalogTop() {
    const list = document.getElementById('catalogo')
    if (list && list.getBoundingClientRect().top < 0) list.scrollIntoView({ behavior: 'instant', block: 'start' })
  }

  function changeCategory(id) {
    setSearch('')
    setCategory(id)
    setSubcategory(null)
    backToCatalogTop()
  }

  function changeSubcategory(id) {
    setSubcategory(id)
    backToCatalogTop()
  }

  function searchFor(text) {
    setSearch(text)
    scrollToId('catalogo')
  }

  return (
    <>
      <Hero onCatalog={() => scrollToId('catalogo')} />
      <PromoExclusiva />

      <section className="steps" id="como-pedir" aria-label="Cómo pedir">
        <ol className="container steps__list">
          <li>
            <strong>Elegís</strong>
            Precios a la vista, por unidad o por caja.
          </li>
          <li>
            <strong>Pedís por WhatsApp</strong>
            El mensaje se arma solo. No pagás en la web.
          </li>
          <li>
            <strong>Coordinamos</strong>
            Confirmamos stock, pago y entrega.
          </li>
        </ol>
      </section>

      <section className="best container" aria-labelledby="best-title">
        <h2 id="best-title">Lo que más sale</h2>
        <ul className={`grid best__list ${best.length % 4 !== 0 && best.length % 3 === 0 ? 'best__list--thirds' : ''}`}>
          {best.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} onOpen={openProduct} />
            </li>
          ))}
        </ul>
      </section>

      <Catalog
        products={visible}
        search={search}
        category={search.trim() ? null : category}
        subcategory={subcategory}
        sort={sort}
        onCategory={changeCategory}
        onSubcategory={changeSubcategory}
        onSort={setSort}
        onReset={() => changeCategory(null)}
        onOpen={openProduct}
      />

      <DayNight onSearch={searchFor} />
      <Trade />

      {open && <ProductDialog product={open} onClose={closeProduct} />}
    </>
  )
}
