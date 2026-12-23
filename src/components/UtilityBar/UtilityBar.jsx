import { Link } from 'react-router-dom'
import './utilityBar.css'

// Franja superior. El Botón de Arrepentimiento tiene que verse apenas se entra
// al sitio (Disposición 954/2025, art. 1): no lo muevas al pie de página.
export default function UtilityBar() {
  return (
    <div className="utility-bar">
      <div className="container utility-bar__inner">
        <span>Santa Fe, Argentina</span>
        <Link to="/arrepentimiento">Botón de arrepentimiento</Link>
      </div>
    </div>
  )
}
