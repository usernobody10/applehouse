import { dbConnect } from "@/db/db_config";
import Product from "@/models/Product";
import { NextResponse } from "next/server";
import cloudinary from "@/utils/cloudinary";
import { Resend } from "resend";
import Email from "@/models/Email";

export async function GET(req) {
    try {
        await dbConnect()

        const { searchParams } = new URL(req.url)

        const page = searchParams.get('page')
        const limit = searchParams.get('limit') || 8
        const search = searchParams.get('search')
        const sort = searchParams.get('sort')
        const category = searchParams.get('category')

        const filter = {
            name: { $regex: search || '', $options: 'i' },
            category: { $regex: category || '', $options: 'i' }
        }

        const currentPage = Number(page) || 1;

        const sortOptions = {
            'default': { createdAt: -1 },
            'price-low': { price: 1 },
            'price-high': { price: -1 },
            'newest': { createdAt: -1 }
        }

        const productsPagination = await Product.find(filter)
            .limit(limit)
            .skip(limit * (currentPage - 1))
            .sort(sortOptions[sort || 'default']);

        const totalPages = Math.ceil(await Product.countDocuments(filter) / limit)

        return NextResponse.json({ products: productsPagination, totalPages, currentPage, lastPage: (totalPages === currentPage) || (totalPages === 0) })
    } catch (error) {
        return NextResponse.json({ message: 'Error al realizar la peticion', error: error.message }, { status: 500 })
    }
}

export async function POST(req) {
    try {
        await dbConnect()

        const product = await req.json()

        const { images, descriptionImages, ...productToSave } = product

        // Subir imágenes a Cloudinary (si existen)
        const uploadedImages = await Promise.all(
            images.map(async (image) => {
                const uploadResponse = await cloudinary.uploader.upload(image, {
                    folder: "products",
                    resource_type: "auto",
                });
                return uploadResponse.secure_url;
            })
        );

        // se suben las fotos de la descripción
        const uploadedDescriptionImages = await Promise.all(
            descriptionImages.map(async (image) => {
                const uploadResponse = await cloudinary.uploader.upload(image, {
                    folder: "products",
                    resource_type: "auto",
                });
                return uploadResponse.secure_url;
            })
        );

        const newProduct = new Product({ ...productToSave, images: uploadedImages, descriptionImages: uploadedDescriptionImages })
        const savedProduct = await newProduct.save()

        return NextResponse.json(savedProduct)
    } catch (error) {
        return NextResponse.json({ message: 'Error al realizar la peticion', error: error.message }, { status: 500 })
    }
}