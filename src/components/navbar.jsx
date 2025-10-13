"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search, User, Heart, ShoppingCart, LogOut, IdCard, Home, ShoppingBag, UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useCart } from "@/contexts/cart-context"
import { Cart } from "./cart";
import Image from "next/image";
import appleLogo from "@/assets/apple-icon.png";
import { signOut, useSession } from "next-auth/react";

export function Navbar() {
  const pathname = usePathname()
  const { cart, clearCart } = useCart()
  const { status, data } = useSession()

  const navItems = [
    { href: "/", label: "Inicio" },
    { href: "/catalogo", label: "Catálogo" },
    { href: "/contacto", label: "Contacto" },
  ]

  if ((status === "authenticated" || status === 'loading') && pathname.startsWith("/admin")) return null

  const username = data?.user.email.split("@")[0]

  return (
    (<nav className="sticky top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center flex-col lg:flex-row lg:justify-between justify-around lg:h-16 h-24">
          <div className="flex items-center">
            <Link
              href="/"
              className="text-white font-semibold text-xl flex items-center gap-2">
              <Image src={appleLogo} alt="Apple House" width={40} height={40} className="invert" />
              Apple House
            </Link>
          </div>

          <div className={`hidden lg:flex items-center justify-center ml-10 space-x-4 ${data?.user ? 'lg:ml-44' : ''}`}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-gray-400 ${pathname === item.href ? "text-white" : "text-muted-foreground"
                  }`}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4 mb-1">
            <Link href="/" className="text-white lg:hidden">
              <Button variant="ghost" size="icon" className="text-white">
                <Home className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/catalogo" className="text-white lg:hidden">
              <Button variant="ghost" size="icon" className="text-white">
                <ShoppingBag className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/catalogo" className="text-white hidden lg:flex">
              <Button variant="ghost" size="icon" className="text-white">
                <Search className="h-5 w-5" />
              </Button>
            </Link>
            {data?.user && data.user.admin && (
              <Link href="/admin/products" className="text-white">
                <Button variant="ghost" size="icon" className="text-white">
                  <IdCard className="h-5 w-5" />
                </Button>
              </Link>
            )}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white relative">
                  <ShoppingCart className="h-5 w-5" />
                  {cart.length > 0 && (
                    <span
                      className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {cart.reduce((total, item) => total + item.quantity, 0)}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent>
                <Cart />
              </SheetContent>
            </Sheet>
            {status === "authenticated" && (
              <Link href="/favoritos" className="text-white">
                <Button variant="ghost" size="icon" className="text-white">
                  <Heart className="h-5 w-5" />
                </Button>
              </Link>
            )}
            {username && (
              <h2 className="text-white capitalize cursor-default bg-gray-900 p-2 rounded flex items-center gap-2">
                <UserIcon className="h-5 w-5" />
                <span className="max-w-16 md:max-w-32 lg:max-w-full overflow-hidden text-ellipsis">{username}</span>
              </h2>
            )}
            {status === "authenticated" ? (
              <Button onClick={() => {
                signOut()
                clearCart()
              }} variant="ghost" size="icon" className="text-white">
                <LogOut className="h-5 w-5" />
              </Button>
            ) : (
              <Link href="/auth/signin" className="text-white">
                <Button variant="ghost" size="icon" className="text-white">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>)
  );
}

