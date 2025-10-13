import { Button } from "@/components/ui/button"
import { Input } from "./ui/input";
import { useState } from "react";

export function ProductFilters({ setFilters, filters }) {
  const [search, setSearch] = useState("");

  const handleSortChange = (e) => {
    setFilters((prev) => ({ ...prev, sort: e.target.value }));
  }

  const handleCategoryChange = (e) => {
    setFilters((prev) => ({ ...prev, category: e.target.value }));
  }

  const handleLimitChange = (e) => {
    setFilters((prev) => ({ ...prev, limit: e.target.value }));
  }

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters((prev) => ({ ...prev, search }));
  }

  return (
    <div className="flex items-center md:flex-row flex-col justify-between mb-8">
      <form onSubmit={handleSearch} className="flex items-center gap-4">
        <Input onChange={(e) => setSearch(e.target.value)} value={search} placeholder="Buscar producto" className="w-64" />
        <Button className="px-4">Buscar</Button>
      </form>
      <div className="flex items-center gap-4 md:flex-row justify-center flex-wrap mt-2 md:mt-0">
        <span className="text-sm text-gray-500">Categoria:</span>
        <select onChange={handleCategoryChange} value={filters.category} className="h-9 rounded-md border border-input bg-background px-3 text-sm">
          <option value="">Todos</option>
          <option value="iphone">iPhone</option>
          <option value="ipad">iPad</option>
          <option value="macbook">MacBook</option>
          <option value="watch">Apple Watch</option>
          <option value="airpods">AirPods</option>
        </select>
        <select onChange={handleSortChange} className="h-9 rounded-md border border-input bg-background px-3 text-sm">
          <option value="default">Por defecto</option>
          <option value="price-low">Menor precio</option>
          <option value="price-high">Mayor precio</option>
          <option value="newest">Mas nuevo</option>
        </select>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Mostrar:</span>
          <select
            onChange={handleLimitChange}
            className="h-9 w-16 rounded-md border border-input bg-background px-3 text-sm">
            <option>16</option>
            <option>32</option>
            <option>48</option>
          </select>
        </div>
      </div>
    </div>
  );
}

