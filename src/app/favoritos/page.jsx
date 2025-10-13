"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, Grid2X2, List, Filter } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { getUserFavorites, removeFromFavorites } from "@/services/api"
import { useSession } from "next-auth/react"
import Loading from "@/components/loading"

const filterOption = {
    "Precio: Menor a Mayor": "price-low",
    "Precio: Mayor a Menor": "price-high",
    "Más Nuevos": "newest",
    "Más Antiguos": "oldest"
}

export default function FavoritesPage() {
    const [favorites, setFavorites] = useState([])
    const originalFavorites = useRef([])
    const [viewMode, setViewMode] = useState("grid")
    const [loading, setLoading] = useState(true)
    const [selectedFilter, setSelectedFilter] = useState("");
    const { data } = useSession()

    const removeFavorite = (productId) => {
        setFavorites((prev) => prev.filter((product) => product._id !== productId))
        removeFromFavorites(data.user._id, productId)
    }

    const handleSelect = (filter) => {
        setSelectedFilter(filter);
        setFavorites((prev) => {
            if (filter === "Precio: Menor a Mayor") {
                return [...prev].sort((a, b) => a.price - b.price)
            } else if (filter === "Precio: Mayor a Menor") {
                return [...prev].sort((a, b) => b.price - a.price)
            }
            return originalFavorites.current
        })
    };

    useEffect(() => {
        if (data?.user) {
            setLoading(true)
            getUserFavorites(data.user._id, false, `sort=${filterOption[selectedFilter]}`)
                .then((favorites) => {
                    setFavorites(favorites)
                    originalFavorites.current = favorites
                })
                .catch((error) => console.error(error))
                .finally(() => setLoading(false))
        }
    }, [data])

    if (loading) return <Loading className="bg-transparent text-black" />

    if (favorites.length === 0) {
        return (
            <div className="min-h-[900px] flex flex-col items-center justify-center gap-4 p-4">
                <Heart className="w-16 h-16 text-muted-foreground" />
                <h2 className="text-xl font-semibold">No tienes favoritos</h2>
                <p className="text-muted-foreground text-center max-w-[500px]">
                    Explora nuestro catálogo y marca tus productos favoritos para verlos aquí
                </p>
                <Button asChild>
                    <Link href="/catalogo">Ir al catálogo</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="bg-white">
            <div className="container px-4 py-8 pt-16 min-h-[900px]">
                <div className="flex flex-col gap-8">
                    <div className="flex items-center flex-col justify-between pt-16">
                        <h1 className="text-2xl font-bold mb-4">Mis Favoritos</h1>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="icon" onClick={() => setViewMode("grid")}>
                                    <Grid2X2 className="h-4 w-4" />
                                </Button>
                                <Button variant="outline" size="icon" onClick={() => setViewMode("list")}>
                                    <List className="h-4 w-4" />
                                </Button>
                            </div>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="gap-2">
                                        <Filter className="w-4 h-4" />
                                        {selectedFilter || "Filtro"}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem onSelect={() => handleSelect("Precio: Menor a Mayor")}>
                                        Precio: Menor a Mayor
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => handleSelect("Precio: Mayor a Menor")}>
                                        Precio: Mayor a Menor
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>

                    <div
                        className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1"}`}
                    >
                        {favorites.map((product) => (
                            <div
                                key={product._id}
                                className={`relative group bg-card rounded-lg overflow-hidden border ${viewMode === "list" ? "flex gap-4" : ""
                                    }`}
                            >
                                <div className={viewMode === "list" ? "w-[200px]" : ""}>
                                    <div className="relative">
                                        <Image
                                            src={product.images[0]}
                                            alt={product.name}
                                            width={500}
                                            height={500}
                                            className="object-cover w-full aspect-square"
                                        />
                                    </div>
                                </div>
                                <div className="p-4 flex flex-col gap-2">
                                    <h3 className="font-semibold">{product.name}</h3>
                                    <p className="text-lg font-bold">${product.price.toLocaleString("es-CO")}</p>
                                    <div className="flex gap-2 mt-auto">
                                        <Link className="w-full" href={`/catalogo/${product._id}`}>
                                            <Button variant="default" className="w-full">
                                                Ver Producto
                                            </Button>
                                        </Link>
                                        <Button variant="outline" size="icon" onClick={() => removeFavorite(product._id)}>
                                            <Heart className="w-4 h-4 fill-current" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

