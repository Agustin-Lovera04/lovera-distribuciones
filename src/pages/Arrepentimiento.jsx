import { business } from '../config/business.js'
import { waLink } from '../utils/whatsapp.js'
import { WhatsAppIcon } from '../components/Icons/Icons.jsx'

const message = `Hola ${business.name}! Quiero arrepentirme de una compra (Botón de arrepentimiento).

Nombre:
Fecha de la compra o de la entrega:
Productos:`

const mail = `mailto:${business.legal.emailContacto}?subject=${encodeURIComponent('Botón de arrepentimiento')}&body=${encodeURIComponent(message)}`

export default function Arrepentimiento() {
  return (
    <div className="container legal-page">
      <h1>Botón de arrepentimiento</h1>
      <p>
        Si compraste a distancia, podés arrepentirte dentro de los 10 días corridos desde que recibiste el producto o
        desde que se cerró la compra, lo último que ocurra. No tenés que dar un motivo ni pagar nada.
      </p>
      <div className="legal-page__actions">
        <a className="button" href={waLink(message)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          Pedirlo por WhatsApp
        </a>
        <a className="button button--line" href={mail}>
          Pedirlo por email
        </a>
      </div>

      <h2>Qué pasa después</h2>
      <p>
        Dentro de las 24 horas te respondemos por el mismo medio con un código que identifica tu pedido de
        arrepentimiento. Ahí coordinamos la devolución del producto y del dinero. Los gastos de devolución corren por
        nuestra cuenta.
      </p>

      <h2>Cuándo no se aplica</h2>
      <p>
        No alcanza a productos perecederos, a productos que ya usaste o consumiste ni a compras hechas para revender,
        como las de kioscos y otros negocios. Son las excepciones de la Disposición 954/2025.
      </p>
      <p>
        Este derecho surge del artículo 34 de la Ley 24.240 y del artículo 1110 del Código Civil y Comercial.
      </p>
    </div>
  )
}
