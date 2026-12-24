import { Link } from 'react-router-dom'
import logoGold from '../../assets/logo-gold.png'
import CartButton from '../CartButton/CartButton.jsx'
import { PromoBar } from '../PromoExclusiva/PromoExclusiva.jsx'
import SearchBar from '../SearchBar/SearchBar.jsx'
import { useSearch } from '../../context/SearchContext.jsx'
import { useGoToSection } from '../../hooks/useGoToSection.js'
import UtilityBar from '../UtilityBar/UtilityBar.jsx'
import './header.css'

export default function Header() {
  const goTo = useGoToSection()
  const { search, setSearch } = useSearch()

  function skipToContent(e) {
    e.preventDefault()
    document.getElementById('contenido')?.focus()
  }

  return (
    <>
      <a href="#/" className="skip-link" onClick={skipToContent}>
        Saltar al contenido
      </a>
      <UtilityBar />
      <PromoBar />
      <header className="site-header is-dark">
        <div className="container site-header__inner">
          <Link to="/" className="site-header__brand" aria-label="Lovera Distribuciones, inicio">
            <img src={logoGold} alt="" width="1692" height="808" />
          </Link>
          <SearchBar placeholder="Buscar" value={search} onChange={setSearch} onSubmit={goTo('catalogo')} />
          <nav className="site-nav" aria-label="Principal">
            <a href="#/" onClick={goTo('catalogo')}>Catálogo</a>
            <a href="#/" onClick={goTo('negocios')}>Para negocios</a>
            <a href="#/" onClick={goTo('como-pedir')}>Cómo pedir</a>
          </nav>
          <CartButton />
        </div>
      </header>
    </>
  )
}
