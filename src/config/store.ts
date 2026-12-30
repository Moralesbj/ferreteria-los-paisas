/**
 * Datos del negocio. Este es el único archivo que hay que tocar para
 * cambiar contacto, redes, ubicación o el modo de demostración.
 */
export const store = {
  name: "Ferretería Los Paisas",
  description:
    "Herramientas, materiales de construcción, electricidad, plomería y pinturas en Pijiño del Carmen, Magdalena.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  /**
   * TODO (propietario): poner el número real, solo dígitos y con indicativo.
   * Se puede definir aquí o en NEXT_PUBLIC_WHATSAPP_NUMBER.
   */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "57XXXXXXXXXX",

  /**
   * true: el sitio avisa que precios, etiquetas y disponibilidad son de ejemplo.
   * Cambiar a false cuando el catálogo real esté cargado en src/data/products.ts.
   */
  demoMode: true,

  address: {
    neighborhood: "Barrio El Carmen",
    city: "Pijiño del Carmen",
    region: "Magdalena",
    country: "Colombia",
  },

  maps: {
    /** Texto que se busca en el mapa. Sin coordenadas: el mapa muestra el municipio. */
    query: "Pijiño del Carmen, Magdalena, Colombia",
    /** Opcional: enlace "Insertar mapa" de Google Maps con el punto exacto. */
    embedUrl: "",
    /** Opcional: enlace para compartir de Google Maps con el punto exacto. */
    directionsUrl: "",
  },

  /** Las redes con enlace vacío no se muestran en el sitio. */
  social: [
    { label: "Facebook", url: "" },
    { label: "Instagram", url: "" },
    { label: "TikTok", url: "" },
  ],
} as const;

export const fullAddress = `${store.address.neighborhood}, ${store.address.city}, ${store.address.region}, ${store.address.country}`;

export const mapEmbedUrl =
  store.maps.embedUrl ||
  `https://www.google.com/maps?q=${encodeURIComponent(store.maps.query)}&output=embed`;

export const directionsUrl =
  store.maps.directionsUrl ||
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;

export const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Productos", href: "/productos" },
  { label: "Categorías", href: "/#categorias" },
  { label: "Ubicación", href: "/#ubicacion" },
] as const;
