"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { registerUser } from "@/services/api"
import { toast } from "sonner"

export function RegisterForm() {
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()

    function onSubmit(event) {
        event.preventDefault()
        setIsLoading(true)

        const data = Object.fromEntries(new FormData(event.target))
        if (data.password !== data.repeatPassword) {
            toast.error("Las contraseñas no coinciden")
            return
        }

        toast.promise(registerUser(data), {
            loading: "Registrando usuario...",
            success: () => {
                router.push("/auth/signin")
                return "Usuario registrado"
            },
            error: (error) => {
                if (error.response?.data?.message) {
                    return error.response.data.message
                }
                return "Error al registrar el usuario"
            },
            finally: () => setIsLoading(false)
        })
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
                            required
                        />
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
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="repeatPassword" className="text-gray-400">
                            Repite la contraseña
                        </Label>
                        <Input
                            name="repeatPassword"
                            id="repeatPassword"
                            placeholder="Repite tu contraseña"
                            type="password"
                            autoCapitalize="none"
                            autoComplete="current-password"
                            disabled={isLoading}
                            className="bg-gray-900 border-gray-800 text-white"
                            required
                        />
                    </div>

                </CardContent>
                <CardFooter className="flex flex-col gap-2">
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        Registrarse
                    </Button>
                    <Link href="/auth/signin" className="w-full">
                        <Button
                            variant="outline"
                            className="w-full"
                            disabled={isLoading}
                        >
                            ¿Ya tienes una cuenta? Inicia sesión
                        </Button>
                    </Link>
                </CardFooter>
            </form>
        </Card>)
    );
}

