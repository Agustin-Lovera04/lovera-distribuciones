// =======================================================================
//  CATEGORÍAS Y TIPOS DE BEBIDA
// =======================================================================

// Categorías principales. El orden de esta lista es el orden del catálogo.
// En cada producto, `category` debe ser uno de estos id.
export const categories = [
  { id: "sc-johnson", label: "Off!, Raid y limpieza" },
  { id: "nivea", label: "Nivea" },
  { id: "bebidas", label: "Bebidas" },
  { id: "almacen", label: "Almacén", note: "Aceites, yerbas y granolas" },
];

// Tipos de bebida. ► PARA AGREGAR UNO NUEVO: sumá una línea acá y listo
//   (aparece solo en los filtros).
// En el producto se usa así:  category: 'bebidas', subcategory: 'vinos'
export const drinkTypes = [
  { id: "vinos", label: "Vinos" },
  { id: "whisky", label: "Whisky" },
  { id: "ron", label: "Ron" },
  { id: "conac", label: "Coñac" },
  { id: "gin", label: "Gin" },
  { id: "tequila", label: "Tequila" },
  { id: "pisco", label: "Pisco" },
  { id: "licores", label: "Licores" },
  { id: "aperitivos", label: "Aperitivos" },
  { id: "fernet", label: "Fernet" },
  { id: "jagger", label: "Jägermeister" },
  { id: "espumantes", label: "Espumantes" }
];
