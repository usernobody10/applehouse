'use client'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Image from "next/image";
import appleLogo from "@/assets/apple-icon.png";
import { suscribeEmail } from "@/services/api";
import { toast } from "sonner";
import Link from "next/link";

export function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();
    const email = e.target[0].value;

    toast.promise(suscribeEmail(email), {
      loading: "Suscribiéndose...",
      success: () => {
        e.target.reset();
        return "Te has suscrito correctamente"
      },
      error: (err) => {
        return err?.response.data.message || "Ha ocurrido un error al suscribirte";
      }
    })
  }

  return (
    (<footer className="bg-black text-white">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image src={appleLogo} alt="Apple House" width={40} height={40} className="invert" />
              <span className="font-semibold text-xl">Apple House</span>
            </div>
          </div>
          <div>
            <h3 className="font-bold mb-4">Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/catalogo" className="text-gray-400 hover:text-white">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-gray-400 hover:text-white">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">Ubicados</h3>
            <p className="text-gray-400 mb-3">
              Carrera 44 # 21 - 36 El buque
            </p>
            <p className="text-gray-400 mb-3">
              Villavicencio, Meta, Colombia
            </p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>{new Date().getFullYear()} Apple House. Todos los derechos reservados</p>
        </div>
      </div>
    </footer>)
  );
}
