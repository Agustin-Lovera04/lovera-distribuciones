// =======================================================================
//  PROMO EXCLUSIVA DE LA SEMANA
//
//  PARA MOSTRARLA:   active: true
//  PARA OCULTARLA:   active: false
//
//  Cuando está activa aparece una franja arriba de todo y la sección
//  completa justo debajo de la portada. Apagada, no queda ningún rastro.
// =======================================================================

export const promo = {
  active: false,

  // Opcional: último día de la promo ('2026-12-20'). Al día siguiente se
  // oculta sola. Dejalo en '' si la querés apagar a mano.
  until: '',

  title: 'Promo exclusiva',

  // Una o dos ofertas.
  //   id        distinto en cada oferta (cambialo cuando cambies la oferta)
  //   name      así aparece en la web y en el pedido de WhatsApp
  //   price     precio de la promo, sin $ ni puntos
  //   oldPrice  precio real sin la promo (aparece tachado). 0 = no se muestra
  //   image     foto que esté en public/products/
  offers: [
    {
      id: 'promo-terra-andina-x3',
      name: 'Pack x3 vino Doña Paula Terra Andina',
      text: 'Tres botellas de 750 ml.',
      price: 11999,
      oldPrice: 14100,
      image: '/products/TerraAndina.jpeg',
    },
    {
      id: 'promo-combo-mosquitos',
      name: 'Combo Raid 380cc + Fuyi x12 + Off crema 60gr',
      text: 'Para la casa y para la piel.',
      price: 14500,
      oldPrice: 15100,
      image: '/products/Promo2.png',
    },
  ],
}

// ---- De acá para abajo no hace falta tocar nada ----
const expired = promo.until !== '' && new Date() > new Date(`${promo.until}T23:59:59`)
export const activeOffers = promo.active && !expired ? promo.offers.slice(0, 2) : []
