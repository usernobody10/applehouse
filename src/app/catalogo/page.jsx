'use client'
import { Suspense, useEffect, useState } from "react";
import { getProducts } from "@/services/api";
import { ProductGrid } from "@/components/product-grid"
import { CatalogHeader } from "@/components/catalog-header"
import { ProductFilters } from "@/components/product-filters"
import { Button } from "@/components/button";
import Loading from "@/components/loading";
import { useSearchParams } from "next/navigation";

export default function CatalogoPage() {
  const search = useSearchParams();
  const categoryFilter = search.get("category");
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: "",
    sort: "default",
    limit: 16,
    category: categoryFilter || ""
  });

  const fetchProducts = (query) => {
    setLoading(true);
    getProducts(query)
      .then((data) => {
        setProducts(data.products);
        setTotalPages(data.totalPages);
      })
      .catch(() => console.error("Failed to fetch products"))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    const query = `page=${page}&search=${filters.search}&sort=${filters.sort}&limit=${filters.limit}&category=${filters.category}`;
    fetchProducts(query)
  }, [page, filters])

  return (
    <div className="min-h-screen bg-gray-50">
      <CatalogHeader />
      <main className="container mx-auto px-4 py-8">
        <ProductFilters setFilters={setFilters} filters={filters} />

        {loading ? (
          <Loading className="h-96 bg-transparent text-black" />
        ) : (
          <>
            <ProductGrid products={products} />

            <div className="mt-8 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, index) => (
                <Button key={index} onClick={() => setPage(index + 1)} variant="outline" size="sm" className={`w-9 px-0 ${page === index + 1 ? "bg-primary text-primary-foreground" : ""}`}>
                  {index + 1}
                </Button>
              ))}
            </div>
          </>
        )}

        {products.length === 0 && !loading && (
          <div className="text-center justify-center flex flex-col items-center h-96">
            <h2 className="text-3xl font-bold">No se encontraron productos</h2>
          </div>
        )}
      </main>
    </div>
  );
}

