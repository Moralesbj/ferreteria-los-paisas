import type { Category } from "@/types/category";

export const categories: Category[] = [
  { slug: "herramientas-manuales", name: "Herramientas manuales", description: "Martillos, llaves, destornilladores y medición." },
  { slug: "herramientas-electricas", name: "Herramientas eléctricas", description: "Taladros, pulidoras y sierras." },
  { slug: "materiales-construccion", name: "Materiales de construcción", description: "Cemento, ladrillo, varilla y malla." },
  { slug: "electricidad-iluminacion", name: "Electricidad e iluminación", description: "Bombillos LED e interruptores." },
  { slug: "plomeria-tuberias", name: "Plomería y tuberías", description: "Tubos, válvulas y griferías." },
  { slug: "pinturas-accesorios", name: "Pinturas y accesorios", description: "Pinturas, brochas y rodillos." },
  { slug: "tornilleria-fijaciones", name: "Tornillería y fijaciones", description: "Tornillos, clavos, pernos y tuercas." },
  { slug: "cerrajeria-seguridad", name: "Cerrajería y seguridad", description: "Candados, cerraduras y cadenas." },
  { slug: "jardineria-agricultura", name: "Jardinería y agricultura", description: "Palas, mangueras y carretillas." },
  { slug: "articulos-hogar", name: "Artículos para el hogar", description: "Aseo, baldes y escaleras." },
  { slug: "adhesivos-pegantes", name: "Adhesivos y pegantes", description: "Siliconas, cintas y masillas." },
  { slug: "proteccion-personal", name: "Equipos de protección personal", description: "Cascos, guantes y gafas de seguridad." },
].map((category) => ({
  ...category,
  image: `/images/categorias/${category.slug}.jpg`,
})) as Category[];
