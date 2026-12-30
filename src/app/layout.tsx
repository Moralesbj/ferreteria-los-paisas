import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { store } from "@/config/store";
import { CartProvider } from "@/context/CartContext";
import { getCategories, getProducts } from "@/lib/catalog";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(store.siteUrl),
  title: {
    default: `${store.name} | Herramientas y materiales en ${store.address.city}`,
    template: `%s | ${store.name}`,
  },
  description: store.description,
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: store.name,
    title: store.name,
    description: store.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#172B45" };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "HardwareStore",
  name: store.name,
  description: store.description,
  url: store.siteUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: store.address.neighborhood,
    addressLocality: store.address.city,
    addressRegion: store.address.region,
    addressCountry: "CO",
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <html lang="es-CO" data-scroll-behavior="smooth" className={archivo.variable}>
      <body className="flex min-h-svh flex-col font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <a href="#contenido" className="fixed top-2 left-2 z-60 -translate-y-20 rounded-lg bg-sun px-4 py-3 font-bold text-navy focus:translate-y-0">
          Saltar al contenido
        </a>
        <CartProvider products={products}>
          <Header products={products} categories={categories} />
          <main id="contenido" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <Footer categories={categories} />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
