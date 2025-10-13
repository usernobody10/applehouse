import { dbConnect } from "@/db/db_config";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        await dbConnect();

        // Obtener todos los usuarios sin paginación para calcular estadísticas
        const allUsers = await User.find().select('admin createdAt');

        const total = allUsers.length;
        const admins = allUsers.filter(user => user.admin).length;
        const regular = total - admins;

        // Calcular usuarios recientes (últimos 7 días)
        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        const recent = allUsers.filter(user => {
            const userDate = new Date(user.createdAt);
            return userDate > weekAgo;
        }).length;

        return NextResponse.json({
            total,
            admins,
            regular,
            recent
        });
    } catch (error) {
        return NextResponse.json({ 
            message: 'Error al obtener estadísticas', 
            error: error.message 
        }, { status: 500 });
    }
}