export const products = [
       {
    id: "Promo1", // único, sin espacios, no lo cambies después
    name: "PACK x4 Terra Andina Malbec - Promo semanal",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 14600, // solo número, sin $ ni puntos
    image: "/products/TerraAndina.jpeg",
    description:
      "Doña Paula Terra Andina Malbec 750ml - Pack de 4 u. $3.650 c/u",
    available: true, // false = muestra "Sin stock"
    featured: true, // true = aparece en "Destacados" (máximo 3)
  }, 
  {
    id: "Promo2", // único, sin espacios, no lo cambies después
    name: "PACK DE 3u. - Promo semanal",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 12500, // solo número, sin $ ni puntos
    image: "/products/Body Milk Nutritiva Piel Extra Seca 125ml.png",
    description:
      "Body Milk Nutritiva Piel Extra Seca 125ml - Pack de 3u. $4.167 c/u",
    available: true, // false = muestra "Sin stock"
    featured: true, // true = aparece en "Destacados" (máximo 3)
  },
     {
    id: "Promo3", // único, sin espacios, no lo cambies después
    name: "PROMO EXCLUSIVA. - Promo semanal",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 14500, // solo número, sin $ ni puntos
    image: "/products/Promo2.png",
    description:
      "Raid MMM x380cc / Fuyi Tabletas Expendedora x12 / Off Family Crema x60gr",
    available: true, // false = muestra "Sin stock"
    featured: true, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "Promo4",
    name: "PACK x2 Croft Twist - Promo semanal",
    category: "bebidas",
    subcategory: "aperitivos",
    price: 20700,
    image: "/products/CroftTwist.jpg",
    description: "Croft Twist 750ml - Pack de 2 u. $10.350 c/u",
    available: true,
    featured: true,
  },
  {
    id: "3150", // único, sin espacios, no lo cambies después
    name: "Sir Edward's 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 26000, // solo número, sin $ ni puntos
    image: "/products/SirEdward700.png",
    description:
      "Pack de 3 u. $23.950 c/u ---- whisky escocés tipo Blended Scotch Whisky (mezcla de whiskies de malta y de grano), elaborado en Escocia y perteneciente al grupo francés La Martiniquaise-Bardinet.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3154", // único, sin espacios, no lo cambies después
    name: "Sir Edward's 2000ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 63300, // solo número, sin $ ni puntos
    image: "/products/SirEdward700.png",
    description:
      "Pack de 3 u. $58.400 c/u ---- whisky escocés tipo Blended Scotch Whisky (mezcla de whiskies de malta y de grano), elaborado en Escocia y perteneciente al grupo francés La Martiniquaise-Bardinet.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3626", // único, sin espacios, no lo cambies después
    name: "Jura Bourbon Cask 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 133000, // solo número, sin $ ni puntos
    image: "/products/JuraCask.jpg",
    description:
      "Pack de 3 u. $122.750 c/u ---- whisky escocés single malt originario de la remota isla de Jura, caracterizado por un perfil suave, fresco, frutado y equilibrado.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3628", // único, sin espacios, no lo cambies después
    name: "Jura 12 años 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 186800, // solo número, sin $ ni puntos
    image: "/products/Jura12a.jpg",
    description:
      "Pack de 3 u. $172.400 c/u ---- whisky escocés de malta (single malt) elaborado en la remota isla de Jura, Escocia, reconocido por su perfil equilibrado entre dulzor, fruta y un sutil toque ahumado y marino. Madurado durante 12 años.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3629", // único, sin espacios, no lo cambies después
    name: "Jura 18 años 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 389100, // solo número, sin $ ni puntos
    image: "/products/Jura18a.jpg",
    description:
      "Pack de 3 u. $359.100 c/u ---- Madura durante 18 años en barricas de roble blanco americano que previamente contuvieron bourbon, y luego recibe un acabado especial en barricas de vino tinto Premier Grand Cru Classé de Burdeos (Francia).",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3630", // único, sin espacios, no lo cambies después
    name: "The Dalmore 12 años 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 256100, // solo número, sin $ ni puntos
    image: "/products/Dalmore12a.jpg",
    description:
      "Pack de 3 u. $236.400 c/u ---- Una obra maestra de las Highlands escocesas, reconocida mundialmente por su elegancia, complejidad y su característico emblema del ciervo de 12 puntas (símbolo del clan Mackenzie). Madurado 9 años en roble blanco y 3 en exclusivas barricas de jerez Matusalem Oloroso de 30 años.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3631", // único, sin espacios, no lo cambies después
    name: "The Dalmore 15 años 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 556500, // solo número, sin $ ni puntos
    image: "/products/Dalmore15a.jpg",
    description:
      "Pack de 3 u. $513.700 c/u ---- Añejado primero en roble de bourbon y luego terminado en tres estilos diferentes de Jerez (Apostoles, Amoroso y Matusalem Oloroso). Es mucho más untuoso, denso y complejo, con notas marcadas de mermelada de naranja, canela, clavo de olor y fruta navideña.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3632", // único, sin espacios, no lo cambies después
    name: "The Dalmore 18 años 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 1280400, // solo número, sin $ ni puntos
    image: "/products/Dalmore18a.jpg",
    description:
      "Pack de 3 u. $1.181.900 c/u ---- Una obra maestra de maduración prolongada. Pasa 14 años en roble americano y 4 años finales en botas de Jerez Matusalem Oloroso de 30 años. Ofrece una profundidad sublime con recuerdos de chocolate amargo, café espresso, regaliz y cítricos maduros. Un whisky de colección y alta gama.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3140", // único, sin espacios, no lo cambies después
    name: "Bruichladdich Classic Laddie 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 122400, // solo número, sin $ ni puntos
    image: "/products/BruichladdichClassic.jpg",
    description:
      "Pack de 3 u. $112.950 c/u ---- Whiskies artesanales puros de la mítica isla de Islay, sin filtrado en frío ni colorantes. Desde la elegancia floral y costera hasta la potencia intensamente ahumada de la turba.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3148", // único, sin espacios, no lo cambies después
    name: "Glen Moray Classic Sherry Cask 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 85400, // solo número, sin $ ni puntos
    image: "/products/GlenMoraySherry.jpg",
    description:
      "Pack de 3 u. $78.800 c/u ---- Solo los mejores barriles de jerez Oloroso se utilizan para madurar este extraordinario single malt. La inconfundible vainilla y el roble del Elgin Classic aún son evidentes pero, se amalgaman con vibrantes sabores de frutos secos y notas terrosas provenientes de su paso por barricas ex-jerez, logrando así un whisky multifacético.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3145", // único, sin espacios, no lo cambies después
    name: "Glen Moray Heritage 12 Años 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 148800, // solo número, sin $ ni puntos
    image: "/products/GlenMoray12a.jpg",
    description:
      "Pack de 3 u. $137.300 c/u ---- Whisky escocés de malta única (single malt) procedente de la región de Speyside, añejado en barricas de roble americano ex-bourbon.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3146", // único, sin espacios, no lo cambies después
    name: "Glen Moray Heritage 15 Años 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 219200, // solo número, sin $ ni puntos
    image: "/products/GlenMoray15a.jpg",
    description:
      "Pack de 3 u. $202.300 c/u ---- Whisky escocés de malta (Single Malt Scotch Whisky) originario de la región de Speyside, añejado durante 15 años en una combinación de barricas de roble americano y barricas de jerez (sherry)",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3147", // único, sin espacios, no lo cambies después
    name: "Glen Moray Heritage 18 Años 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 439200, // solo número, sin $ ni puntos
    image: "/products/GlenMoray18a.jpg",
    description:
      "Pack de 3 u. $405.400 c/u ---- Whisky escocés de pura malta (single malt) de Speyside, añejado íntegramente durante 18 años en barricas de roble americano de primer uso",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3700", // único, sin espacios, no lo cambies después
    name: "Chivas Regal 12 years old 1000ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 92600, // solo número, sin $ ni puntos
    image: "/products/Chivas1lt.jpg",
    description:
      "Pack de 3 u. $85.450 c/u ---- Blended Scotch Whisky añejado por un mínimo de 12 años en barricas de roble americano y europeo.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3702", // único, sin espacios, no lo cambies después
    name: "Chivas Regal 12 years old 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 54400, // solo número, sin $ ni puntos
    image: "/products/Chivas1lt.jpg",
    description:
      "Pack de 3 u. $50.200 c/u ---- Blended Scotch Whisky añejado por un mínimo de 12 años en barricas de roble americano y europeo.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3701", // único, sin espacios, no lo cambies después
    name: "Chivas Regal Mizunara 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 110700, // solo número, sin $ ni puntos
    image: "/products/ChivasMizunara.jpg",
    description:
      "Pack de 3 u. $102.100 c/u ---- Whisky escocés blended único, caracterizado por un acabado parcial en barricas de roble japonés Mizunara, una de las maderas más escasas, porosas y valoradas del mundo.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3703", // único, sin espacios, no lo cambies después
    name: "Chivas Regal XV Gold 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 116900, // solo número, sin $ ni puntos
    image: "/products/ChivasGold.jpg",
    description:
      "Pack de 3 u. $107.900 c/u ---- Whisky escocés blended de 15 años que destaca por su acabado selectivo en barricas que previamente contuvieron Cognac Grande Champagne.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3706", // único, sin espacios, no lo cambies después
    name: "Ballantine's 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 30900, // solo número, sin $ ni puntos
    image: "/products/Ballantine.jpg",
    description:
      "Pack de 3 u. $28.450 c/u ---- Ballantine’s Finest es un complejo, refinado y elegante whisky blended escocés, su sabor se considera ideal para satisfacer el estilo moderno. El color dorado claro de la marca y su inconfundible sabor provienen de una compleja mezcla de whiskies de malta y granos seleccionados especialmente.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
    {
    id: "3707", // único, sin espacios, no lo cambies después
    name: "Ballantine's 7YO Bourbon Finish 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 42600, // solo número, sin $ ni puntos
    image: "/products/Balla7Yo.png",
    description:
      "Pack de 3 u. $39.250 c/u ---- El Ballantine's 7 Años Bourbon Finish es un whisky escocés blended que combina 7 años de añejamiento en barricas de roble con un paso final por barricas de bourbonBallantine’s Finest es un complejo, refinado y elegante whisky blended escocés, su sabor se considera ideal para satisfacer el estilo moderno. El color dorado claro de la marca y su inconfundible sabor provienen de una compleja mezcla de whiskies de malta y granos seleccionados especialmente.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3713", // único, sin espacios, no lo cambies después
    name: "Jameson 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 42100, // solo número, sin $ ni puntos
    image: "/products/Jameson.jpg",
    description:
      "Pack de 3 u. $38.850 c/u ---- Whisky irlandés blend triple destilado, reconocido mundialmente por su suavidad y versatilidad",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3714", // único, sin espacios, no lo cambies después
    name: "Glenlivet 12 años 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 98700, // solo número, sin $ ni puntos
    image: "/products/GlenLivet.jpg",
    description:
      "Pack de 3 u. $91.100 c/u ---- The Glenlivet 12 Años Single Malt es un referente mundial de la categoría Scotch Single Malt, considerado también como el whisky Single Malt Patrón de la región Speyside.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3737", // único, sin espacios, no lo cambies después
    name: "Blenders Pride 1000ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 15700, // solo número, sin $ ni puntos
    image: "/products/Blenders.jpg",
    description:
      "Pack de 3 u. $14.450 c/u ---- Blend nacional de perfil suave y accesible, elaborado con una combinación de maltas escocesas añejas y alcoholes de grano locales",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3744", // único, sin espacios, no lo cambies después
    name: "Doble V 1000ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "whisky", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 8300, // solo número, sin $ ni puntos
    image: "/products/DobleV.jpg",
    description:
      "Pack de 3 u. $7.650 c/u ---- Disfruta del sabor equilibrado y la suavidad del Whisky Nacional Doble V. Una excelente opción por su gran relación calidad-precio, perfecta para compartir con amigos, armar tragos o sumar a tu barra.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3158", // único, sin espacios, no lo cambies después
    name: "Corralejo Blanco 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "tequila", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 74900, // solo número, sin $ ni puntos
    image: "/products/CorralejoBlanco.jpg",
    description:
      "Pack de 3 u. $69.050 c/u ---- Tequila 100% de agave, que se obtiene de la doble destilación de los mostos fermentados del agave azul Tequilana Weber. Tequila Corralejo es de sabor suave pero con un carácter fuerte, cuenta con una amplia gama de tonalidades propias de la madera del roble americano donde se reposa.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3159", // único, sin espacios, no lo cambies después
    name: "Corralejo Reposado 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "tequila", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 92500, // solo número, sin $ ni puntos
    image: "/products/CorralejoReposado.jpg",
    description:
      "Pack de 3 u. $85.300 c/u ---- Destilado 100% de agave azul (Tequilana Weber), originario de Pénjamo, Guanajuato, México. Se destaca por su inconfundible botella azul de vidrio soplado y un proceso de reposo de 4 meses",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3160", // único, sin espacios, no lo cambies después
    name: "Corralejo Añejo 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "tequila", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 118900, // solo número, sin $ ni puntos
    image: "/products/CorralejoAnejo.jpg",
    description:
      "Pack de 3 u. $109.700 c/u ---- Destilado 100% de agave azul (Tequilana Weber), elaborado en la histórica Hacienda de Corralejo en Pénjamo, Guanajuato, México.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3161", // único, sin espacios, no lo cambies después
    name: "Rose Strawberry Cream 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "tequila", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 53600, // solo número, sin $ ni puntos
    image: "/products/RoseTequila.jpg",
    description:
      "Pack de 3 u. $49.450 c/u ---- Tequila Rose Strawberry Cream es un licor que combina crema de leche con sabor a frutillas y un toque sutil de tequila (15% ABV).",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3164", // único, sin espacios, no lo cambies después
    name: "Broker’s Gin 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "gin", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 29500, // solo número, sin $ ni puntos
    image: "/products/BrokerGin.jpg",
    description:
      "Pack de 4 u. $22.100 c/u ---- Gin inglés clásico y fresco, con enebro marcado, cítricos y especias suaves. El equilibrado ideal para un Gin Tonic perfecto o para impresionar a amantes de los cócteles de autor.  Ganador a el Mejor Gin del mundo",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3165", // único, sin espacios, no lo cambies después
    name: "The Botanist Islay 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "gin", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 79200, // solo número, sin $ ni puntos
    image: "/products/Botanistslay.jpg",
    description:
      "Pack de 3 u. $73.050 c/u ---- Ginebra seca artesanal prémium originaria de la isla de Islay, Escocia, elaborada en la destilería Bruichladdich",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3732", // único, sin espacios, no lo cambies después
    name: "Beefeater 1000ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "gin", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 34300, // solo número, sin $ ni puntos
    image: "/products/Beefeater1000.jpg",
    description:
      "Pack de 3 u. $31.550 c/u ---- Beefeater London Dry Gin es una ginebra icónica de estilo London Dry, elaborada en el corazón de Londres con una receta tradicional que se mantiene desde el siglo XIX.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3730", // único, sin espacios, no lo cambies después
    name: "Beefeater Blood Orange 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "gin", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 34300, // solo número, sin $ ni puntos
    image: "/products/BeefeaterOrange.jpg",
    description:
      "Pack de 3 u. $31.600 c/u ---- Gin elaborado mediante la fusión de cáscaras de naranja. De aroma y sabor cítrico fresco, a naranja, perfectamente armonizados con las notas clásicas de enebro y otros cítricos.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3734", // único, sin espacios, no lo cambies después
    name: "Beefeater Pink 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "gin", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 34300, // solo número, sin $ ni puntos
    image: "/products/BeefeaterPink.jpg",
    description:
      "Pack de 3 u. $31.600 c/u ---- Ginebra rosada y vibrante que combina la receta tradicional de Beefeater London Dry con un toque natural y dulce de frutillas.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3735", // único, sin espacios, no lo cambies después
    name: "Brighton 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "gin", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 13900, // solo número, sin $ ni puntos
    image: "/products/Brighton.jpg",
    description:
      "Pack de 3 u. $12.800 c/u ---- Gin de origen nacional (desarrollado por Pernod Ricard Argentina) de estilo clásico, pensado como una opción equilibrada, accesible y versátil para coctelería.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3137", // único, sin espacios, no lo cambies después
    name: "Santa T. Gran Reserva 5 años 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "ron", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 43100, // solo número, sin $ ni puntos
    image: "/products/Santa-T-Gran-Reserva-5-anos.jpg",
    description:
      "Pack de 3 u. $39.750 c/u ---- Ron añejo venezolano de cuerpo suave, ideal para disfrutar solo, con hielo o en cócteles como el Cuba Libre",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3138", // único, sin espacios, no lo cambies después
    name: "Santa Teresa 1796 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "ron", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 114000, // solo número, sin $ ni puntos
    image: "/products/Santa Teresa 1796.jpg",
    description:
      "Pack de 3 u. $105.200 c/u ---- Destilado súper premium de origen venezolano, reconocido a nivel internacional por su exclusivo método de añejamiento artesanal.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3765", // único, sin espacios, no lo cambies después
    name: "Havana Club 3 Años 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "ron", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 24400, // solo número, sin $ ni puntos
    image: "/products/havana3a.jpg",
    description:
      "Pack de 3 u. $22.500 c/u ---- Destilado súper premium de origen venezolano, reconocido a nivel internacional por su exclusivo método de añejamiento artesanal.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3769", // único, sin espacios, no lo cambies después
    name: "Malibu 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "ron", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 23200, // solo número, sin $ ni puntos
    image: "/products/Malibu.jpg",
    description: "Pack de 3 u. $21.350 c/u ---- Licor de ron caribeño con extracto natural de coco",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3168", // único, sin espacios, no lo cambies después
    name: "Bardinet Napoleon 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "conac", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 26900, // solo número, sin $ ni puntos
    image: "/products/Bardinet.jpg",
    description:
      "Pack de 3 u. $24.800 c/u ---- Destilado francés de origen tradicional, elaborado y envejecido en barricas de roble en las cavas de Bardinet cerca de Burdeos",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3172", // único, sin espacios, no lo cambies después
    name: "Soberano 1000ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "conac", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 55400, // solo número, sin $ ni puntos
    image: "/products/Soberano.jpg",
    description:
      "Pack de 3 u. $51.100 c/u ---- Brandy español criado por el sistema de soleras y criaderas en botas de Jerez que antes tuvieron vino. De ahí salen sus notas de pasas y madera dulce. Se toma solo, con hielo o con cola.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3175", // único, sin espacios, no lo cambies después
    name: "Lepanto 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "conac", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 215700, // solo número, sin $ ni puntos
    image: "/products/Lepanto.jpg",
    description:
      "Pack de 3 u. $199.050 c/u ---- Una joya única de Jerez. El Brandy Lepanto Solera Gran Reserva es el único brandy producido íntegramente en Jerez mediante doble destilación en alambiques de cobre (método Charentais) y un envejecimiento mínimo de 12 años en botas de roble americano que previamente contuvieron vino Tío Pepe.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3617", // único, sin espacios, no lo cambies después
    name: "Humani Quebranta 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "pisco", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 56300, // solo número, sin $ ni puntos
    image: "/products/Pisco.jpg",
    description:
      "Pack de 3 u. $51.900 c/u ---- Pisco Humani, toda la linea - Quebranta - Acholado - Italia - Torontel.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3621", // único, sin espacios, no lo cambies después
    name: "Humani Mosto Verde Quebranta 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "pisco", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 70400, // solo número, sin $ ni puntos
    image: "/products/Humani Mosto Verde Quebranta.jpg",
    description:
      "Pack de 4 u. $52.750 c/u ---- Destilado peruano de alta gama, elaborado en el Valle de Chincha, Ica, a partir de la fermentación interrumpida de uva Quebranta",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3120", // único, sin espacios, no lo cambies después
    name: "Amaretto Disaronno 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "licores", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 46500, // solo número, sin $ ni puntos
    image: "/products/Amaretto Disaronno.jpg",
    description:
      "Pack de 3 u. $42.850 c/u ---- El Amaretto Disaronno 700ml es el licor italiano más vendido del mundo, reconocido por su sabor agridulce a almendras y su icónica botella rectangular.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3125", // único, sin espacios, no lo cambies después
    name: "Wild Africa Cream 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "licores", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 28600, // solo número, sin $ ni puntos
    image: "/products/WildAfricaCream.png",
    description:
      "Pack de 3 u. $26.350 c/u ---- Licor crema sudafricano de 17% vol. de alcohol, elaborado con crema fresca de leche de vacas de libre pastoreo, caramelo, vainilla y un suave toque de frutos secos",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3623", // único, sin espacios, no lo cambies después
    name: "Wild Africa Chocolate 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "licores", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 28600, // solo número, sin $ ni puntos
    image: "/products/WildChocolate.jpg",
    description:
      "Pack de 3 u. $26.350 c/u ---- Licor cremoso de origen sudafricano (estilo crema tipo Baileys), caracterizado por su textura aterciopelada y su sabor intenso a cacao combinado con crema fresca y notas de vainilla.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3369", // único, sin espacios, no lo cambies después
    name: "Jerez Tio Pepe Sherry Revolution 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "licores", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 51200, // solo número, sin $ ni puntos
    image: "/products/TioPepe.jpg",
    description:
      "Pack de 3 u. $47.200 c/u ---- Vino fino seco clásico de España, ideal para destacar en tu catálogo de ventas gracias a su perfil fresco, su versatilidad gastronómica y el prestigio de la bodega González Byass.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3751", // único, sin espacios, no lo cambies después
    name: "Tia Maria 690ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "licores", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 11800, // solo número, sin $ ni puntos
    image: "/products/TiaMaria.jpg",
    description:
      "Pack de 3 u. $10.800 c/u ---- Licor de café número 1 en ventas en la Argentina y el número 2 a nivel mundial, de origen jamaicano, ideal para destacar en una publicación de venta.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3752", // único, sin espacios, no lo cambies después
    name: "Tia Maria Creamy 690ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "licores", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 16600, // solo número, sin $ ni puntos
    image: "/products/TiaMariaCreamy.jpg",
    description:
      "Pack de 3 u. $15.250 c/u ---- Suave y deliciosa crema de licor que fusiona el clásico sabor del café de Tía María con crema fresca de leche y finas esencias de vainilla.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3757", // único, sin espacios, no lo cambies después
    name: "Cusenier 690ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "licores", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 10700, // solo número, sin $ ni puntos
    image: "/products/Cusenier.jpg",
    description:
      "Pack de 3 u. $9.850 c/u ---- Caracao - Cognac - Dulce de leche - Chocolate - Melon - Menta - Frutilla - Huevo - Limoncello.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3773", // único, sin espacios, no lo cambies después
    name: "Ramazzotti Rosato 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "aperitivos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 9800, // solo número, sin $ ni puntos
    image: "/products/Ramazzotti.jpg",
    description:
      "Pack de 3 u. $9.050 c/u ---- Aperitivo italiano moderno y fresco de color rosado brillante, con una graduación alcohólica del 15%",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3748", // único, sin espacios, no lo cambies después
    name: "Fernet Buhero Negro 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "fernet", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 11700, // solo número, sin $ ni puntos
    image: "/products/Buhero.jpg",
    description:
      "Pack de 3 u. $10.800 c/u ---- Fernet artesanal elaborado en Argentina por Pernod Ricard, con una graduación alcohólica del 39%",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3750", // único, sin espacios, no lo cambies después
    name: "Fernet Capri 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "fernet", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 5550, // solo número, sin $ ni puntos
    image: "/products/Capri.jpg",
    description:
      "Pack de 3 u. $5.100 c/u ---- CONSULTAR DESCUENTO POR CANTIDAD - Fernet artesanal elaborado en Argentina por Pernod Ricard como 2da marca, con una graduación alcohólica del 40%",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3084", // único, sin espacios, no lo cambies después
    name: "Jagermeister 350ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "jagger", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 16999, // solo número, sin $ ni puntos
    image: "/products/Jagger.jpg",
    description:
      "El Jägermeister es un famoso licor de hierbas alemán con 35% de graduación alcohólica, elaborado en la ciudad de Wolfenbüttel",
    available: false, // false = muestra "Sin stock"
    featured: true, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3080", // único, sin espacios, no lo cambies después
    name: "Jagermeister 700ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "jagger", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 29999, // solo número, sin $ ni puntos
    image: "/products/Jagger.jpg",
    description:
      "El Jägermeister es un famoso licor de hierbas alemán con 35% de graduación alcohólica, elaborado en la ciudad de Wolfenbüttel",
    available: false, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3081", // único, sin espacios, no lo cambies después
    name: "Jagermeister 1750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "jagger", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 69870, // solo número, sin $ ni puntos
    image: "/products/Jagger.jpg",
    description:
      "El Jägermeister es un famoso licor de hierbas alemán con 35% de graduación alcohólica, elaborado en la ciudad de Wolfenbüttel",
    available: false, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3775", // único, sin espacios, no lo cambies después
    name: "Vino Etchart - Torrontes Privado 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 5750, // solo número, sin $ ni puntos
    image: "/products/PrivadoTorrontes.jpg",
    description:
      "Pack de 3 u. $5.250 c/u ---- Clásico vino blanco argentino originario de Cafayate, Salta, y fue el primer Torrontés varietal comercializado en botella de vidrio en el país (1963)",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3776", // único, sin espacios, no lo cambies después
    name: "Vino Cafayate 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 6750, // solo número, sin $ ni puntos
    image: "/products/VinosCafayate.jpg",
    description: "Pack de 4 u. $5.050 c/u ---- Malbec - Cabernet Sauvignon - Syrah",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3781", // único, sin espacios, no lo cambies después
    name: "Vino Cafayate - Rose 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 6750, // solo número, sin $ ni puntos
    image: "/products/CafayateRose.jpg",
    description:
      "Pack de 4 u. $5.050 c/u ---- Rosado joven, fresco y equilibrado, ideal para destacar en la venta de bebidas por su perfil frutal y fácil de tomar.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3782", // único, sin espacios, no lo cambies después
    name: "Vino Cafayate - Dulce Tardio 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 6750, // solo número, sin $ ni puntos
    image: "/products/DulceTardio.jpg",
    description:
      "Pack de 4 u. $5.050 c/u ---- Vino blanco intenso y fragante, ideal para quienes buscan un equilibrio perfecto entre dulzura natural y frescura.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3205", // único, sin espacios, no lo cambies después
    name: "Doña Paula - Seleccion de Bodega - Malbec 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 94200, // solo número, sin $ ni puntos
    image: "/products/DonaPaulaMalbec.png",
    description:
      "Pack de 3 u. $62.750 c/u ---- Un Malbec excepcional de 97 puntos (James Suckling), posicionado en el Top 30 de Argentina. Proveniente de los viñedos de altura en Gualtallary, este tinto de alta gama deleita con aromas complejos a frutas negras, notas minerales de grafito y cacao. En boca es amplio, estructurado y de gran concentración, ideal para acompañar carnes rojas a la parrilla gracias a sus 20 meses de crianza en roble francés.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3200", // único, sin espacios, no lo cambies después
    name: "Doña Paula - Parcel - Malbec Alluvia 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 79300, // solo número, sin $ ni puntos
    image: "/products/DonaPaulaParcelMalbec.png",
    description:
      "Pack de 3 u. $52.800 c/u ---- El Doña Paula Alluvia Parcel Malbec es un auténtico vino de parcela y el máximo exponente de la bodega. Es un 100% Malbec ultra premium elaborado mediante microvinificaciones a partir de un viñedo único cultivado en cabeza en Gualtallary, Valle de Uco, a 1.350 metros sobre el nivel del mar.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3201", // único, sin espacios, no lo cambies después
    name: "Doña Paula - Parcel - Malbec Los Indios 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 79300, // solo número, sin $ ni puntos
    image: "/products/DonaPaulaParcelIndios.png",
    description:
      "Pack de 3 u. $52.800 c/u ---- Un Malbec de culto con 95 puntos (James Suckling), nacido en el suelo calcáreo de El Cepillo. Este tinto ultra premium impacta con un color violeta profundo y aromas intensos a frutos rojos, flores y sutiles especias",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3274", // único, sin espacios, no lo cambies después
    name: "Doña Paula - Altaluvia - Malbec 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 40700, // solo número, sin $ ni puntos
    image: "/products/DonaPaulaAltaluviaMalbec.jpg",
    description:
      "Pack de 3 u. $27.100 c/u ---- Un extraordinario Malbec de altura calificado con 95 puntos por James Suckling y Medalla Gran Oro (Guarda14). Elaborado con uvas de Gualtallary (Valle de Uco), este tinto de alta gama refleja fielmente su terroir con intensos aromas a ciruela madura, cedro y la clásica mineralidad calcárea de la zona. Sus 16 meses de crianza en roble francés le aportan una elegante textura en capas, con taninos filosos y un final largo y persistente en boca.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3263", // único, sin espacios, no lo cambies después
    name: "Doña Paula - Altaluvia - Chardonnay 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 40700, // solo número, sin $ ni puntos
    image: "/products/DonaPaulaAltaluviaChardonnay.jpg",
    description:
      "Pack de 3 u. $27.100 c/u ---- Fresca y moderna, es considerada la reina blanca de Altaluvia. Nacido en el clima frío de Gualtallary, este Chardonnay de alta gama destaca por sus aromas cítricos, herbales y notas de frutas tropicales como el ananá. Gracias a su cuidada crianza de 7 meses en barricas de roble francés de segundo uso y otros 7 meses en huevos de concreto, ofrece un paladar amplio, untuoso y de textura vibrante, coronado por una acidez refrescante y un final largo y elegante.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3261", // único, sin espacios, no lo cambies después
    name: "Doña Paula - Altaluvia - Cabernet Franc 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 40700, // solo número, sin $ ni puntos
    image: "/products/AltaluviaCabernetFranc.jpg",
    description:
      "Pack de 3 u. $27.100 c/u ---- Un Cabernet Franc soberbio y multipremiado, distinguido con 95 puntos por James Suckling. Originario de los suelos calcáreos de Gualtallary, ofrece una nariz salvaje y compleja que combina pimiento rojo asado, pimienta negra, grafito y frescas notas de mentol",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3210", // único, sin espacios, no lo cambies después
    name: "Doña Paula - Altitud Series - 1100 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 23100, // solo número, sin $ ni puntos
    image: "/products/Altitud1100.jpg",
    description:
      "Pack de 3 u. $15.350 c/u ---- Un sofisticado blend de altura premiado con hasta 93 puntos por James Suckling. Combina Malbec, Syrah y Cabernet Sauvignon de El Cepillo, entregando elegantes aromas florales, notas de rosa mosqueta y especias. Tras 16 meses de crianza en roble francés, ofrece gran volumen en boca, taninos sedosos y un final impecable.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3212", // único, sin espacios, no lo cambies después
    name: "Doña Paula - Altitud Series - 969 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 23100, // solo número, sin $ ni puntos
    image: "/products/Altitud969.jpg",
    description:
      "Pack de 3 u. $15.350 c/u ---- Un blend único y expresivo calificado con 93 puntos por James Suckling. Combina Petit Verdot, Bonarda y Malbec de Ugarteche (Luján de Cuyo), un terroir ubicado exactamente a 969 metros sobre el nivel del mar. Al no tener paso por madera y criarse en huevos de cemento, entrega aromas puros a frutos negros, notas mentoladas y una textura súper fresca, fluida y con taninos firmes en boca.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3213", // único, sin espacios, no lo cambies después
    name: "DOÑA PAULA - SAUVAGE BLANC BRUT NATURE 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 17900, // solo número, sin $ ni puntos
    image: "/products/DonaPaulaSauvageBlanc.png",
    description:
      "Pack de 3 u. $11.950 c/u ---- El primer espumante de Argentina elaborado 100% con uvas Sauvignon Blanc. Doña Paula Sauvage Blanc rompe esquemas con su color amarillo verdoso y sus intensos aromas cítricos, de ruda y notas de pomelo blanco.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3250", // único, sin espacios, no lo cambies después
    name: "DOÑA PAULA - Rose Of Malbec 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 8000, // solo número, sin $ ni puntos
    image: "/products/RoseOfMalbec.png",
    description:
      "Pack de 4 u. $5.950 c/u ---- El primer espumante de Argentina elaborado 100% con uvas Sauvignon Blanc. Doña Paula Sauvage Blanc rompe esquemas con su color amarillo verdoso y sus intensos aromas cítricos, de ruda y notas de pomelo blanco.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3219", // único, sin espacios, no lo cambies después
    name: "DOÑA PAULA - Terra Andina 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 4900, // solo número, sin $ ni puntos
    image: "/products/TerraAndina.jpeg",
    description:
      "Pack de 4 u. $3.650 c/u ---- Un Malbec joven, amable y muy fresco, ideal para disfrutar todos los días. En nariz regala exquisitos aromas a frutos negros maduros y sutiles notas de vainilla.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3265", // único, sin espacios, no lo cambies después
    name: "DOÑA PAULA - Single Vineyard 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 16100, // solo número, sin $ ni puntos
    image: "/products/SingleVineyardMalbec.jpg",
    description:
      "Pack de 4 u. $12.050 c/u ---- Malbec - Syrah - Sauvignon Blanc - Riesaling",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3268", // único, sin espacios, no lo cambies después
    name: "DOÑA PAULA - Single Vineyard Pinot Noir 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 16100, // solo número, sin $ ni puntos
    image: "/products/SingleVineyardPinotNoir.jpg",
    description:
      "Pack de 4 u. $12.050 c/u ---- Un Pinot Noir de altura elegante y fresco, nacido en el suelo calcáreo de Gualtallary. Criado 9 meses en barricas francesas usadas, regala puros aromas a frutas negras, pimienta rosa e higos secos. En boca se destaca por su textura suave, taninos sedosos y un final sutilmente salino y equilibrado.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3242", // único, sin espacios, no lo cambies después
    name: "DOÑA PAULA - Estate Smoked 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 10700, // solo número, sin $ ni puntos
    image: "/products/EstateSmoked.png",
    description:
      "Pack de 4 u. $7.950 c/u ---- Un Malbec innovador con un toque ahumado único, nacido en viñedos propios de Luján de Cuyo. Este tinto destaca por sus intensos aromas a frutos rojos maduros, perfectamente integrados con notas ahumadas, de vainilla y especias que simulan los aromas del clásico asado argentino.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3224", // único, sin espacios, no lo cambies después
    name: "DOÑA PAULA - Black Edition Blend 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 10700, // solo número, sin $ ni puntos
    image: "/products/BlackEdicionBlend.jpg",
    description:
      "Pack de 4 u. $7.950 c/u ---- Un impactante blend de Luján de Cuyo que combina Malbec, Cabernet Sauvignon y Petit Verdot. Tras un cuidadoso paso por barricas de roble francés, se destaca por su color violeta oscuro y complejos aromas a frutos negros, especias y un toque de grafito. En boca ofrece una textura sedosa, gran volumen y una frescura equilibrada que lo hace ideal para carnes asadas.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3228", // único, sin espacios, no lo cambies después
    name: "DOÑA PAULA - Blue Edition 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 10700, // solo número, sin $ ni puntos
    image: "/products/BlueEdition.jpg",
    description:
      "Pack de 4 u. $7.950 c/u ---- Un blend aterciopelado de Ugarteche que combina un cofermentado de Malbec y Pinot Noir con una base de Bonarda. Destaca por su color violeta intenso y frescos aromas a frutos rojos maduros, violetas y sutiles notas especiadas. En boca es redondo y de cuerpo medio, ofreciendo un paladar sedoso, jugoso y con taninos muy amables que invitan a seguir bebiendo.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3244", // único, sin espacios, no lo cambies después
    name: "Los Cardos - Private Collection Malbec 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 8350, // solo número, sin $ ni puntos
    image: "/products/LosCardosMalbec.jpg",
    description:
      "Pack de 4 u. $6.250 c/u ---- Un Malbec fresco, con personalidad y una excelente relación precio-calidad, distinguido con 92 puntos Decanter. Los Cardos Private Collection Malbec de Luján de Cuyo ofrece aromas frescos a cerezas negras, ciruelas y notas de tabaco y vainilla debido a sus 6 meses de crianza en roble francés.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3245", // único, sin espacios, no lo cambies después
    name: "Los Cardos - Private Collection Sauvignon Blanc 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 8350, // solo número, sin $ ni puntos
    image: "/products/LosCardosSauvignonBlanc.jpg",
    description:
      "Pack de 4 u. $6.250 c/u ---- Un Sauvignon Blanc súper joven, fresco y vibrante, nacido a 1.000 metros de altura en Tupungato. Los Cardos Private Collection Sauvignon Blanc destaca por sus intensos aromas a fruto de la pasión, pomelo, lima y durazno blanco.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3238", // único, sin espacios, no lo cambies después
    name: "Doña Paula - Los Cardos - Red Blend 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 6950, // solo número, sin $ ni puntos
    image: "/products/LosCardosRedBlend.png",
    description:
      "Pack de 4 u. $5.200 c/u ---- Un blend ágil, frutado y muy fácil de tomar, ideal para el consumo diario. Elaborado en Luján de Cuyo, combina Malbec, Cabernet Sauvignon, Syrah y Merlot, logrando un equilibrio perfecto.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "5250", // único, sin espacios, no lo cambies después
    name: "FAMILIA SCHROEDER - Schroeder Brut Nature 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "espumantes", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 27000, // solo número, sin $ ni puntos
    image: "/products/SchroederBrutNature.jpg",
    description: "Pack de 4 u. $20.200 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "5251", // único, sin espacios, no lo cambies después
    name: "FAMILIA SCHROEDER - H. Schroeder Extra Brut 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "espumantes", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 20900, // solo número, sin $ ni puntos
    image: "/products/H. SchroederExtraBrut.jpg",
    description: "Pack de 4 u. $15.650 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "5252", // único, sin espacios, no lo cambies después
    name: "FAMILIA SCHROEDER - H.Schroeder Brut Nature 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "espumantes", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 20900, // solo número, sin $ ni puntos
    image: "/products/H.SchroederBrutNature.jpg",
    description: "Pack de 4 u. $15.650 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "5253", // único, sin espacios, no lo cambies después
    name: "FAMILIA SCHROEDER - H. Schroeder Brut Rose 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "espumantes", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 20900, // solo número, sin $ ni puntos
    image: "/products/H. SchroederBrutRose.jpg",
    description: "Pack de 4 u. $15.650 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "5260", // único, sin espacios, no lo cambies después
    name: "FAMILIA SCHROEDER - Deseado Torrontes 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "espumantes", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 16900, // solo número, sin $ ni puntos
    image: "/products/DeseadoTorrontes.jpg",
    description: "Pack de 3 u. $11.250 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "5270", // único, sin espacios, no lo cambies después
    name: "FAMILIA SCHROEDER - Pinot Noir Malbec 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 55000, // solo número, sin $ ni puntos
    image: "/products/FS-PinotNoirMalbec.jpg",
    description:
      "Pack de 4 u. $41.250 c/u ---- Un original tinto patagónico que fusiona la elegancia del Pinot Noir con la estructura del Malbec. Destaca por sus aromas a frutos rojos, cerezas y sutil vainilla de su paso por roble. En boca es fresco, equilibrado, de cuerpo medio y final refinado.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "5272", // único, sin espacios, no lo cambies después
    name: "FAMILIA SCHROEDER - Malbec - Merlot - Cabernet - Blend 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 50000, // solo número, sin $ ni puntos
    image: "/products/FS-Malbec.jpg",
    description: "Pack de 4 u. $37.500 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "5280", // único, sin espacios, no lo cambies después
    name: "FLIA SCHROEDER - SAURUS BARREL FERMENTED - Malbec 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 25100, // solo número, sin $ ni puntos
    image: "/products/FS-SAURUS-malbec.jpg",
    description: "Pack de 4 u. $18.800 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "5282", // único, sin espacios, no lo cambies después
    name: "FLIA SCHROEDER - SAURUS BARREL FERMENTED - Cabernet Franc 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 25100, // solo número, sin $ ni puntos
    image: "/products/FS-SAURUS-malbec.jpg",
    description: "Pack de 4 u. $18.800 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "5292", // único, sin espacios, no lo cambies después
    name: "FLIA SCHROEDER - SAURUS BARREL FERMENTED - Chardonnay 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 25100, // solo número, sin $ ni puntos
    image: "/products/FS-SAURUS-chardonnay.jpg",
    description: "Pack de 4 u. $18.800 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "5303", // único, sin espacios, no lo cambies después
    name: "FLIA SCHROEDER - SAURUS SELECT MAGNUM - Malbec y Pinot Noir 1500ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 34700, // solo número, sin $ ni puntos
    image: "/products/FS-MagnunMalbec.jpg",
    description:
      "Pack de 3 u. $32.000 c/u ---- Línea patagónica de alta gama en formato gigante (1,5 L). Destaca por su elegancia, frescura y maduración impecable, perfecta para lucirse en reuniones, asados y celebraciones especiales.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "5302", // único, sin espacios, no lo cambies después
    name: "FAMILIA SCHROEDER - SAURUS ESTATE - Pinot Noir Rose 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 11300, // solo número, sin $ ni puntos
    image: "/products/FS-SaurusEstate-Rose.jpg",
    description: "Pack de 4 u. $8.400 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "5295", // único, sin espacios, no lo cambies después
    name: "FAMILIA SCHROEDER - SAURUS ESTATE - Malbec / Cabernet Sauvignon / Merlot 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 11300, // solo número, sin $ ni puntos
    image: "/products/FS-SaurusEstate.jpg",
    description: "Pack de 4 u. $8.400 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "5301", // único, sin espacios, no lo cambies después
    name: "FAMILIA SCHROEDER - SAURUS ESTATE - Sauvignon Blanc 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 11300, // solo número, sin $ ni puntos
    image: "/products/FS-SaurusEstate-SauvignonBlanc.jpg",
    description: "Pack de 4 u. $8.400 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "FS-EstuchePinot", // único, sin espacios, no lo cambies después
    name: "FAMILIA SCHROEDER - ESTUCHE PINOT (Estate-Select-Barrel)",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 73300, // solo número, sin $ ni puntos
    image: "/products/Estuche-FS.jpg",
    description:
      "Pack de 4 u. $54.950 c/u ---- El obsequio definitivo para los fanáticos del Pinot Noir patagónico. Este exclusivo estuche de colección reúne la evolución de la cepa emblema de San Patricio del Chañar en tres niveles de complejidad creciente: una botella del joven y fresco Saurus Estate, una del elegante y complejo Saurus Select, y una del sofisticado Saurus Barrel Fermented criado en barricas. Un recorrido de sabor extraordinario e ideal para regalar.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3470", // único, sin espacios, no lo cambies después
    name: "Vinos de la Luz - ILUMINADO - Malbec Argentina 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 104700, // solo número, sin $ ni puntos
    image: "/products/VinosDeLaLuzMalbec.jpg",
    description:
      "Pack de 3 u. $96.600 c/u ---- Un Malbec de culto internacional, premiado con 97 puntos y el máximo galardón Best in Show en Decanter.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3453", // único, sin espacios, no lo cambies después
    name: "Vinos de la Luz - Callejon Gran Reserva - Malbec - Cabernet - Sangiovese - Petit Verdot - Cabernet Franc - Ancellotta 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 17300, // solo número, sin $ ni puntos
    image: "/products/CallejonGranReservaMalbec.jpg",
    description:
      "Pack de 6 u. $14.350 c/u ---- La línea Callejón del Crimen Gran Reserva de Vinos de la Luz representa el perfil de alta gama, concentración y elegancia pura del Valle de Uco, destacada por sus producciones limitadas y su crianza de 12 meses en roble francés.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3450", // único, sin espacios, no lo cambies después
    name: "Vinos de la Luz - Callejon Reserva - Malbec / Cabernet / Cabernet Franc 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 12400, // solo número, sin $ ni puntos
    image: "/products/CallejonReserva.jpg",
    description:
      "Pack de 6 u. $10.250 c/u ---- La línea Callejón del Crimen Reserva de Vinos de la Luz se destaca por su frescura, tipicidad varietal del Valle de Uco y un sutil aporte de 6 meses de crianza en roble francés",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3465", // único, sin espacios, no lo cambies después
    name: "Vinos de la Luz - Callejon Reserva - Sangiovese Rosado 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 12400, // solo número, sin $ ni puntos
    image: "/products/CallejonReservaRose.jpg",
    description:
      "Pack de 6 u. $10.250 c/u ---- Un varietal original, de perfil gastronómico y acidez vibrante. Destaca por sus notas frescas a frutas rojas, guindas y un sutil fondo herbal. En boca es fluido, jugoso y muy fácil de tomar.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "3464", // único, sin espacios, no lo cambies después
    name: "Vinos de la Luz - Callejon Reserva - Chardonnay 750ml",
    category: "bebidas", // bebidas | powerful | croppers | nivea | sc-johnson
    subcategory: "vinos", // solo bebidas: vinos | whisky | ron | conac | gin
    price: 12400, // solo número, sin $ ni puntos
    image: "/products/CallejonReservaChardonnay.jpg",
    description:
      "Pack de 6 u. $10.250 c/u ---- Blanco fresco, elegante y con sutil complejidad. Elaborado con uvas de Tupungato, combina notas de frutas blancas maduras con toques cítricos y florales. Gracias a su breve contacto con roble, ofrece un paladar untuoso, de excelente acidez y final persistente.",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  //----------------------------------------------------------------------------
  {
    id: "6305", // único, sin espacios, no lo cambies después
    name: "Protector Solar NIVEA SUN Protect & Hydrate 200 ml 30FPS",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 15600, // solo número, sin $ ni puntos
    image: "/products/ProtectorSolarNIVEASUNProtect&Hydrate.png",
    description: "Pack de 3 u. $14.300 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6304", // único, sin espacios, no lo cambies después
    name: "Protector Solar NIVEA SUN Protect & Hydrate 200 ml 50FPS",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 17200, // solo número, sin $ ni puntos
    image: "/products/ProtectorSolarNIVEASUNProtect&Hydrate.png",
    description: "Pack de 3 u. $15.800 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6300", // único, sin espacios, no lo cambies después
    name: "Protector Solar NIVEA SUN Protect & Hydrate 200 ml 70FPS",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 18000, // solo número, sin $ ni puntos
    image: "/products/ProtectorSolarNIVEASUNProtect&Hydrate.png",
    description: "Pack de 3 u. $16.550 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6301", // único, sin espacios, no lo cambies después
    name: "Protector Solar NIVEA SUN Protect & Hydrate invisible Finish FPS 50",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 16300, // solo número, sin $ ni puntos
    image: "/products/6301-Nivea-Protect-Hydrate-Invisible-FPS50.jpg",
    description: "Pack de 3 u. $15.000 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6306",
    name: "Protector Solar NIVEA SUN Protect & Bronze FPS 30",
    category: "nivea",
    price: 15600,
    image: "/products/6306-Nivea-Protect-Bronze-FPS30.png",
    description: "Pack de 3 u. $14.300 c/u",
    available: true,
    featured: false,
  },
    {
    id: "6310", // único, sin espacios, no lo cambies después
    name: "NIVEA SUN KIDS SWIM & PLAY FPS60",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 15600, // solo número, sin $ ni puntos
    image: "/products/SwimYPlay.png",
    description: "Pack de 3 u. $14.300 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6308", // único, sin espacios, no lo cambies después
    name: "Bronceador Solar Nivea Intense Bronze Fps 6 x 200 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 12500, // solo número, sin $ ni puntos
    image: "/products/Bronceador Solar Nivea Intense Bronze Fps 6 x 200 ml.png",
    description: "Pack de 3 u. $11.450 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "87097", // único, sin espacios, no lo cambies después
    name: "Sérum Rellenador NIVEA Cellular Expert Filler 30 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 0, // solo número, sin $ ni puntos
    image: "/products/Serum-Rellenador-NIVEA-Cellular-Expert-Filler-30-ml.png",
    description: "",
    available: false, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6320", // único, sin espacios, no lo cambies después
    name: "NIVEA Facial Q10 Dia FPS 30 50 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 32200, // solo número, sin $ ni puntos
    image: "/products/NIVEA Facial Q10 Dia FPS 30 50 ml.png",
    description: "Pack de 3 u. $29.650 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "81271", // único, sin espacios, no lo cambies después
    name: "NIVEA Crema Anti-Arrugas de Día 45+ Reafirmante",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 0, // solo número, sin $ ni puntos
    image: "/products/NIVEA-Crema-Anti-Arrugas-de-Dia-45-Reafirmante.png",
    description: "",
    available: false, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6332", // único, sin espacios, no lo cambies después
    name: "Agua Micelar Regeneradora Nivea 400 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 15800, // solo número, sin $ ni puntos
    image: "/products/Agua Micelar Regeneradora Nivea 400 ml.png",
    description: "Pack de 3 u. $14.500 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6334", // único, sin espacios, no lo cambies después
    name: "Agua Micelar Nivea Iluminadora 400 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 15800, // solo número, sin $ ni puntos
    image: "/products/Agua Micelar Nivea Iluminadora 400 ml.png",
    description: "Pack de 3 u. $14.500 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6331", // único, sin espacios, no lo cambies después
    name: "Agua Micelar Nivea Piel Normal 400 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 15800, // solo número, sin $ ni puntos
    image: "/products/Agua Micelar Nivea Piel Normal 400 ml.png",
    description: "Pack de 3 u. $14.500 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6341", // único, sin espacios, no lo cambies después
    name: "NIVEA Rose Care Agua Micelar Bifásica 400 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 16400, // solo número, sin $ ni puntos
    image: "/products/NIVEA-Rose-Care-Agua-Micelar-Bifasica-400-ml.png",
    description: "Pack de 3 u. $15.100 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6342", // único, sin espacios, no lo cambies después
    name: "Rose Care Gel Limpiador Facial Micelar",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 17200, // solo número, sin $ ni puntos
    image: "/products/Rose Care Gel Limpiador Facial Micelar.webp",
    description: "Pack de 3 u. $15.850 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6335", // único, sin espacios, no lo cambies después
    name: "Facial Desmaquillante de ojos bifásico",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 13400, // solo número, sin $ ni puntos
    image: "/products/Facial-Desmaquillante-de-ojos-bifasico.png",
    description: "Pack de 3 u. $12.300 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6337", // único, sin espacios, no lo cambies después
    name: "Gel Exfoliante Purificante 75ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 9550, // solo número, sin $ ni puntos
    image: "/products/Gel Exfoliante Purificante 75ml.png",
    description: "Pack de 3 u. $8.800 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6340", // único, sin espacios, no lo cambies después
    name: "Toallitas Desmaquillantes 3 en 1 x 25u.",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 6450, // solo número, sin $ ni puntos
    image: "/products/Toallitas Desmaquillantes 3 en 1 x 25u.png",
    description: "",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6355", // único, sin espacios, no lo cambies después
    name: "Facial Cuidado nutritivo 100 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 5850, // solo número, sin $ ni puntos
    image: "/products/Facial Cuidado nutritivo 100 ml.png",
    description: "Pack de 3 u. $5.400 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6352", // único, sin espacios, no lo cambies después
    name: "Crema Facial Nivea 5 en 1 Cuidado Limpiadora para Todo tipo de Piel x 100 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 0, // solo número, sin $ ni puntos
    image:
      "/products/Crema Facial Nivea 5 en 1 Cuidado Limpiadora para Todo tipo de Piel x 100 ml.png",
    description: "",
    available: false, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "98710", // único, sin espacios, no lo cambies después
    name: "Luminus 630 Serum Post Acné 30 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 39900, // solo número, sin $ ni puntos
    image: "/products/Luminus-630-Serum-Post-Acne-30-ml.png",
    description: "",
    available: false, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "98711", // único, sin espacios, no lo cambies después
    name: "Luminus 630 Serum Anti-Edad 30 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 0, // solo número, sin $ ni puntos
    image: "/products/Luminus 630 Serum Anti-Edad 30 ml.png",
    description: "",
    available: false, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6360", // único, sin espacios, no lo cambies después
    name: "Body Milk Nutritiva Piel Extra Seca 125ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 4550, // solo número, sin $ ni puntos
    image: "/products/Body Milk Nutritiva Piel Extra Seca 125ml.png",
    description: "Pack de 3 u. $4.150 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6361", // único, sin espacios, no lo cambies después
    name: "Body Milk Nutritiva Piel Extra Seca 250ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 7850, // solo número, sin $ ni puntos
    image: "/products/Body Milk Nutritiva Piel Extra Seca 125ml.png",
    description: "Pack de 3 u. $7.250 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6362", // único, sin espacios, no lo cambies después
    name: "Body Milk Nutritiva Piel Extra Seca 400ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 10700, // solo número, sin $ ni puntos
    image: "/products/Body Milk Nutritiva Piel Extra Seca 125ml.png",
    description: "Pack de 3 u. $9.850 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6364", // único, sin espacios, no lo cambies después
    name: "Body Hidratacion Express 125ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 3900, // solo número, sin $ ni puntos
    image: "/products/Body Hidratacion Express 125ml.png",
    description: "Pack de 3 u. $3.550 c/u",
    available: true, // false = muestra "Sin stock"
    featured: true, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6365", // único, sin espacios, no lo cambies después
    name: "Body Hidratacion Express 250ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 6750, // solo número, sin $ ni puntos
    image: "/products/Body Hidratacion Express 125ml.png",
    description: "Pack de 3 u. $6.200 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6366", // único, sin espacios, no lo cambies después
    name: "Body Hidratacion Express 400ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 9150, // solo número, sin $ ni puntos
    image: "/products/Body Hidratacion Express 125ml.png",
    description: "Pack de 3 u. $8.450 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6387", // único, sin espacios, no lo cambies después
    name: "NIVEA Creme 60 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 5300, // solo número, sin $ ni puntos
    image: "/products/NIVEA Creme 60 ml.png",
    description: "Pack de 3 u. $4.850 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6389", // único, sin espacios, no lo cambies después
    name: "NIVEA Creme 150 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 9250, // solo número, sin $ ni puntos
    image: "/products/NIVEA Creme 60 ml.png",
    description: "Pack de 3 u. $8.500 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6390", // único, sin espacios, no lo cambies después
    name: "NIVEA Soft 100 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 6000, // solo número, sin $ ni puntos
    image: "/products/NIVEA Soft 100 ml.png",
    description: "Pack de 3 u. $5.500 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6397", // único, sin espacios, no lo cambies después
    name: "Hand Cuidado Intensivo 100ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 7750, // solo número, sin $ ni puntos
    image: "/products/Hand Cuidado Intensivo 100ml.png",
    description: "Pack de 3 u. $7.150 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6405", // único, sin espacios, no lo cambies después
    name: "Lip Original Care 4,8gr",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 6700, // solo número, sin $ ni puntos
    image: "/products/Lip Original Care 4,8gr.png",
    description: "Pack de 3 u. $6.150 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6407", // único, sin espacios, no lo cambies después
    name: "Lip Cherry Shine Care 4,8gr",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 6700, // solo número, sin $ ni puntos
    image: "/products/Lip Cherry Shine Care 4,8gr.png",
    description: "Pack de 3 u. $6.150 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6408-6409", // único, sin espacios, no lo cambies después
    name: "Lip Cherry Shine Care - BlackBerry Shine - Vainilla Buttercream 4,8gr",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 6700, // solo número, sin $ ni puntos
    image: "/products/Lip Cherry Shine Care 4,8gr.png",
    description:
      "Pack de 3 u. $6.150 c/u ---- Tambien Contamos con BlackBerry Shine - Vainilla Buttercream",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6410", // único, sin espacios, no lo cambies después
    name: "Lip Med Repair 4,8gr",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 6700, // solo número, sin $ ni puntos
    image: "/products/Lip Med Repair 4,8gr.png",
    description: "Pack de 3 u. $6.150 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6418", // único, sin espacios, no lo cambies después
    name: "NIVEA Roll On 50 ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 2550, // solo número, sin $ ni puntos
    image: "/products/NIVEA Roll On 50 ml.png",
    description:
      "Pack de 3 u. $2.350 c/u ---- Protect & Care / B&W Clear / B&W Invisible Power / Sensitive Protect / Dry Impact / Pearl & Beauty 48hs / Dry Confort",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6450", // único, sin espacios, no lo cambies después
    name: "Men Espuma de Afeitar Hidratante Protect & Care 200ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 11000, // solo número, sin $ ni puntos
    image:
      "/products/Men Espuma de Afeitar Hidratante Protect & Care 200ml.png",
    description: "Pack de 3 u. $10.100 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6448", // único, sin espacios, no lo cambies después
    name: "Gel De Afeitar Nivea Men Sensitive Para Piel Sensible X 200 Ml",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 12500, // solo número, sin $ ni puntos
    image:
      "/products/Gel De Afeitar Nivea Men Sensitive Para Piel Sensible X 200 Ml.png",
    description: "Pack de 3 u. $11.550 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6468", // único, sin espacios, no lo cambies después
    name: "JABÓN LÍQUIDO ÍNTIMO CUIDADO SUAVE",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 8600, // solo número, sin $ ni puntos
    image: "/products/JABON-LIQUIDO-INTIMO-CUIDADO-SUAVE.png",
    description: "Pack de 3 u. $7.900 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6497", // único, sin espacios, no lo cambies después
    name: "Desodorante Para Pies Foot Defense",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 0, // solo número, sin $ ni puntos
    image: "/products/DesodoranteParaPiesFootDefense.png",
    description: "",
    available: false, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
  {
    id: "6496", // único, sin espacios, no lo cambies después
    name: "Desodorante Para Pies Silver Active",
    category: "nivea", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 7450, // solo número, sin $ ni puntos
    image: "/products/DesodoranteParaPiesSilverActive.png",
    description: "Pack de 3 u. $6.850 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
    {
    id: "840", // único, sin espacios, no lo cambies después
    name: "Espirales sobres x4",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 950, // solo número, sin $ ni puntos
    image: "/products/Espirales sobres x4.png",
    description: "Pack de 12 u. $850 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
      {
    id: "841", // único, sin espacios, no lo cambies después
    name: "Espirales estuche x12",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 2800, // solo número, sin $ ni puntos
    image: "/products/Espirales estuche x12.png",
    description: "Pack de 3 u. $2.550 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
        {
    id: "800", // único, sin espacios, no lo cambies después
    name: "Raid MMM 380cc",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 7350, // solo número, sin $ ni puntos
    image: "/products/Raid MMM 380cc.png",
    description: "Pack de 3 u. $6.750 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
          {
    id: "837", // único, sin espacios, no lo cambies después
    name: "Raid MMM MAX 360cc",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 13300, // solo número, sin $ ni puntos
    image: "/products/Raid MMM MAX 360cc.png",
    description: "Pack de 3 u. $12.200 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
            {
    id: "809", // único, sin espacios, no lo cambies después
    name: "Raid MMM Sin Olor 380cc",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 9750, // solo número, sin $ ni puntos
    image: "/products/Raid MMM Sin Olor 380cc.png",
    description: "Pack de 3 u. $8.950 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
              {
    id: "826", // único, sin espacios, no lo cambies después
    name: "Raid Aparato 45Noches",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 15900, // solo número, sin $ ni puntos
    image: "/products/Raid Aparato 45Noches.png",
    description: "Pack de 3 u. $14.650 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                {
    id: "822", // único, sin espacios, no lo cambies después
    name: "Raid Repuesto 45Noches ",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 13100, // solo número, sin $ ni puntos
    image: "/products/Raid Repuesto 45Noches.png",
    description: "Pack de 3 u. $12.050 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                  {
    id: "823", // único, sin espacios, no lo cambies después
    name: "Raid aparato sin cable + 4 tabletas",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 12300, // solo número, sin $ ni puntos
    image: "/products/Raid aparato sin cable + 4 tabletas.png",
    description: "Pack de 3 u. $11.300 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                    {
    id: "824", // único, sin espacios, no lo cambies después
    name: "Raid Tabletas Expendedoras x24u",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 7350, // solo número, sin $ ni puntos
    image: "/products/Raid Tabletas Expendedoras x24u.png",
    description: "Pack de 3 u. $6.750 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                      {
    id: "829", // único, sin espacios, no lo cambies después
    name: "Raid Tabletas Expendedoras x12u",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 4650, // solo número, sin $ ni puntos
    image: "/products/Raid Tabletas Expendedoras x12u.png",
    description: "Pack de 3 u. $4.300 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                        {
    id: "851", // único, sin espacios, no lo cambies después
    name: "Fuyi MMM 360cc",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 5250, // solo número, sin $ ni puntos
    image: "/products/Fuyi MMM  360cc.png",
    description: "Pack de 3 u. $4.850 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                          {
    id: "860", // único, sin espacios, no lo cambies después
    name: "Fuyi Tabletas Expendedora x12",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 3800, // solo número, sin $ ni puntos
    image: "/products/Fuyi Tabletas Expendedora x12.png",
    description: "Pack de 3 u. $3.450 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                            {
    id: "706", // único, sin espacios, no lo cambies después
    name: "Off Family Aerosol  x165 cc",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 6700, // solo número, sin $ ni puntos
    image: "/products/Off Family Aerosol  x165 cc.png",
    description: "Pack de 3 u. $6.650 c/u",
    available: true, // false = muestra "Sin stock"
    featured: true, // true = aparece en "Destacados" (máximo 3)
  },
                              {
    id: "709", // único, sin espacios, no lo cambies después
    name: "Off Family Bonus x290cc",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 12600, // solo número, sin $ ni puntos
    image: "/products/Off Family Bonus x290cc.png",
    description: "Pack de 3 u. $11.600 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                                {
    id: "702", // único, sin espacios, no lo cambies después
    name: "Off Family Crema x60gr",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 3650, // solo número, sin $ ni puntos
    image: "/products/Off Family Crema x60gr.png",
    description: "Pack de 3 u. $3.350 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                                  {
    id: "640", // único, sin espacios, no lo cambies después
    name: "Lysoform Gatillo Multisuperficies 500cc",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 7200, // solo número, sin $ ni puntos
    image: "/products/Lysoform Gatillo Multisuperficies 500cc.png",
    description: "Pack de 3 u. $6.600 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                                    {
    id: "629", // único, sin espacios, no lo cambies después
    name: "Lysoform Crema",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 4650, // solo número, sin $ ni puntos
    image: "/products/Lysoform Crema.png",
    description: "Pack de 3 u. $4.250 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                                      {
    id: "653", // único, sin espacios, no lo cambies después
    name: "Mr Musculo Cocina DoyPack x450 cc",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 2450, // solo número, sin $ ni puntos
    image: "/products/Mr Musculo Cocina DoyPack x450 cc.png",
    description: "Pack de 3 u. $2.250 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                                        {
    id: "647", // único, sin espacios, no lo cambies después
    name: "Mr Musculo Baño Total DoyPack x450 cc",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 2500, // solo número, sin $ ni puntos
    image: "/products/Mr-Musculo-Bano-Total-DoyPack-x450-cc.png",
    description: "Pack de 3 u. $2.300 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                                          {
    id: "602", // único, sin espacios, no lo cambies después
    name: "Mr Musculo Vidrio y Multiuso DP x450cc",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 2700, // solo número, sin $ ni puntos
    image: "/products/Mr Musculo Vidrio y Multiuso DP x450cc.png",
    description: "Pack de 3 u. $2.450 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                                            {
    id: "192", // único, sin espacios, no lo cambies después
    name: "Glade Liquido Floral / Lavanda / Liquido Harmony Perfection  x 4 LTs",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 8000, // solo número, sin $ ni puntos
    image: "/products/Glade Liquido Floral Perfection  x 4 LTs.png",
    description: "Pack de 3 u. $7.350 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                                              {
    id: "283", // único, sin espacios, no lo cambies después
    name: "Glade Aerosol x255 cc",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 2650, // solo número, sin $ ni puntos
    image: "/products/Glade Aerosol Lavanda x255 cc.png",
    description: "Pack de 3 u. $2.400 c/u ---- Limon - Placer y Frutos Rojos -  Naranjo y Orquideas - Vainilla -  Placer Floral y Frutos Rojos  - Tropical Floral - Mañana de Campo - Potpurri  - Algodon  - I Love You - Paraiso Azul - Aluminio Floral Vibes - Aluminio Coco Vibes - Lavanda",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                                                {
    id: "101", // único, sin espacios, no lo cambies después
    name: "Blem Aerosol Original x360cc",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 6650, // solo número, sin $ ni puntos
    image: "/products/Blem Aerosol Original x360cc.png",
    description: "Pack de 3 u. $6.150 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                                                 {
    id: "116", // único, sin espacios, no lo cambies después
    name: "Blem Aerosol Limon para Acero Metal",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 6650, // solo número, sin $ ni puntos
    image: "/products/Blem Aerosol Limon para Acero Metal.png",
    description: "Pack de 3 u. $6.150 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                                                   {
    id: "327", // único, sin espacios, no lo cambies después
    name: "Glade Aceite Full a Precio RTO",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 22300, // solo número, sin $ ni puntos
    image: "/products/Glade Aceite Full a Precio RTO.png",
    description: "Pack de 3 u. $20.550 c/u",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },
                                                     {
    id: "397", // único, sin espacios, no lo cambies después
    name: "Glade Aceite Natural",
    category: "sc-johnson", // bebidas | powerful | croppers | nivea | sc-johnson
    price: 14600, // solo número, sin $ ni puntos
    image: "/products/Glade Aceite Natural.png",
    description: "Pack de 3 u. $13.450 c/u ---- Naranjo y Orquideas - Vainilla -  Limon Refrescante - Naranjo y Orquideas - Placer Floral y Frutos Rojos -   Harmony  - Lavanda -  Trop y Coco  - Twin Coco VIbes - Tropical Floral - Twin Vainilla",
    available: true, // false = muestra "Sin stock"
    featured: false, // true = aparece en "Destacados" (máximo 3)
  },

  // ===== ALMACÉN (aceites, granolas, yerbas) =====
  {
    id: "5140",
    name: "Aceite de Oliva Virgen Extra Olei & Co Clásico 500ml",
    category: "almacen",
    subcategory: "",
    price: 18600,
    image: "/products/5140.png",
    description: "Pack de 3 u. $17.100 c/u ---- Corazón de Lunlunta. Aceite de oliva virgen extra en botella de 500 ml.",
    available: true,
    featured: false,
  },
  {
    id: "5148",
    name: "Aceite de Oliva Virgen Extra Olei & Co Blend Jarra 250ml",
    category: "almacen",
    subcategory: "",
    price: 14500,
    image: "/products/5148.png",
    description: "Pack de 3 u. $13.300 c/u ---- Corazón de Lunlunta. Blend virgen extra en jarra de 250 ml.",
    available: true,
    featured: false,
  },
  {
    id: "5141",
    name: "Aceite de Oliva Virgen Extra Olei & Co Bidón 2L",
    category: "almacen",
    subcategory: "",
    price: 61900,
    image: "/products/5141.png",
    description: "Corazón de Lunlunta. Aceite de oliva virgen extra en bidón de 2 litros.",
    available: true,
    featured: false,
  },
  {
    id: "5149",
    name: "Estuche Olei & Co x6 (4 aceites + 2 acetos) 28ml",
    category: "almacen",
    subcategory: "",
    price: 30700,
    image: "/products/5149.png",
    description: "Pack de 3 u. $28.300 c/u ---- Corazón de Lunlunta. Estuche con 4 aceites de oliva y 2 acetos de 28 ml.",
    available: true,
    featured: false,
  },
  {
    id: "3468",
    name: "Granola Protein Chocolate GoNatural 250g",
    category: "almacen",
    subcategory: "",
    price: 8300,
    image: "/products/3468.png",
    description: "Pack de 3 u. $7.650 c/u ---- Proteína vegetal, cereales, miel, frutos secos y chocolate amargo.",
    available: true,
    featured: false,
  },
  {
    id: "3467",
    name: "Granola Protein Manzana GoNatural 250g",
    category: "almacen",
    subcategory: "",
    price: 8300,
    image: "/products/3467.png",
    description: "Pack de 3 u. $7.650 c/u ---- Proteína vegetal, cereales, fibra natural, cubos de manzana y miel.",
    available: true,
    featured: false,
  },
  {
    id: "3445",
    name: "Granola Crunch GoNatural 290g",
    category: "almacen",
    subcategory: "",
    price: 4450,
    image: "/products/3445.png",
    description: "Pack de 3 u. $4.100 c/u ---- Coco, maní y pasas de uva.",
    available: true,
    featured: false,
  },
  {
    id: "3446",
    name: "Granola Berries GoNatural 290g",
    category: "almacen",
    subcategory: "",
    price: 7250,
    image: "/products/3446.png",
    description: "Pack de 3 u. $6.700 c/u ---- Quinoa, frutillas, cranberries, almendras y pasas.",
    available: true,
    featured: false,
  },
  {
    id: "3447",
    name: "Granola Seeds & Nuts GoNatural 290g",
    category: "almacen",
    subcategory: "",
    price: 6350,
    image: "/products/3447.png",
    description: "Pack de 3 u. $5.850 c/u ---- Avena, semillas de girasol, almendras, quinoa, avellanas y miel.",
    available: true,
    featured: false,
  },
  {
    id: "3302",
    name: "Yerba Cachamai Tradicional 500g",
    category: "almacen",
    subcategory: "",
    price: 2050,
    image: "/products/3302.png",
    description: "Yerba mate tradicional.",
    available: true,
    featured: false,
  },
  {
    id: "3303",
    name: "Yerba Cachamai Tradicional 1kg",
    category: "almacen",
    subcategory: "",
    price: 3850,
    image: "/products/3303.png",
    description: "Yerba mate tradicional.",
    available: true,
    featured: false,
  },
  {
    id: "3304",
    name: "Yerba Cachamate Hierbas Digestivas con Manzanilla 500g",
    category: "almacen",
    subcategory: "",
    price: 1750,
    image: "/products/3304.png",
    description: "Yerba mate compuesta con hierbas.",
    available: true,
    featured: false,
  },
  {
    id: "3305",
    name: "Yerba Cachamate Hierbas Digestivas con Manzanilla 1kg",
    category: "almacen",
    subcategory: "",
    price: 3250,
    image: "/products/3305.png",
    description: "Yerba mate compuesta con hierbas.",
    available: true,
    featured: false,
  },
  {
    id: "3306",
    name: "Yerba Cachamate Hierbas Digestivas con Boldo 500g",
    category: "almacen",
    subcategory: "",
    price: 1750,
    image: "/products/3306.png",
    description: "Yerba mate compuesta con hierbas.",
    available: true,
    featured: false,
  },
  {
    id: "3307",
    name: "Yerba Cachamate Hierbas Digestivas con Boldo 1kg",
    category: "almacen",
    subcategory: "",
    price: 3250,
    image: "/products/3307.png",
    description: "Yerba mate compuesta con hierbas.",
    available: true,
    featured: false,
  },
  {
    id: "3308",
    name: "Yerba Cachamate Hierbas Serranas Cedrón y Menta 500g",
    category: "almacen",
    subcategory: "",
    price: 1750,
    image: "/products/3308.png",
    description: "Yerba mate compuesta con hierbas.",
    available: true,
    featured: false,
  },
  {
    id: "3309",
    name: "Yerba Cachamate Hierbas Serranas Menta y Peperina 500g",
    category: "almacen",
    subcategory: "",
    price: 1750,
    image: "/products/3309.png",
    description: "Yerba mate compuesta con hierbas.",
    available: true,
    featured: false,
  },
  {
    id: "3310",
    name: "Yerba Cachamate Hierbas Pampeanas Menta y Eucalipto 500g",
    category: "almacen",
    subcategory: "",
    price: 2250,
    image: "/products/3310.png",
    description: "Pack de 3 u. $2.200 c/u ---- Yerba mate compuesta con hierbas.",
    available: true,
    featured: false,
  },
  {
    id: "3311",
    name: "Yerba Cachamate Hierbas del Litoral Lemongrass y Cedrón 500g",
    category: "almacen",
    subcategory: "",
    price: 2250,
    image: "/products/3311.png",
    description: "Pack de 3 u. $2.200 c/u ---- Yerba mate compuesta con hierbas.",
    available: true,
    featured: false,
  },
  {
    id: "3312",
    name: "Yerba Cachamate Naranja 500g",
    category: "almacen",
    subcategory: "",
    price: 2250,
    image: "/products/3312.png",
    description: "Pack de 3 u. $2.200 c/u ---- Yerba mate saborizada.",
    available: true,
    featured: false,
  },
  {
    id: "3313",
    name: "Yerba Cachamate Coco 500g",
    category: "almacen",
    subcategory: "",
    price: 2250,
    image: "/products/3313.png",
    description: "Pack de 3 u. $2.200 c/u ---- Yerba mate saborizada.",
    available: true,
    featured: false,
  },
  // ---- Agregados el 23/12/2026 (costos de los catálogos del proveedor) ----
  {
    id: "3151",
    name: "Sir Edward's Smoky 700ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 27800,
    image: "/products/3151-Sir-Edward-s-Smoky-700ml.jpg",
    description: "Pack de 3 u. $25.600 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3163",
    name: "Sir Edward's Beer Rye 700ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 27800,
    image: "/products/3163-Sir-Edward-s-Beer-Rye-700ml.jpg",
    description: "Pack de 3 u. $25.600 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3368",
    name: "Cutty Sark 700ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 43200,
    image: "/products/3368-Cutty-Sark-700ml.jpg",
    description: "Pack de 3 u. $39.850 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3624",
    name: "Cutty Sark Prohibition 700ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 73900,
    image: "/products/3624-Cutty-Sark-Prohibition-700ml.jpg",
    description: "Pack de 3 u. $68.150 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3625",
    name: "Whyte & Mackay 700ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 48200,
    image: "/products/3625-Whyte-Mackay-700ml.jpg",
    description: "Pack de 3 u. $44.450 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3141",
    name: "Bruichladdich Port Charlotte 700ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 166400,
    image: "/products/3141-Bruichladdich-Port-Charlotte-700ml.jpg",
    description: "Pack de 3 u. $153.550 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3143",
    name: "Glen Moray Elgin Classic 700ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 76600,
    image: "/products/3143-Glen-Moray-Elgin-Classic-700ml.jpg",
    description: "Pack de 3 u. $70.700 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3139",
    name: "Glen Moray Classic Cabernet Sauvignon Cask 700ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 85400,
    image: "/products/3139-Glen-Moray-Classic-Cabernet-Sauvignon-Cask-700ml.jpg",
    description: "Pack de 3 u. $78.800 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3144",
    name: "Glen Moray Classic Chardonnay Cask 700ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 85400,
    image: "/products/3144-Glen-Moray-Classic-Chardonnay-Cask-700ml.jpg",
    description: "Pack de 3 u. $78.800 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3149",
    name: "Glen Moray Classic Peated 700ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 85400,
    image: "/products/3149-Glen-Moray-Classic-Peated-700ml.jpg",
    description: "Pack de 3 u. $78.800 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3153",
    name: "Glen Moray Classic Port Cask 700ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 85400,
    image: "/products/3153-Glen-Moray-Classic-Port-Cask-700ml.jpg",
    description: "Pack de 3 u. $78.800 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3738",
    name: "Blenders Pride 750ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 14500,
    image: "/products/3738-Blenders-Pride-750ml.jpg",
    description: "Pack de 3 u. $13.350 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3739",
    name: "Blenders Pride Honey 750ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 13800,
    image: "/products/3739-Blenders-Pride-Honey-750ml.jpg",
    description: "Pack de 3 u. $12.750 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3155",
    name: "Benchmark N°8 Bourbon 750ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 38300,
    image: "/products/3155-Benchmark-N8-Bourbon-750ml.jpg",
    description: "Pack de 3 u. $35.350 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3156",
    name: "Buffalo Trace Bourbon 750ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 70400,
    image: "/products/3156-Buffalo-Trace-Bourbon-750ml.jpg",
    description: "Pack de 3 u. $64.900 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3162",
    name: "1792 Small Batch Bourbon 750ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 103000,
    image: "/products/3162-1792-Small-Batch-Bourbon-750ml.jpg",
    description: "Pack de 3 u. $95.050 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3157",
    name: "Fireball Cinnamon 750ml",
    category: "bebidas",
    subcategory: "whisky",
    price: 25200,
    image: "/products/3157-Fireball-Cinnamon-750ml.jpg",
    description: "Pack de 3 u. $23.250 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3777",
    name: "Cafayate - Cabernet Sauvignon 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 6750,
    image: "/products/3777-Cafayate-Cabernet-Sauvignon-750ml.jpg",
    description: "Pack de 3 u. $6.200 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3780",
    name: "Cafayate - Torrontés 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 6750,
    image: "/products/3780-Cafayate-Torrontes-750ml.jpg",
    description: "Pack de 3 u. $6.200 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3233",
    name: "Doña Paula - Los Cardos - Malbec 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 6950,
    image: "/products/3233-Dona-Paula-Los-Cardos-Malbec-750ml.jpg",
    description: "Pack de 4 u. $5.200 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3234",
    name: "Doña Paula - Los Cardos - Cabernet Sauvignon 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 6950,
    image: "/products/3234-Dona-Paula-Los-Cardos-Cabernet-Sauvignon-750ml.jpg",
    description: "Pack de 3 u. $6.400 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3236",
    name: "Doña Paula - Los Cardos - Sauvignon Blanc 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 6950,
    image: "/products/3236-Dona-Paula-Los-Cardos-Sauvignon-Blanc-750ml.jpg",
    description: "Pack de 3 u. $6.400 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3221",
    name: "Doña Paula - Estate - Malbec 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 10700,
    image: "/products/3221-Dona-Paula-Estate-Malbec-750ml.jpg",
    description: "Pack de 3 u. $9.800 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3226",
    name: "Doña Paula - Estate - Chardonnay 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 10700,
    image: "/products/3226-Dona-Paula-Estate-Chardonnay-750ml.jpg",
    description: "Pack de 3 u. $9.800 c/u",
    available: true,
    featured: false,
  },
  {
    id: "5291",
    name: "Familia Schroeder - Saurus Estate - Red Blend 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 11300,
    image: "/products/5291-Familia-Schroeder-Saurus-Estate-Red-Blend-750ml.jpg",
    description: "Pack de 3 u. $10.350 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3476",
    name: "Vinos de la Luz - Perlas del Callejón - Malbec Natural 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 15100,
    image: "/products/3476-Vinos-de-la-Luz-Perlas-del-Callejon-Malbec-Natural-750ml.jpg",
    description: "Pack de 3 u. $13.900 c/u",
    available: true,
    featured: false,
  },
  {
    id: "5285",
    name: "Familia Schroeder - Saurus Select - Malbec 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 16200,
    image: "/products/5285-Familia-Schroeder-Saurus-Select-Malbec-750ml.jpg",
    description: "Pack de 3 u. $14.850 c/u",
    available: true,
    featured: false,
  },
  {
    id: "5288",
    name: "Familia Schroeder - Saurus Select - Pinot Noir 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 17900,
    image: "/products/5288-Familia-Schroeder-Saurus-Select-Pinot-Noir-750ml.jpg",
    description: "Pack de 3 u. $16.500 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3211",
    name: "Doña Paula - Altitud Series - 1350 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 23100,
    image: "/products/3211-Dona-Paula-Altitud-Series-1350-750ml.jpg",
    description: "Pack de 3 u. $21.250 c/u",
    available: true,
    featured: false,
  },
  {
    id: "5281",
    name: "Familia Schroeder - Saurus Barrel Fermented - Pinot Noir 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 27900,
    image: "/products/5281-Familia-Schroeder-Saurus-Barrel-Fermented-Pinot-Noir-750ml.jpg",
    description: "Pack de 3 u. $25.650 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3458",
    name: "Vinos de la Luz - Gran Callejón - Blend 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 32000,
    image: "/products/3458-Vinos-de-la-Luz-Gran-Callejon-Blend-750ml.jpg",
    description: "Pack de 3 u. $29.550 c/u",
    available: true,
    featured: false,
  },
  {
    id: "5271",
    name: "Familia Schroeder - Pinot Noir 750ml",
    category: "bebidas",
    subcategory: "vinos",
    price: 55000,
    image: "/products/5271-Familia-Schroeder-Pinot-Noir-750ml.jpg",
    description: "Pack de 3 u. $50.750 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3451",
    name: "Vinos de la Luz - Callejón Extra Brut Pinot Noir 750ml",
    category: "bebidas",
    subcategory: "espumantes",
    price: 16700,
    image: "/products/3451-Vinos-de-la-Luz-Callejon-Extra-Brut-Pinot-Noir-750ml.jpg",
    description: "Pack de 3 u. $15.400 c/u",
    available: true,
    featured: false,
  },
  {
    id: "5262",
    name: "Familia Schroeder - Deseado Extra Brut 750ml",
    category: "bebidas",
    subcategory: "espumantes",
    price: 16900,
    image: "/products/5262-Familia-Schroeder-Deseado-Extra-Brut-750ml.jpg",
    description: "Pack de 3 u. $15.550 c/u",
    available: true,
    featured: false,
  },
  {
    id: "5261",
    name: "Familia Schroeder - Deseado Rosé 750ml",
    category: "bebidas",
    subcategory: "espumantes",
    price: 16900,
    image: "/products/5261-Familia-Schroeder-Deseado-Rose-750ml.jpg",
    description: "Pack de 3 u. $15.550 c/u",
    available: true,
    featured: false,
  },
  {
    id: "5254",
    name: "Familia Schroeder - Rosa de los Vientos Pinot Noir Rosé 750ml",
    category: "bebidas",
    subcategory: "espumantes",
    price: 14900,
    image: "/products/5254-Familia-Schroeder-Rosa-de-los-Vientos-Pinot-Noir-Rose-750ml.jpg",
    description: "Pack de 3 u. $13.700 c/u",
    available: true,
    featured: false,
  },
  {
    id: "842",
    name: "Espirales Country Fresh estuche x12",
    category: "sc-johnson",
    subcategory: "",
    price: 3250,
    image: "/products/842-Espirales-Country-Fresh-estuche-x12.jpg",
    description: "Pack de 3 u. $2.950 c/u",
    available: true,
    featured: false,
  },
  {
    id: "804",
    name: "Raid Casa y Jardín 380cc",
    category: "sc-johnson",
    subcategory: "",
    price: 8450,
    image: "/products/804-Raid-Casa-y-Jardin-380cc.jpg",
    description: "Pack de 3 u. $7.800 c/u",
    available: true,
    featured: false,
  },
  {
    id: "805",
    name: "Raid Matapulgas 360cc",
    category: "sc-johnson",
    subcategory: "",
    price: 19900,
    image: "/products/805-Raid-Matapulgas-360cc.jpg",
    description: "Pack de 3 u. $18.300 c/u",
    available: true,
    featured: false,
  },
  {
    id: "808",
    name: "Raid Exterminador Cucarachas 360cc",
    category: "sc-johnson",
    subcategory: "",
    price: 6600,
    image: "/products/808-Raid-Exterminador-Cucarachas-360cc.jpg",
    description: "Pack de 3 u. $6.100 c/u",
    available: true,
    featured: false,
  },
  {
    id: "807",
    name: "Raid MAX Cucarachas 360cc",
    category: "sc-johnson",
    subcategory: "",
    price: 13600,
    image: "/products/807-Raid-MAX-Cucarachas-360cc.jpg",
    description: "Pack de 3 u. $12.550 c/u",
    available: true,
    featured: false,
  },
  {
    id: "810",
    name: "Raid MAX Jeringas Cucarachas",
    category: "sc-johnson",
    subcategory: "",
    price: 10100,
    image: "/products/810-Raid-MAX-Jeringas-Cucarachas.jpg",
    description: "Pack de 3 u. $9.300 c/u",
    available: true,
    featured: false,
  },
  {
    id: "820",
    name: "Raid Cebos Cucarachas",
    category: "sc-johnson",
    subcategory: "",
    price: 13600,
    image: "/products/820-Raid-Cebos-Cucarachas.jpg",
    description: "Pack de 3 u. $12.500 c/u",
    available: true,
    featured: false,
  },
  {
    id: "812",
    name: "Raid Antipolillas 360cc",
    category: "sc-johnson",
    subcategory: "",
    price: 9200,
    image: "/products/812-Raid-Antipolillas-360cc.jpg",
    description: "Pack de 3 u. $8.500 c/u",
    available: true,
    featured: false,
  },
  {
    id: "838",
    name: "Raid MAX Hormigas 360cc",
    category: "sc-johnson",
    subcategory: "",
    price: 13600,
    image: "/products/838-Raid-MAX-Hormigas-360cc.jpg",
    description: "Pack de 3 u. $12.550 c/u",
    available: true,
    featured: false,
  },
  {
    id: "846",
    name: "Raid Mini 4 Toques Sin Olor 437ml",
    category: "sc-johnson",
    subcategory: "",
    price: 11500,
    image: "/products/846-Raid-Mini-4-Toques-Sin-Olor-437ml.jpg",
    description: "Pack de 3 u. $10.550 c/u",
    available: true,
    featured: false,
  },
  {
    id: "827",
    name: "Raid Repuesto Fragancia 45 Noches",
    category: "sc-johnson",
    subcategory: "",
    price: 13100,
    image: "/products/827-Raid-Repuesto-Fragancia-45-Noches.jpg",
    description: "Pack de 3 u. $12.050 c/u",
    available: true,
    featured: false,
  },
  {
    id: "893",
    name: "Baygon Azul Mata Moscas y Mosquitos 300cc",
    category: "sc-johnson",
    subcategory: "",
    price: 5550,
    image: "/products/893-Baygon-Azul-Mata-Moscas-y-Mosquitos-300cc.jpg",
    description: "Pack de 3 u. $5.100 c/u",
    available: true,
    featured: false,
  },
  {
    id: "891",
    name: "Baygon Verde Cucarachas 300cc",
    category: "sc-johnson",
    subcategory: "",
    price: 5550,
    image: "/products/891-Baygon-Verde-Cucarachas-300cc.jpg",
    description: "Pack de 3 u. $5.100 c/u",
    available: true,
    featured: false,
  },
  {
    id: "861",
    name: "Fuyi Tabletas Expendedoras x24",
    category: "sc-johnson",
    subcategory: "",
    price: 5950,
    image: "/products/861-Fuyi-Tabletas-Expendedoras-x24.jpg",
    description: "Pack de 3 u. $5.500 c/u",
    available: true,
    featured: false,
  },
  {
    id: "871",
    name: "Fuyi Repuesto Líquido 45 Noches",
    category: "sc-johnson",
    subcategory: "",
    price: 10600,
    image: "/products/871-Fuyi-Repuesto-Liquido-45-Noches.jpg",
    description: "Pack de 3 u. $9.700 c/u",
    available: true,
    featured: false,
  },
  {
    id: "869",
    name: "Fuyi Aparato 45 Noches",
    category: "sc-johnson",
    subcategory: "",
    price: 13200,
    image: "/products/869-Fuyi-Aparato-45-Noches.jpg",
    description: "Pack de 3 u. $12.150 c/u",
    available: true,
    featured: false,
  },
  {
    id: "704",
    name: "Off Family Crema 196gr",
    category: "sc-johnson",
    subcategory: "",
    price: 6100,
    image: "/products/704-Off-Family-Crema-196gr.jpg",
    description: "Pack de 3 u. $5.600 c/u",
    available: true,
    featured: false,
  },
  {
    id: "707",
    name: "Off Family Spray 177ml",
    category: "sc-johnson",
    subcategory: "",
    price: 11600,
    image: "/products/707-Off-Family-Spray-177ml.jpg",
    description: "Pack de 3 u. $10.700 c/u",
    available: true,
    featured: false,
  },
  {
    id: "713",
    name: "Off Extra Duración 165cc",
    category: "sc-johnson",
    subcategory: "",
    price: 12300,
    image: "/products/713-Off-Extra-Duracion-165cc.jpg",
    description: "Pack de 3 u. $11.300 c/u",
    available: true,
    featured: false,
  },
  {
    id: "710",
    name: "Off Extra Duración 290cc",
    category: "sc-johnson",
    subcategory: "",
    price: 16700,
    image: "/products/710-Off-Extra-Duracion-290cc.jpg",
    description: "Pack de 3 u. $15.350 c/u",
    available: true,
    featured: false,
  },
  {
    id: "708",
    name: "Off Kids Crema 100gr",
    category: "sc-johnson",
    subcategory: "",
    price: 7600,
    image: "/products/708-Off-Kids-Crema-100gr.jpg",
    description: "Pack de 3 u. $7.000 c/u",
    available: true,
    featured: false,
  },
  {
    id: "715",
    name: "Off Invisible Sueños 113ml",
    category: "sc-johnson",
    subcategory: "",
    price: 15400,
    image: "/products/715-Off-Invisible-Suenos-113ml.jpg",
    description: "Pack de 3 u. $14.200 c/u",
    available: true,
    featured: false,
  },
  {
    id: "714",
    name: "Off Invisible Everyday 98ml",
    category: "sc-johnson",
    subcategory: "",
    price: 12000,
    image: "/products/714-Off-Invisible-Everyday-98ml.jpg",
    description: "Pack de 3 u. $11.050 c/u",
    available: true,
    featured: false,
  },
  {
    id: "716",
    name: "Off Invisible Active 104ml",
    category: "sc-johnson",
    subcategory: "",
    price: 13200,
    image: "/products/716-Off-Invisible-Active-104ml.jpg",
    description: "Pack de 3 u. $12.150 c/u",
    available: true,
    featured: false,
  },
  {
    id: "717",
    name: "Off Invisible Kids 113ml",
    category: "sc-johnson",
    subcategory: "",
    price: 14500,
    image: "/products/717-Off-Invisible-Kids-113ml.jpg",
    description: "Pack de 3 u. $13.350 c/u",
    available: true,
    featured: false,
  },
  {
    id: "726",
    name: "Off Defense Extreme Gel 100ml",
    category: "sc-johnson",
    subcategory: "",
    price: 18900,
    image: "/products/726-Off-Defense-Extreme-Gel-100ml.jpg",
    description: "Pack de 3 u. $17.400 c/u",
    available: true,
    featured: false,
  },
  {
    id: "727",
    name: "Off Defense Extreme Spray 100ml",
    category: "sc-johnson",
    subcategory: "",
    price: 18200,
    image: "/products/727-Off-Defense-Extreme-Spray-100ml.jpg",
    description: "Pack de 3 u. $16.800 c/u",
    available: true,
    featured: false,
  },
  {
    id: "728",
    name: "Off Defense Bebé Gel 100ml",
    category: "sc-johnson",
    subcategory: "",
    price: 17900,
    image: "/products/728-Off-Defense-Bebe-Gel-100ml.jpg",
    description: "Pack de 3 u. $16.450 c/u",
    available: true,
    featured: false,
  },
  {
    id: "729",
    name: "Off Defense Infantil Spray 100ml",
    category: "sc-johnson",
    subcategory: "",
    price: 21200,
    image: "/products/729-Off-Defense-Infantil-Spray-100ml.jpg",
    description: "Pack de 3 u. $19.500 c/u",
    available: true,
    featured: false,
  },
  {
    id: "721",
    name: "Fuyi Spray Repelente 170cc",
    category: "sc-johnson",
    subcategory: "",
    price: 6000,
    image: "/products/721-Fuyi-Spray-Repelente-170cc.jpg",
    description: "Pack de 3 u. $5.500 c/u",
    available: true,
    featured: false,
  },
  {
    id: "724",
    name: "Skinly by Off Crema Protege y Restaura 200ml",
    category: "sc-johnson",
    subcategory: "",
    price: 23300,
    image: "/products/724-Skinly-by-Off-Crema-Protege-y-Restaura-200ml.jpg",
    description: "Pack de 3 u. $21.450 c/u",
    available: true,
    featured: false,
  },
  {
    id: "722",
    name: "Skinly by Off Spray Protege y Humecta 100ml",
    category: "sc-johnson",
    subcategory: "",
    price: 17800,
    image: "/products/722-Skinly-by-Off-Spray-Protege-y-Humecta-100ml.jpg",
    description: "Pack de 3 u. $16.400 c/u",
    available: true,
    featured: false,
  },
  {
    id: "723",
    name: "Skinly by Off Loción Protege y Humecta 100ml",
    category: "sc-johnson",
    subcategory: "",
    price: 17800,
    image: "/products/723-Skinly-by-Off-Locion-Protege-y-Humecta-100ml.jpg",
    description: "Pack de 3 u. $16.400 c/u",
    available: true,
    featured: false,
  },
  {
    id: "304",
    name: "Glade Aerosol Lavanda 380cc",
    category: "sc-johnson",
    subcategory: "",
    price: 3550,
    image: "/products/304-Glade-Aerosol-Lavanda-380cc.jpg",
    description: "Pack de 3 u. $3.250 c/u",
    available: true,
    featured: false,
  },
  {
    id: "292",
    name: "Glade Aerosol Vainilla 380cc",
    category: "sc-johnson",
    subcategory: "",
    price: 3550,
    image: "/products/292-Glade-Aerosol-Vainilla-380cc.jpg",
    description: "Pack de 3 u. $3.250 c/u",
    available: true,
    featured: false,
  },
  {
    id: "316",
    name: "Glade Aerosol Tropical Floral 380cc",
    category: "sc-johnson",
    subcategory: "",
    price: 3550,
    image: "/products/316-Glade-Aerosol-Tropical-Floral-380cc.jpg",
    description: "Pack de 3 u. $3.250 c/u",
    available: true,
    featured: false,
  },
  {
    id: "309",
    name: "Glade Aerosol Limón 380cc",
    category: "sc-johnson",
    subcategory: "",
    price: 3550,
    image: "/products/309-Glade-Aerosol-Limon-380cc.jpg",
    description: "Pack de 3 u. $3.250 c/u",
    available: true,
    featured: false,
  },
  {
    id: "276",
    name: "Lysoform Líquido Lavanda 4lt",
    category: "sc-johnson",
    subcategory: "",
    price: 13900,
    image: "/products/276-Lysoform-Liquido-Lavanda-4lt.jpg",
    description: "Pack de 3 u. $12.750 c/u",
    available: true,
    featured: false,
  },
  {
    id: "277",
    name: "Lysoform Líquido Floral 4lt",
    category: "sc-johnson",
    subcategory: "",
    price: 13900,
    image: "/products/277-Lysoform-Liquido-Floral-4lt.jpg",
    description: "Pack de 3 u. $12.750 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6314",
    name: "NIVEA SUN Protección y Piel Sensible FPS 50+ 200ml",
    category: "nivea",
    subcategory: "",
    price: 18000,
    image: "/products/6314-NIVEA-SUN-Proteccion-y-Piel-Sensible-FPS-50-200ml.jpg",
    description: "Pack de 3 u. $16.550 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6315",
    name: "NIVEA SUN Kids Protect & Care Spray FPS 60 270ml",
    category: "nivea",
    subcategory: "",
    price: 17400,
    image: "/products/6315-NIVEA-SUN-Kids-Protect-Care-Spray-FPS-60-270ml.jpg",
    description: "Pack de 3 u. $15.950 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6312",
    name: "NIVEA SUN Babies & Kids FPS 65 200ml",
    category: "nivea",
    subcategory: "",
    price: 17200,
    image: "/products/6312-NIVEA-SUN-Babies-Kids-FPS-65-200ml.jpg",
    description: "Pack de 3 u. $15.800 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6311",
    name: "NIVEA SUN Babies & Kids Sensitive FPS 60 200ml",
    category: "nivea",
    subcategory: "",
    price: 18000,
    image: "/products/6311-NIVEA-SUN-Babies-Kids-Sensitive-FPS-60-200ml.jpg",
    description: "Pack de 3 u. $16.550 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6368",
    name: "NIVEA Body Soft Milk 250ml",
    category: "nivea",
    subcategory: "",
    price: 6750,
    image: "/products/6368-NIVEA-Body-Soft-Milk-250ml.jpg",
    description: "Pack de 3 u. $6.200 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6369",
    name: "NIVEA Body Soft Milk 400ml",
    category: "nivea",
    subcategory: "",
    price: 9150,
    image: "/products/6369-NIVEA-Body-Soft-Milk-400ml.jpg",
    description: "Pack de 3 u. $8.450 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6370",
    name: "NIVEA Body Derma Care Reparadora 250ml",
    category: "nivea",
    subcategory: "",
    price: 8650,
    image: "/products/6370-NIVEA-Body-Derma-Care-Reparadora-250ml.jpg",
    description: "Pack de 3 u. $7.950 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6372",
    name: "NIVEA Pote Urea Repair & Care 400ml",
    category: "nivea",
    subcategory: "",
    price: 15800,
    image: "/products/6372-NIVEA-Pote-Urea-Repair-Care-400ml.jpg",
    description: "Pack de 3 u. $14.500 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6433",
    name: "NIVEA Roll On Protect & Care 50ml",
    category: "nivea",
    subcategory: "",
    price: 2550,
    image: "/products/6433-NIVEA-Roll-On-Protect-Care-50ml.jpg",
    description: "Pack de 3 u. $2.350 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6436",
    name: "NIVEA Roll On Black & White 50ml",
    category: "nivea",
    subcategory: "",
    price: 2550,
    image: "/products/6436-NIVEA-Roll-On-Black-White-50ml.jpg",
    description: "Pack de 3 u. $2.350 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6434",
    name: "NIVEA Roll On Pearl & Beauty 50ml",
    category: "nivea",
    subcategory: "",
    price: 2550,
    image: "/products/6434-NIVEA-Roll-On-Pearl-Beauty-50ml.jpg",
    description: "Pack de 3 u. $2.350 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6439",
    name: "NIVEA Roll On Dry Comfort 50ml",
    category: "nivea",
    subcategory: "",
    price: 2550,
    image: "/products/6439-NIVEA-Roll-On-Dry-Comfort-50ml.jpg",
    description: "Pack de 3 u. $2.350 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6417",
    name: "NIVEA Men Roll On Sensitive Protect 50ml",
    category: "nivea",
    subcategory: "",
    price: 2550,
    image: "/products/6417-NIVEA-Men-Roll-On-Sensitive-Protect-50ml.jpg",
    description: "Pack de 3 u. $2.350 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6420",
    name: "NIVEA Men Roll On Dry Impact 50ml",
    category: "nivea",
    subcategory: "",
    price: 2550,
    image: "/products/6420-NIVEA-Men-Roll-On-Dry-Impact-50ml.jpg",
    description: "Pack de 3 u. $2.350 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6435",
    name: "NIVEA Deo Spray Pearl & Beauty 150ml",
    category: "nivea",
    subcategory: "",
    price: 4500,
    image: "/products/6435-NIVEA-Deo-Spray-Pearl-Beauty-150ml.jpg",
    description: "Pack de 3 u. $4.150 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6437",
    name: "NIVEA Deo Spray Black & White Fresh 150ml",
    category: "nivea",
    subcategory: "",
    price: 4500,
    image: "/products/6437-NIVEA-Deo-Spray-Black-White-Fresh-150ml.jpg",
    description: "Pack de 3 u. $4.150 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6419",
    name: "NIVEA Men Deo Spray Black & White Fresh 150ml",
    category: "nivea",
    subcategory: "",
    price: 4500,
    image: "/products/6419-NIVEA-Men-Deo-Spray-Black-White-Fresh-150ml.jpg",
    description: "Pack de 3 u. $4.150 c/u",
    available: true,
    featured: false,
  },
  {
    id: "6425",
    name: "NIVEA Men Deo Spray Deep Original 150ml",
    category: "nivea",
    subcategory: "",
    price: 4500,
    image: "/products/6425-NIVEA-Men-Deo-Spray-Deep-Original-150ml.jpg",
    description: "Pack de 3 u. $4.150 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3323",
    name: "Barrita Frutty Banana con Dulce de Leche 24gr",
    category: "almacen",
    subcategory: "",
    price: 800,
    image: "/products/3323-Barrita-Frutty-Banana-con-Dulce-de-Leche-24gr.jpg",
    description: "Pack de 3 u. $750 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3324",
    name: "Barrita Frutty Manzana 21gr",
    category: "almacen",
    subcategory: "",
    price: 800,
    image: "/products/3324-Barrita-Frutty-Manzana-21gr.jpg",
    description: "Pack de 3 u. $750 c/u",
    available: true,
    featured: false,
  },
  {
    id: "3325",
    name: "Barrita Frutty Frutilla con Yogur 24gr",
    category: "almacen",
    subcategory: "",
    price: 800,
    image: "/products/3325-Barrita-Frutty-Frutilla-con-Yogur-24gr.jpg",
    description: "Pack de 3 u. $750 c/u",
    available: true,
    featured: false,
  },
];
