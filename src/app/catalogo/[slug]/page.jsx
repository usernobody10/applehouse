'use client'
import { ProductGallery } from "@/components/product-gallery"
import { ProductInfo } from "@/components/product-info"
import { ProductTabs } from "@/components/product-tabs"
import { ProductReviews } from "@/components/product-reviews"
import { RelatedProducts } from "@/components/related-products"
import { useEffect, useState } from "react"
import { getProductById } from "@/services/api"
import { useParams } from "next/navigation"
import Loading from "@/components/loading"
import { Frown } from "lucide-react"

export default function ProductPage() {
  const params = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProductById(params.slug)
      .then((data) => setProduct(data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [])

  if (loading) {
    return (
      <Loading className="text-black bg-white" />
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 pt-2">
      <main className="container mx-auto px-4 py-8">
        {!product && !loading ? (
          <div className="text-center justify-center flex flex-col items-center h-96">
            <h2 className="text-3xl font-bold">Producto no encontrado</h2>
            <Frown size={64} className="mx-auto mt-8" />
          </div>
        ) : (
          <>
            <div className="bg-white rounded-lg shadow-sm">
              <div className="grid md:grid-cols-2 gap-8 p-6">
                <ProductGallery images={product.images} />
                <ProductInfo product={product} />
              </div>
            </div>
            <ProductTabs product={product} />

            {/* Sección de Reseñas */}
            <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
              <ProductReviews productId={product._id} />
            </div>
          </>
        )}
        <RelatedProducts category={product?.category || ''} id={product?._id} />
      </main>
    </div>
  );
}

