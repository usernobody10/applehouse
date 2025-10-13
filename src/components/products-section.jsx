'use client'
import { Button } from "@/components/ui/button"
import { ProductCard } from "./product-card"
import { useState, useEffect } from "react";
import { getProducts } from "@/services/api";
import Link from "next/link";
import Loading from "./loading";

export function ProductsSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProducts("limit=4")
      .then((data) => setProducts(data.products))
      .catch(() => console.error("Failed to fetch products"))
      .finally(() => setLoading(false));
  }, [])

  return (
    <section className="py-16 bg-white">
      <div className="container">
        <h2 className="text-3xl font-bold mb-8">Nuestros últimos productos</h2>
        {loading ? (
          <Loading className="h-[26.1rem] bg-transparent text-black" />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                {...product}
              />
            ))}
          </div>
        )}
        <div className="mt-8 text-center">
          <Link href="/catalogo">
            <Button variant="outline" size="lg">
              Ver mas
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

