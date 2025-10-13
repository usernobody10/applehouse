import { useEffect, useState } from "react";
import { ProductCard } from "./product-card"
import { getProducts } from "@/services/api";
import Link from "next/link";

export function RelatedProducts({ category, id }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts(`limit=4&category=${category}`)
      .then((data) => setProducts(data.products))
      .catch(() => console.error("Failed to fetch products"))
  }, [])

  const productsFiltered = products.filter((product) => product._id !== id);

  if (productsFiltered.length === 0) {
    return null;
  }

  return (
    (<section className="mt-16">
      <h2 className="text-2xl font-bold mb-8">Te podría interesar también</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {productsFiltered.map((product) =>
        (
          <ProductCard
            key={product._id}
            {...product}
          />
        )
        )}
      </div>
      <div className="mt-8 text-center">
        <Link href="/catalogo"
          className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
          Ver mas productos
        </Link>
      </div>
    </section>)
  );
}

