"use client";

import { motion } from "framer-motion";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products, categories }: { products: Product[]; categories: Category[] }) {
  const names = new Map(categories.map(({ slug, name }) => [slug, name]));

  return (
    <ul className="grid grid-cols-1 gap-3 min-[340px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
      {products.map((product, index) => (
        <motion.li
          key={product.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -40px 0px" }}
          transition={{ duration: 0.45, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProductCard product={product} categoryName={names.get(product.category) ?? ""} />
        </motion.li>
      ))}
    </ul>
  );
}
