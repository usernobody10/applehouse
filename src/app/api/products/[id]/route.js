import { dbConnect } from "@/db/db_config";
import Product from "@/models/Product";
import { NextResponse } from "next/server";
import cloudinary from "@/utils/cloudinary";

export async function GET(_, { params }) {
    try {
        await dbConnect()
        const { id } = await params

        const product = await Product.findById(id)
        if (!product) return NextResponse.json({ error: 'product not found' }, { status: 404 })

        return NextResponse.json(product)
    } catch (error) {
        return NextResponse.json({ message: 'Error al realizar la peticion', error: error.message }, { status: 500 })
    }
}


export async function PUT(req, { params }) {
    try {
        await dbConnect();
        const { id } = await params

        const body = await req.json();
        let { images, descriptionImages, ...updatedFields } = body;

        if (!images || !Array.isArray(images)) {
            return NextResponse.json({ error: "Invalid images format" }, { status: 400 });
        }

        // Filtrar las imágenes que ya están subidas (URLs) y las nuevas en base64
        const existingImages = images.filter(img => img.startsWith("https://res.cloudinary.com"));
        const newBase64Images = images.filter(img => img.startsWith("data:image"));

        const existingDescriptionImages = descriptionImages.filter(img => img.startsWith("https://res.cloudinary.com"));
        const newBase64DescriptionImages = descriptionImages.filter(img => img.startsWith("data:image"));

        // Subir las nuevas imágenes a Cloudinary
        const uploadedImages = await Promise.all(
            newBase64Images.map(async (image) => {
                const uploadResponse = await cloudinary.uploader.upload(image, {
                    folder: "products",
                    resource_type: "auto",
                });
                return uploadResponse.secure_url;
            })
        );

        const uploadedDescriptionImages = await Promise.all(
            newBase64DescriptionImages.map(async (image) => {
                const uploadResponse = await cloudinary.uploader.upload(image, {
                    folder: "products",
                    resource_type: "auto",
                });
                return uploadResponse.secure_url;
            })
        );

        // Concatenar imágenes existentes con las nuevas subidas
        const finalImages = [...existingImages, ...uploadedImages];
        const finalDescriptionImages = [...existingDescriptionImages, ...uploadedDescriptionImages];

        // Actualizar el producto con las imágenes correctas
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { ...updatedFields, images: finalImages, descriptionImages: finalDescriptionImages },
            { new: true }
        );

        if (!updatedProduct) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 });
        }

        return NextResponse.json(updatedProduct);
    } catch (error) {
        return NextResponse.json(
            { message: "Error al actualizar el producto", error: error.message },
            { status: 500 }
        );
    }
}


export async function DELETE(_, { params }) {
    try {
        await dbConnect()
        const { id } = await params

        const deletedProduct = await Product.findByIdAndDelete(id)
        if (!deletedProduct) return NextResponse.json({ error: 'Product not found' }, { status: 404 })

        return NextResponse.json(deletedProduct)
    } catch (error) {
        return NextResponse.json({ message: 'Error al realizar la peticion', error: error.message }, { status: 500 })
    }
}
