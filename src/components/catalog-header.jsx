import { Navbar } from "./navbar"

export function CatalogHeader() {
  return (
    (<div className="relative">
      <div
        className="relative h-[200px] flex items-center justify-center bg-black/80">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url(https://co.tiendasishop.com/cdn/shop/files/IMG-10935081.jpg?v=1723510384&width=823?height=200&width=1000)",
            backgroundPosition: "center",
            backgroundSize: "cover",
            opacity: 0.2,
          }} />
        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-bold text-white mb-2">Productos</h1>
          <div className="flex items-center justify-center gap-2 text-gray-300">
            <a href="/" className="hover:text-white">
              Inicio
            </a>
            <span>/</span>
            <span>Catálogo</span>
          </div>
        </div>
      </div>
    </div>)
  );
}

