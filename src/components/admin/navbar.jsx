'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import appleLogo from "@/assets/apple-icon.png";
import { signOut } from "next-auth/react";
import { HouseIcon, List, PackagePlus, Users } from "lucide-react";

export function Navbar() {
  return (
    <nav className="bg-white shadow z-50 fixed w-full">
      <div className="container mx-auto px-4">
        <div className="flex items-center md:flex-row flex-col justify-around md:justify-between h-32 md:h-16">
          <div className="flex items-center">
            <Image src={appleLogo} alt="Apple House" width={40} height={40} />
            <Link href="/admin/products" className="text-xl font-semibold text-gray-800">
              Apple House - Panel de administración
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" className="hidden md:block">Inicio de Apple House</Button>
              <HouseIcon className="w-6 h-6 md:hidden" />
            </Link>
            <Link href="/admin/products">
              <Button variant="ghost" className="hidden md:block">Productos</Button>
              <List className="w-6 h-6 md:hidden" />
            </Link>
            <Link href="/admin/users">
              <Button variant="ghost" className="hidden md:block">Usuarios</Button>
              <Users className="w-6 h-6 md:hidden" />
            </Link>
            <Link href="/admin/add-product">
              <Button variant="ghost" className="hidden md:block">Añadir producto</Button>
              <PackagePlus className="w-6 h-6 md:hidden" />
            </Link>
            <Button variant="outline" onClick={signOut}>Cerrar sesión</Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

