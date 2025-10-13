"use client";
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { categoryLabel } from "@/utils/consts";
import { BadgePercent } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { ProductRatingDisplay } from "./product-rating-display";

export function ProductCard({
  _id,
  name,
  price,
  images,
  createdAt,
  className,
  category,
  rating = 0,
  user_ratings = []
}) {
  const { data } = useSession()

  const isNewUser = data?.user ? new Date().getTime() - new Date(data.user.createdAt).getTime() < 1000 * 60 * 60 * 24 * 7 : false
  const isRecent = new Date().getTime() - new Date(createdAt).getTime() < 1000 * 60 * 60 * 24 * 7

  return (
    <div className={cn("group relative", className)}>
      <Link href={`/catalogo/${_id}`}>
        <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
          <img
            src={images[0] || "https://co.tiendasishop.com/cdn/shop/files/IMG-10935081.jpg?v=1723510384&width=823"}
            alt={name}
            className="h-full w-full object-cover object-center transition-transform group-hover:scale-105" />
          {isRecent && <Badge className="absolute right-2 top-2 bg-red-500">Nuevo</Badge>}
          <Badge className="absolute left-2 top-2 bg-black/40">{categoryLabel[category]}</Badge>
        </div>
        <div className="mt-4 flex justify-between">
          <div>
            <h3 className="text-sm font-medium text-gray-700">{name}</h3>

            {/* Rating */}
            <div className="mt-1">
              <ProductRatingDisplay
                rating={rating}
                reviewCount={user_ratings.length}
                size="w-3 h-3"
                className="text-xs"
              />
            </div>

            <div className="mt-1 text-sm text-gray-500">
              <p className={isNewUser ? "text-primary font-semibold line-through" : "text-gray-700"}>
                ${price.toLocaleString()}
              </p>
              <p className={cn("text-primary hidden items-center gap-2 text-red-500 font-semibold", isNewUser && "flex")}>
                ${Math.floor(price * 0.9).toLocaleString()}
                <BadgePercent /> Nuevo usuario
              </p>
            </div>

          </div>
        </div>
        <Button className="mt-2 w-full">
          Ver
        </Button>
      </Link>
    </div>
  );
}

