"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function ProductTabs({
  product
}) {
  return (
    (<Tabs defaultValue="description" className="mt-8">
      <TabsList>
        <TabsTrigger value="description">Descripción</TabsTrigger>
      </TabsList>

      <TabsContent value="description" className="mt-4 bg-white rounded-lg p-6">
        {/* listado de cuadritos con las especificaciones e.j Referencia, sistema operativo, memoria, etc. */}
        <div className="grid md:grid-cols-3 pb-5 gap-4">
          {product.specifications.map((spec) => (
            <div key={spec.key} className="flex gap-2 bg-slate-100/10 flex-col rounded-lg border-2 shadow">
              <span className="font-semibold p-2 py-2 rounded">{spec.key}:</span>
              <span className="p-2 border-t">{spec.value}</span>
            </div>
          ))}
        </div>

        <div className="prose max-w-none flex flex-col">
          <p>{product.description}</p>
          <div className="flex flex-col gap-4 mt-4">
            {product.descriptionImages.map((img) => (
              <img key={img} src={img} alt={product.name} className="w-full rounded-md" />
            ))}
          </div>
        </div>
      </TabsContent>
    </Tabs>)
  );
}

