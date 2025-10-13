import { dbConnect } from "@/db/db_config";
import User from "@/models/User";
import Product from "@/models/Product";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
    try {
        await dbConnect()
        const { id } = await params
        const { searchParams } = new URL(req.url);

        const onlyids = searchParams.get('onlyids') === "true";

        if (onlyids) {
            const userFavorites = await User.findById(id).select('favorites');
            return NextResponse.json(userFavorites.favorites);
        }

        const userFavorites = await User.findById(id).populate('favorites').select('favorites');

        return NextResponse.json(userFavorites.favorites);
    } catch (error) {
        return NextResponse.json({ message: 'Error al realizar la petición', error: error.message }, { status: 500 })
    }
}

export async function POST(req, { params }) {
    try {
        await dbConnect()
        const { id } = await params
        const { productId } = await req.json();

        const response = await User.findByIdAndUpdate(id, { $push: { favorites: productId } }, { new: true });

        return NextResponse.json(response);
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: 'Error al realizar la petición', error: error.message }, { status: 500 })
    }
}

export async function DELETE(req, { params }) {
    try {
        await dbConnect()
        const { id: userId } = await params
        const { searchParams } = new URL(req.url);
        const productId = searchParams.get('productId');

        const response = await User.findByIdAndUpdate(userId, {
            $pull: { favorites: productId }
        });

        return NextResponse.json(response);
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: 'Error al realizar la petición', error: error.message }, {
            status: 500
        })
    }
}