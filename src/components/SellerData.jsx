import { business } from '../config/business.js'

// Identificación del vendedor (Resolución GMC 37/2019, art. 2).
export default function SellerData() {
  const { razonSocial, cuit, domicilioFiscal, localidad, emailContacto } = business.legal
  return (
    <address className="seller-data">
      {business.name}, de {razonSocial}
      <br />
      CUIT {cuit}
      <br />
      {domicilioFiscal}, {localidad}
      <br />
      <a href={`mailto:${emailContacto}`}>{emailContacto}</a>
      <br />
      WhatsApp <a href={`https://wa.me/${business.whatsappNumber}`} target="_blank" rel="noopener noreferrer">342 407-6088</a>
    </address>
  )
}
