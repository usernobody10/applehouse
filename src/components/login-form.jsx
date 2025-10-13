"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { signIn, useSession } from 'next-auth/react'
import { toast } from "sonner"

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)

  async function onSubmit(event) {
    event.preventDefault()
    setIsLoading(true)

    const dataForm = Object.fromEntries(new FormData(event.target))

    signIn('credentials', { ...dataForm, redirect: false })
      .then((res) => {
        if (!((res?.ok) ?? false)) return toast.error('Credenciales incorrectas.')
        toast.success('Inicio de sesión exitoso.', { duration: 1500 })
      })
      .finally(() => setIsLoading(false))
  }

  return (
    (<Card className="bg-black border-gray-800">
      <form onSubmit={onSubmit}>
        <CardContent className="space-y-4 pt-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-400">
              Correo electrónico
            </Label>
            <Input
              name="email"
              id="email"
              placeholder="Ingresa tu correo electrónico"
              type="email"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              disabled={isLoading}
              className="bg-gray-900 border-gray-800 text-white"
              required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-gray-400">
              Contraseña
            </Label>
            <Input
              name="password"
              id="password"
              placeholder="Ingresa tu contraseña"
              type="password"
              autoCapitalize="none"
              autoComplete="current-password"
              disabled={isLoading}
              className="bg-gray-900 border-gray-800 text-white"
              required />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          <Button type="submit" className="w-full" disabled={isLoading}>
            Ingresar
          </Button>
          <Link href="/auth/signup" className="w-full">
            <Button
              variant="outline"
              className="w-full"
              disabled={isLoading}
            >
              Crear cuenta
            </Button>
          </Link>
        </CardFooter>
      </form>
    </Card>)
  );
}

