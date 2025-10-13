import Link from "next/link"
import iphone from '@/assets/iphone.webp'
import applewatch from '@/assets/applewatch.jpg'
import airpods from '@/assets/airpods.jpg'

const categories = [
  {
    title: "iPhone",
    image: iphone.src,
    href: "/catalogo?category=iphone",
  },
  {
    title: "Apple Watch",
    image: applewatch.src,
    href: "/catalogo?category=watch",
  },
  {
    title: "AirPods",
    image: airpods.src,
    href: "/catalogo?category=airpods",
  },
]

export function ProductCategories() {
  return (
    (<section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Explora categorias</h2>
          <p className="text-gray-600">Encuentra los mejores productos en nuestras categorias</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="group relative overflow-hidden rounded-lg">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={category.image || "https://co.tiendasishop.com/cdn/shop/files/IMG-10935081.jpg?v=1723510384&width=823"}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105" />
              </div>
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>)
  );
}

