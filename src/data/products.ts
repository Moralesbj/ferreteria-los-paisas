import type { CategorySlug } from "@/types/category";
import type { Product, ProductTag } from "@/types/product";

/**
 * CATÁLOGO DE DEMOSTRACIÓN
 *
 * Nombres, precios, disponibilidad y etiquetas son ejemplos: no representan el
 * inventario ni los precios reales de la ferretería. Para cambiar un precio,
 * edita el valor `price` (pesos colombianos, sin puntos).
 * Las fotos viven en public/images/productos/<slug>.jpg
 */
interface ProductSeed {
  name: string;
  slug: string;
  price: number;
  description: string;
  available?: boolean;
  featured?: boolean;
  tag?: ProductTag;
}

const catalog: Record<CategorySlug, ProductSeed[]> = {
  "herramientas-manuales": [
    { name: "Martillo de uña", slug: "martillo-una", price: 32000, featured: true, tag: "mas-vendido", description: "Cabeza de acero y mango antideslizante para clavar y sacar clavos." },
    { name: "Juego de destornilladores", slug: "juego-destornilladores", price: 28000, description: "Tres destornilladores de distinta medida para trabajos del hogar y taller." },
    { name: "Cortafrío para cable", slug: "cortafrio", price: 24000, description: "Corte limpio de cable y alambre, con mangos aislados." },
    { name: "Llave ajustable", slug: "llave-ajustable", price: 36000, description: "Mordaza graduable para tuercas y pernos de varias medidas." },
    { name: "Flexómetro", slug: "flexometro", price: 18000, featured: true, tag: "destacado", description: "Cinta metálica con numeración grande para medir en obra." },
    { name: "Serrucho para madera", slug: "serrucho", price: 34000, description: "Hoja de acero y mango cómodo para cortar tablas y listones." },
  ],
  "herramientas-electricas": [
    { name: "Taladro atornillador inalámbrico", slug: "taladro", price: 289000, featured: true, tag: "oferta", description: "Perfora y atornilla en madera y metal sin depender de un cable." },
    { name: "Pulidora angular", slug: "pulidora", price: 215000, featured: true, tag: "destacado", description: "Para cortar, desbastar y pulir metal con el disco adecuado." },
    { name: "Sierra circular", slug: "sierra-circular", price: 342000, description: "Cortes rectos y rápidos en tablas y láminas de madera." },
  ],
  "materiales-construccion": [
    { name: "Cemento gris, bulto", slug: "cemento", price: 34000, featured: true, tag: "mas-vendido", description: "Cemento de uso general para mezclas, pega y pañete." },
    { name: "Ladrillo macizo, unidad", slug: "ladrillo", price: 1200, description: "Ladrillo de arcilla cocida para muros y acabados a la vista." },
    { name: "Varilla corrugada", slug: "varilla", price: 27000, description: "Acero de refuerzo para columnas, vigas y placas." },
    { name: "Malla de refuerzo", slug: "malla-electrosoldada", price: 98000, available: false, description: "Malla de acero para reforzar pisos y placas de concreto." },
  ],
  "electricidad-iluminacion": [
    { name: "Bombillo LED", slug: "bombillo-led", price: 7500, featured: true, tag: "nuevo", description: "Luz clara y bajo consumo para habitaciones, salas y pasillos." },
    { name: "Bombillo LED de alta potencia", slug: "bombillo-alta-potencia", price: 26000, description: "Más luz para locales, bodegas, patios y corrales." },
    { name: "Interruptor de pared", slug: "interruptor", price: 9800, description: "Interruptor sencillo con placa blanca para instalar en caja." },
  ],
  "plomeria-tuberias": [
    { name: "Tubo PVC", slug: "tubo-pvc", price: 23000, description: "Tubería liviana y resistente para redes de agua y desagüe." },
    { name: "Grifería extensible para cocina", slug: "griferia-extensible", price: 168000, featured: true, tag: "nuevo", description: "Cuello alto y cabezal extraíble, con acabado cromado." },
    { name: "Grifería para lavaplatos", slug: "griferia-lavaplatos", price: 74000, description: "Cuello giratorio y palanca sencilla para el uso diario." },
    { name: "Válvula de compuerta", slug: "valvula-compuerta", price: 58000, description: "Abre y cierra el paso de agua en la línea principal." },
  ],
  "pinturas-accesorios": [
    { name: "Pintura en galón", slug: "pintura", price: 62000, featured: true, tag: "oferta", description: "Colores para interiores y exteriores. Pregunta por tu tono." },
    { name: "Rodillo para pared", slug: "rodillo", price: 15000, description: "Cobertura pareja en paredes y techos grandes." },
    { name: "Brocha", slug: "brocha", price: 8500, description: "Para bordes, esquinas, puertas y retoques." },
  ],
  "tornilleria-fijaciones": [
    { name: "Tornillo para madera, paquete", slug: "tornillo", price: 9000, description: "Rosca profunda que agarra firme en madera y aglomerado." },
    { name: "Clavos de acero, libra", slug: "clavos", price: 6500, description: "Para formaletas, techos y carpintería general." },
    { name: "Tuercas hexagonales, paquete", slug: "tuercas", price: 7000, description: "Tuercas metálicas para armar y asegurar estructuras." },
    { name: "Pernos con tuerca, paquete", slug: "pernos", price: 12000, description: "Unión firme y desmontable para metal y madera." },
  ],
  "cerrajeria-seguridad": [
    { name: "Candado dorado", slug: "candado", price: 21000, description: "Para portones, rejas, bodegas y cajas de herramienta." },
    { name: "Cerradura con manija", slug: "cerradura-manija", price: 89000, description: "Conjunto de manija y cilindro con llaves para puerta." },
    { name: "Cerradura de pomo", slug: "cerradura-pomo", price: 42000, description: "Pomo redondo con llave para habitaciones y baños." },
    { name: "Cadena de acero, metro", slug: "cadena", price: 14000, available: false, description: "Eslabones de acero para asegurar, colgar o arrastrar." },
  ],
  "jardineria-agricultura": [
    { name: "Manguera para jardín", slug: "manguera", price: 48000, description: "Manguera flexible para riego, lavado de patios y finca." },
    { name: "Pala", slug: "pala", price: 39000, description: "Hoja de acero para cavar, cargar y mezclar." },
    { name: "Carretilla", slug: "carretilla", price: 185000, featured: true, tag: "mas-vendido", description: "Para mover tierra, mezcla y cosecha con menos esfuerzo." },
  ],
  "articulos-hogar": [
    { name: "Escoba", slug: "escoba", price: 12000, description: "Cerdas firmes para barrer interiores, patios y talleres." },
    { name: "Balde plástico", slug: "balde", price: 11000, description: "Balde resistente para aseo, mezcla y transporte de agua." },
    { name: "Escalera de tijera", slug: "escalera", price: 172000, description: "Estructura liviana y plegable para trabajos en altura." },
  ],
  "adhesivos-pegantes": [
    { name: "Silicona selladora", slug: "silicona", price: 16000, description: "Sella juntas en baños, cocinas, ventanas y lavaplatos." },
    { name: "Cinta de enmascarar", slug: "cinta-enmascarar", price: 6000, description: "Protege bordes al pintar y se retira sin dejar residuos." },
    { name: "Masilla para madera", slug: "masilla-madera", price: 19000, description: "Rellena grietas y huecos antes de lijar y pintar." },
  ],
  "proteccion-personal": [
    { name: "Casco de seguridad", slug: "casco", price: 29000, description: "Casco amarillo de obra con ajuste interior." },
    { name: "Guantes de trabajo", slug: "guantes", price: 17000, description: "Refuerzo en la palma para carga, corte y soldadura ligera." },
    { name: "Gafas de protección", slug: "gafas", price: 13000, description: "Lente transparente y cierre envolvente contra polvo y chispas." },
  ],
};

export const products: Product[] = (
  Object.entries(catalog) as [CategorySlug, ProductSeed[]][]
).flatMap(([category, seeds]) =>
  seeds.map((seed) => ({
    available: true,
    featured: false,
    ...seed,
    id: `flp-${seed.slug}`,
    category,
    image: `/images/productos/${seed.slug}.jpg`,
  })),
);
