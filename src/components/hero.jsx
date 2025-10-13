import { Button } from "@/components/ui/button"
import heroIphone from '@/assets/heroiphone2.png'
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    (<section className="relative h-screen bg-black overflow-hidden">
      <div className="container mx-auto px-4 md:h-full h-4/5 flex items-center">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-white">iPhone 17 Pro Max</h1>
            <p className="text-gray-400 text-lg pb-4">
              Descubre la nueva forma de vivir la innovación. Con un diseño sofisticado, una pantalla inmersiva y un sistema de cámaras que transforma cada momento en arte, el iPhone 17 Pro redefine lo que significa tener el poder en tus manos.
            </p>
            <Link href="/catalogo/68dffe8f93feaf14cb983321">
              <Button variant="secondary" size="lg">
                Compra
              </Button>
            </Link>
          </div>
          <div className="relative">
            <Image
              src={heroIphone}
              alt="iPhone 15 Pro Max"
              className="w-full h-auto object-cover" />
          </div>
        </div>
      </div>
    </section>)
  );
}

