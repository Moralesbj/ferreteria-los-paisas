export type CategorySlug =
  | "herramientas-manuales"
  | "herramientas-electricas"
  | "materiales-construccion"
  | "electricidad-iluminacion"
  | "plomeria-tuberias"
  | "pinturas-accesorios"
  | "tornilleria-fijaciones"
  | "cerrajeria-seguridad"
  | "jardineria-agricultura"
  | "articulos-hogar"
  | "adhesivos-pegantes"
  | "proteccion-personal";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
}
