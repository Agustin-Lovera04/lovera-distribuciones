import { Link } from 'react-router-dom'
import { business } from '../config/business.js'
import AlcoholNotice from '../components/AlcoholNotice.jsx'
import SellerData from '../components/SellerData.jsx'

export default function Terminos() {
  return (
    <div className="container legal-page">
      <h1>Términos y condiciones</h1>

      <h2>Quién vende</h2>
      <SellerData />

      <h2>Cómo se compra</h2>
      <p>
        {business.name} publica un catálogo. Elegís los productos, revisás tu pedido y tocás “Enviar pedido por
        WhatsApp”: se abre una conversación con el detalle ya escrito, que podés corregir antes de mandarlo. En este
        sitio no se paga ni se cargan datos de tarjetas.
      </p>
      <p>
        La compra se concreta cuando te confirmamos por WhatsApp el stock, el precio final, la forma de pago y la
        entrega, y vos aceptás.
      </p>

      <h2>Precios</h2>
      <p>
        Están en pesos argentinos. El precio por cantidad se aplica solo cuando llevás esa cantidad o más del mismo
        producto. El total del carrito es estimado y no incluye el envío: si tiene costo, te lo informamos antes de
        que confirmes. Las promociones valen mientras estén publicadas y haya stock.
      </p>

      <h2>Entrega, cambios y garantía</h2>
      <p>
        El lugar, el plazo y el costo de entrega se acuerdan por WhatsApp antes de confirmar. Si un producto llega
        fallado, equivocado o dañado, escribinos y lo resolvemos. Tenés además la garantía legal que establece la Ley
        24.240 de Defensa del Consumidor.
      </p>

      <h2>Derecho de arrepentimiento</h2>
      <p>
        En compras a distancia tenés 10 días corridos para arrepentirte, sin costo. Se pide desde el{' '}
        <Link to="/arrepentimiento">Botón de arrepentimiento</Link>.
      </p>

      <h2>Bebidas alcohólicas</h2>
      <AlcoholNotice />
      <p>Solo vendemos bebidas alcohólicas a mayores de 18 años.</p>

      <h2>Consultas y reclamos</h2>
      <p>
        Los atiende {business.legal.razonSocial} por WhatsApp o email, en los datos de arriba. Si no quedás conforme,
        podés reclamar en{' '}
        <a href="https://www.argentina.gob.ar/servicio/iniciar-un-reclamo-ante-defensa-del-consumidor" target="_blank" rel="noopener noreferrer">
          Defensa del Consumidor
        </a>
        .
      </p>
    </div>
  )
}
