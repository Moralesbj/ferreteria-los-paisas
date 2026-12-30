import type { MetadataRoute } from "next";
import { store } from "@/config/store";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/carrito" },
    sitemap: new URL("/sitemap.xml", store.siteUrl).toString(),
  };
}
