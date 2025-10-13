"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { sendSupportEmail } from "@/services/api"

export function SupportForm() {
  const [isLoading, setIsLoading] = useState(false)

  async function onSubmit(event) {
    event.preventDefault()
    setIsLoading(true)

    const data = Object.fromEntries(new FormData(event.target))

    toast.promise(sendSupportEmail(data), {
      loading: "Enviando solicitud...",
      success: "Solicitud enviada",
      error: "Error al enviar la solicitud",
      finally: () => setIsLoading(false),
    })
  }

  return (
    (<Card className="bg-black border-gray-800">
      <form onSubmit={onSubmit}>
        <CardContent className="space-y-4 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-400">
                Nombre completo
              </Label>
              <Input
                name="name"
                id="name"
                placeholder="John Doe"
                disabled={isLoading}
                className="bg-gray-900 border-gray-800 text-white"
                required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-400">
                Correo electrónico
              </Label>
              <Input
                name="email"
                id="email"
                type="email"
                placeholder="john@example.com"
                disabled={isLoading}
                className="bg-gray-900 border-gray-800 text-white"
                required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="product" className="text-gray-400">
              Producto
            </Label>
            <Select name="product">
              <SelectTrigger className="bg-gray-900 border-gray-800 text-white">
                <SelectValue placeholder="Seleccione un producto" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="iphone">iPhone</SelectItem>
                <SelectItem value="macbook">MacBook</SelectItem>
                <SelectItem value="ipad">iPad</SelectItem>
                <SelectItem value="watch">Apple Watch</SelectItem>
                <SelectItem value="airpods">AirPods</SelectItem>
                <SelectItem value="otro">Otro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="issue" className="text-gray-400">
              Tipo de problema
            </Label>
            <Select name="issue">
              <SelectTrigger className="bg-gray-900 border-gray-800 text-white">
                <SelectValue placeholder="Seleccione el tipo de problema" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tecnico">Problema técnico</SelectItem>
                <SelectItem value="otro">Otro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="message" className="text-gray-400">
              Descripción del problema
            </Label>
            <Textarea
              name="message"
              id="message"
              placeholder="Describa su problema en detalle..."
              disabled={isLoading}
              className="bg-gray-900 border-gray-800 text-white min-h-[150px]"
              required />
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Enviando..." : "Enviar solicitud"}
          </Button>
        </CardFooter>
      </form>
    </Card>)
  );
}

