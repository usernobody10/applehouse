"use client";
import { useState } from "react"
import Image from "next/image"

export function ProductGallery({
  images
}) {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    (<div className="grid gap-4">
      <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
        <Image
          src={images[selectedImage] || ""}
          alt="Product image"
          width={600}
          height={600}
          className="h-full w-full object-cover object-center" />
      </div>
      <div className="grid grid-cols-4 gap-4">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`aspect-square overflow-hidden rounded-lg bg-gray-100 ${selectedImage === index ? "ring-2 ring-black" : ""
              }`}>
            <Image
              src={image || ""}
              alt={`Product thumbnail ${index + 1}`}
              width={200}
              height={200}
              className="h-full w-full object-cover object-center" />
          </button>
        ))}
      </div>
    </div>)
  );
}

