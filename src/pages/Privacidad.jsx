import { business } from '../config/business.js'
import { analyticsOn } from '../utils/track.js'
import { resetConsent } from '../utils/consent.js'
import SellerData from '../components/SellerData.jsx'

export default function Privacidad() {
  return (
    <div className="container legal-page">
      <h1>Política de privacidad</h1>
      <p>
        Este sitio no tiene registro de usuarios ni formularios, y no usa cookies de publicidad ni de seguimiento. Acá
        te contamos qué datos se usan, para qué y cómo podés pedir que los borremos.
      </p>

      <h2>Quién es responsable</h2>
      <SellerData />

      <h2>Qué se guarda en tu navegador</h2>
      <p>
        Los productos de tu pedido y tu respuesta al aviso de privacidad. Usamos el almacenamiento local del navegador,
        que cumple una función parecida a la de una cookie propia. Sirve para que no pierdas el pedido. Queda en tu
        dispositivo, no lo recibimos, y lo borrás vaciando el carrito o los datos del sitio.
      </p>

      <h2>Qué recibimos cuando nos escribís</h2>
      <p>
        Si enviás un pedido o una consulta por WhatsApp o email, recibimos tu nombre, tu teléfono o email y lo que nos
        cuentes, por ejemplo la dirección de entrega. Darlos es voluntario, pero sin ellos no podemos preparar ni
        entregar el pedido. Los usamos para eso, para responderte y para cumplir obligaciones legales. No los vendemos
        ni los usamos para otra cosa.
      </p>

      <h2>Servicios de terceros</h2>
      <ul>
        <li>
          <strong>GitHub</strong> aloja el sitio y <strong>Google</strong> aloja la planilla de precios. Al abrir la
          página reciben datos técnicos de tu conexión, como la dirección IP.
        </li>
        <li>
          <strong>WhatsApp</strong> interviene si nos escribís por ahí, según su propia política de privacidad.
        </li>
        {analyticsOn && (
          <li>
            <strong>Umami</strong> cuenta visitas y acciones, como productos agregados, búsquedas sin resultado y pedidos
            enviados. Solo se activa si lo aceptás. No usa cookies y no le enviamos tu nombre, tu teléfono ni tu mensaje.
          </li>
        )}
      </ul>
      <p>Estos servicios pueden guardar esos datos fuera de Argentina.</p>
      {analyticsOn && (
        <button type="button" className="button button--line" onClick={resetConsent}>
          Cambiar mi elección
        </button>
      )}

      <h2>Tus derechos</h2>
      <p>
        Podés pedir en cualquier momento acceder a tus datos, corregirlos, actualizarlos o borrarlos, gratis,
        escribiendo a <a href={`mailto:${business.legal.emailContacto}`}>{business.legal.emailContacto}</a>. Son los
        derechos que te da la Ley 25.326 de Protección de los Datos Personales.
      </p>
      <p>
        La Agencia de Acceso a la Información Pública, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la
        atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por
        incumplimiento de las normas vigentes en materia de protección de datos personales.
      </p>
    </div>
  )
}
