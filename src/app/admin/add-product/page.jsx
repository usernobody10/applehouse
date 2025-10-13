"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createProduct } from "@/services/api";
import { toast } from "sonner";
import { productCategories } from "@/utils/consts";
import Link from "next/link";

export default function AddProductPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [specifications, setSpecifications] = useState([]);
  const [colors, setColors] = useState([]);
  const [storages, setStorages] = useState([]);
  const [selectedImages, setSelectedImages] = useState([]);
  const [files, setFiles] = useState([]);
  const [descriptionImages, setDescriptionImages] = useState([]);
  const [descriptionFiles, setDescriptionFiles] = useState([]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    const data = Object.fromEntries(new FormData(event.target));

    if (files.length === 0) {
      toast.error("Selecciona al menos una imagen para el producto");
      setIsLoading(false);
      return;
    }

    const images = await Promise.all(
      Array.from(files).map(async (file) => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.readAsDataURL(file);
        });
      })
    );

    const descriptionImages = await Promise.all(
      Array.from(descriptionFiles).map(async (file) => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.readAsDataURL(file);
        });
      })
    );

    data.images = images;
    data.descriptionImages = descriptionImages;
    data.colors = colors;
    data.storages = storages;
    data.specifications = specifications;

    try {
      await createProduct(data);
      toast.success("Producto agregado correctamente");
      router.push("/admin/products");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add product");
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageChange = (event) => {
    const newFiles = Array.from(event.target.files);
    setFiles((prevFiles) => [...prevFiles, ...newFiles]);
    const newImageUrls = newFiles.map((file) => URL.createObjectURL(file));
    setSelectedImages((prevImages) => [...prevImages, ...newImageUrls]);
  };

  const handleRemoveImage = (index) => {
    setSelectedImages((prevImages) => prevImages.filter((_, i) => i !== index));
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  const handleDescriptionImageChange = (event) => {
    const newFiles = Array.from(event.target.files);
    setDescriptionFiles((prevFiles) => [...prevFiles, ...newFiles]);
    const newImageUrls = newFiles.map((file) => URL.createObjectURL(file));
    setDescriptionImages((prevImages) => [...prevImages, ...newImageUrls]);
  };

  const handleDescriptionRemoveImage = (index) => {
    setDescriptionImages((prevImages) => prevImages.filter((_, i) => i !== index));
    setDescriptionFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  const handleAddColor = () => {
    setColors([...colors, ""]);
  };

  const handleAddStorage = () => {
    setStorages([...storages, ""]);
  };

  const handleColorChange = (index, value) => {
    const newColors = [...colors];
    newColors[index] = value;
    setColors(newColors);
  };

  const handleStorageChange = (index, value) => {
    const newStorages = [...storages];
    newStorages[index] = value;
    setStorages(newStorages);
  };

  const handleAddSpecification = () => {
    setSpecifications([...specifications, { key: "", value: "" }]);
  };

  const handleSpecificationChange = (index, field, value) => {
    const newSpecifications = [...specifications];
    newSpecifications[index][field] = value;
    setSpecifications(newSpecifications);
  };

  return (
    <div className="flex justify-center flex-col items-center space-y-8 my-12">
      <h1 className="text-3xl font-bold mb-6">Añadir nuevo producto</h1>
      <form onSubmit={handleSubmit} className="space-y-4 md:w-1/2 w-[90%]">
        <div>
          <Label htmlFor="name">Nombre del producto</Label>
          <Input name="name" className="ring-1 ring-black/20" id="name" required />
        </div>
        <div>
          <Label htmlFor="price">Precio</Label>
          <Input name="price" className="ring-1 ring-black/20" id="price" type="number" required />
        </div>
        <div>
          <Label htmlFor="stock">Cantidad disponible</Label>
          <Input 
            name="stock" 
            className="ring-1 ring-black/20" 
            id="stock" 
            type="number" 
            min="0" 
            placeholder="Ingresa la cantidad disponible"
            required 
          />
        </div>
        <div>
          <Label htmlFor="description">Descripción</Label>
          <Textarea name="description" className="ring-1 ring-black/20" id="description" required />
        </div>
        <div className="flex flex-col">
          <Label>Imágenes de la descripción</Label>
          <input
            type="file"
            id="description-file-input"
            multiple
            accept="image/*"
            className="hidden"
            onChange={handleDescriptionImageChange}
          />
          <Button
            type="button"
            onClick={() => document.getElementById("description-file-input").click()}
            className="mt-2"
          >
            Seleccionar imágenes
          </Button>
          <div className="flex flex-wrap gap-4 mt-4">
            {descriptionImages.map((image, index) => (
              <div key={index} className="relative">
                <img
                  src={image}
                  alt={`Imagen de descripción seleccionada ${index + 1}`}
                  className="w-24 h-24 object-cover rounded"
                />
                <button
                  type="button"
                  onClick={() => handleDescriptionRemoveImage(index)}
                  className="absolute top-0 right-0 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
        <div>
          <Label htmlFor="category">Categoría</Label>
          <Select name="category">
            <SelectTrigger className="ring-1 ring-black/20">
              <SelectValue placeholder="Selecciona una categoría" />
            </SelectTrigger>
            <SelectContent>
              {productCategories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col">
          <Label>Imágenes del producto</Label>
          <input
            type="file"
            id="file-input"
            multiple
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
          <Button
            type="button"
            onClick={() => document.getElementById("file-input").click()}
            className="mt-2"
          >
            Seleccionar imágenes
          </Button>
          <div className="flex flex-wrap gap-4 mt-4">
            {selectedImages.map((image, index) => (
              <div key={index} className="relative">
                <img
                  src={image}
                  alt={`Imagen seleccionada ${index + 1}`}
                  className="w-24 h-24 object-cover rounded"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(index)}
                  className="absolute top-0 right-0 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        <Button
          type="button"
          onClick={() => setShowOptions(!showOptions)}
          variant="outline"
          // si el texto se sale del botón ajustar el tamaño para el responsive
          className="w-full md:w-auto"
        >
          {showOptions ? "Esconder opciones" : "Agregar otras especificaciones"}
        </Button>

        {showOptions && (
          <>
            <div>
              <Label className="mr-2">Opciones de colores</Label>
              {colors.map((color, index) => (
                <div key={index} className="flex space-x-2 mt-2">
                  <Input
                    value={color}
                    onChange={(e) => handleColorChange(index, e.target.value)}
                    placeholder="Ingresa un color e.g Rojo"
                  />
                  <Button
                    type="button"
                    onClick={() => setColors(colors.filter((_, i) => i !== index))}
                    variant="destructive"
                  >
                    Eliminar
                  </Button>
                </div>
              ))}
              <Button type="button" onClick={handleAddColor} className="mt-2">
                Añadir opción de color
              </Button>
            </div>

            <div>
              <Label className="mr-2">Opciones de almacenamiento</Label>
              {storages.map((storage, index) => (
                <div key={index} className="flex space-x-2 mt-2">
                  <Input
                    value={storage}
                    onChange={(e) => handleStorageChange(index, e.target.value)}
                    placeholder="Ingresa un almacenamiento e.g 128gb"
                  />
                  <Button
                    type="button"
                    onClick={() => setStorages(storages.filter((_, i) => i !== index))}
                    variant="destructive"
                  >
                    Eliminar
                  </Button>
                </div>
              ))}
              <Button type="button" onClick={handleAddStorage} className="mt-2">
                Añadir opción de almacenamiento
              </Button>
            </div>

            <div>
              <Label className="mr-2">Especificaciones</Label>
              {specifications.map((spec, index) => (
                <div key={index} className="flex space-x-2 mt-2">
                  <Input
                    value={spec.key}
                    onChange={(e) => handleSpecificationChange(index, "key", e.target.value)}
                    placeholder="Ej. Sistema Operativo"
                  />
                  <Input
                    value={spec.value}
                    onChange={(e) => handleSpecificationChange(index, "value", e.target.value)}
                    placeholder="Ej. iOS"
                  />
                  <Button
                    type="button"
                    onClick={() => setSpecifications(specifications.filter((_, i) => i !== index))}
                    variant="destructive"
                  >
                    Eliminar
                  </Button>
                </div>
              ))}
              <Button type="button" onClick={handleAddSpecification} className="mt-2">
                Añadir especificación
              </Button>
            </div>
          </>
        )}

        <div>
          <Button className="mr-2" type="submit" disabled={isLoading}>
            {isLoading ? "Agregando..." : "Añadir producto"}
          </Button>

          <Link href="/admin/products">
            <Button variant="outline">Cancelar</Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
