# Ferretería Los Paisas: tienda virtual

Catálogo con carrito y pedidos por WhatsApp. Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Framer Motion y Lucide.

```bash
npm install
npm run dev      # desarrollo en http://localhost:3000
npm run build    # compilación de producción
npm start        # sirve la compilación
npm run lint
```

## Antes de publicar

1. **WhatsApp.** Copia `.env.example` a `.env.local` y pon el número en `NEXT_PUBLIC_WHATSAPP_NUMBER` (solo dígitos, con 57 al inicio). Mientras falte, WhatsApp abre el mensaje y pide elegir el chat.
2. **Dominio.** Pon `NEXT_PUBLIC_SITE_URL` para que el SEO y el sitemap usen la dirección real.
3. **Productos y precios.** Edita `src/data/products.ts`. Todo lo que trae es de demostración.
4. **Modo de demostración.** Con los datos reales cargados, cambia `demoMode` a `false` en `src/config/store.ts` para quitar los avisos.
5. **Mapa y redes.** En `src/config/store.ts`, llena `maps.embedUrl`, `maps.directionsUrl` y `social`. Las redes sin enlace no se muestran.

Las variables `NEXT_PUBLIC_*` se fijan al compilar: después de cambiarlas hay que repetir `npm run build`.

## Agregar un producto

Añade una entrada en su categoría dentro de `src/data/products.ts` y guarda la foto cuadrada (1000 × 1000) en `public/images/productos/<slug>.jpg`.

## Pasar a Supabase

Las páginas solo leen el catálogo por `src/lib/catalog.ts`, con funciones asíncronas. Reemplaza el contenido de esas funciones por consultas a Supabase que devuelvan los tipos de `src/types`. El carrito guarda únicamente el id y la cantidad, así que los precios siempre salen del catálogo vigente.

## Fotografías

Son de [Pexels](https://www.pexels.com/license/), de uso comercial gratuito y sin atribución obligatoria. Son ilustrativas: conviene cambiarlas por fotos propias de los productos reales. El origen de cada una está en `public/images/fuentes.json`; la página de la foto es `https://www.pexels.com/photo/<id>/`.
