import { dbConnect } from "@/db/db_config";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function DELETE(_, { params }) {
    try {
        await dbConnect();
        const { id } = await params;

        const deletedUser = await User.findByIdAndDelete(id);
        if (!deletedUser) {
            return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Usuario eliminado exitosamente' });
    } catch (error) {
        return NextResponse.json({ 
            message: 'Error al eliminar el usuario', 
            error: error.message 
        }, { status: 500 });
    }
}

export async function GET(_, { params }) {
    try {
        await dbConnect();
        const { id } = await params;

        const user = await User.findById(id)
            .select('-password')
            .populate('favorites', '_id name images price');
            
        if (!user) {
            return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });
        }

        return NextResponse.json(user);
    } catch (error) {
        return NextResponse.json({ 
            message: 'Error al obtener el usuario', 
            error: error.message 
        }, { status: 500 });
    }
}

export async function PATCH(req, { params }) {
    try {
        await dbConnect();
        const { id } = await params;
        const body = await req.json();

        // Validar que solo se esté actualizando el campo admin
        const allowedFields = ['admin'];
        const updateFields = {};
        
        for (const field of allowedFields) {
            if (body.hasOwnProperty(field)) {
                updateFields[field] = body[field];
            }
        }

        if (Object.keys(updateFields).length === 0) {
            return NextResponse.json({ 
                error: 'No hay campos válidos para actualizar' 
            }, { status: 400 });
        }

        const updatedUser = await User.findByIdAndUpdate(
            id,
            updateFields,
            { new: true, select: '-password' }
        );

        if (!updatedUser) {
            return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });
        }

        return NextResponse.json({
            message: 'Usuario actualizado exitosamente',
            user: updatedUser
        });
    } catch (error) {
        return NextResponse.json({ 
            message: 'Error al actualizar el usuario', 
            error: error.message 
        }, { status: 500 });
    }
}