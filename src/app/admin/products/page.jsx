'use client'

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getProducts, deleteProduct } from "@/services/api"
import { toast } from "sonner"
import * as Dialog from "@radix-ui/react-dialog"
import { categoryLabel } from "@/utils/consts"
import Loading from "@/components/loading"

export default function ProductsPage() {
  const [productsData, setProductsData] = useState({})
  const [productToDelete, setProductToDelete] = useState(null)
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    setLoading(true)
    getProducts(`page=${page}`)
      .then((data) => {
        setProductsData(data)
        setTotalPages(data.totalPages);
      })
      .catch(() => toast.error("Failed to fetch products"))
      .finally(() => setLoading(false))
  }, [page])

  const handleDelete = (id) => {
    setProductToDelete(id)
  }

  const confirmDelete = () => {
    toast.promise(deleteProduct(productToDelete), {
      loading: "Eliminando...",
      success: () => {
        setProductToDelete(null)
        getProducts().then((data) => {
          setProductsData(data)
          setTotalPages(data.totalPages)
        })
        return "Producto eliminado con éxito"
      },
      error: "Error al eliminar el producto",
    })
  }

  // Calcular productos con stock bajo
  const lowStockProducts = productsData.products?.filter(product => (product.stock || 0) <= 5 && (product.stock || 0) > 0) || [];
  const outOfStockProducts = productsData.products?.filter(product => (product.stock || 0) === 0) || [];

  return (
    <div className="mt-14">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Productos</h1>
        <Link href="/admin/add-product">
          <Button>Añadir nuevo producto</Button>
        </Link>
      </div>

      {/* Alertas de stock */}
      {!loading && (lowStockProducts.length > 0 || outOfStockProducts.length > 0) && (
        <div className="mb-6 space-y-3">
          {outOfStockProducts.length > 0 && (
            <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-md">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="text-red-400 text-lg">❌</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-red-800">
                    Productos agotados ({outOfStockProducts.length})
                  </p>
                  <p className="text-xs text-red-600 mt-1">
                    {outOfStockProducts.slice(0, 3).map(p => p.name).join(", ")}
                    {outOfStockProducts.length > 3 && ` y ${outOfStockProducts.length - 3} más...`}
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {lowStockProducts.length > 0 && (
            <div className="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-md">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="text-orange-400 text-lg">⚠️</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-orange-800">
                    Stock bajo - {lowStockProducts.length} productos con 5 unidades o menos
                  </p>
                  <p className="text-xs text-orange-600 mt-1">
                    {lowStockProducts.slice(0, 3).map(p => `${p.name} (${p.stock})`).join(", ")}
                    {lowStockProducts.length > 3 && ` y ${lowStockProducts.length - 3} más...`}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <Table className="w-full">
        <TableHeader>
          <TableRow>
            <TableHead>Imagen</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Categoría</TableHead>
            <TableHead>Precio</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead>Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan="7">
                <Loading className="bg-transparent text-black h-[31.5rem]" />
              </TableCell>
            </TableRow>
          ) : (productsData.products?.length > 0 ? (
            productsData.products.map((product) => (
              <TableRow key={product._id}>
                <TableCell>
                  <img src={product.images[0]} alt={product.name} className="w-12 h-12 object-cover rounded-lg" />
                </TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>{categoryLabel[product.category]}</TableCell>
                <TableCell>${product.price.toLocaleString()}</TableCell>
                <TableCell>
                  <span className={`font-semibold ${
                    (product.stock || 0) <= 5 
                      ? (product.stock || 0) === 0 
                        ? "text-red-600" 
                        : "text-orange-500"
                      : "text-green-600"
                  }`}>
                    {product.stock || 0}
                    {(product.stock || 0) <= 5 && (product.stock || 0) > 0 && (
                      <span className="ml-1 text-xs">⚠️</span>
                    )}
                    {(product.stock || 0) === 0 && (
                      <span className="ml-1 text-xs">❌</span>
                    )}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Link href={`/admin/edit-product/${product._id}`}>
                      <Button variant="outline" size="sm">
                        Editar
                      </Button>
                    </Link>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(product._id)}>
                      Eliminar
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan="7" className="text-center font-bold h-24">
                No se encontraron productos
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="mt-8 flex items-center justify-center gap-2">
        {Array.from({ length: totalPages }).map((_, index) => (
          <Button key={index} onClick={() => setPage(index + 1)} variant="outline" size="sm" className={`w-9 px-0 ${page === index + 1 ? "bg-primary text-primary-foreground" : ""}`}>
            {index + 1}
          </Button>
        ))}
      </div>

      {/* Modal de confirmación con Radix UI */}
      <Dialog.Root open={productToDelete !== null} onOpenChange={() => setProductToDelete(null)}>
        <Dialog.Overlay className="fixed inset-0 bg-black opacity-30" />
        <Dialog.Content className="fixed inset-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-lg w-80 h-max">
          <Dialog.Title className="text-xl font-semibold">¿Estás seguro de que deseas eliminar este producto?</Dialog.Title>
          <div className="flex space-x-4 mt-4">
            <Button variant="outline" onClick={() => setProductToDelete(null)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Confirmar
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  )
}
