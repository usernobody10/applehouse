import { dbConnect } from "@/db/db_config";
import User from "@/models/User";
import { NextResponse } from "next/server";
import bcrypt from 'bcrypt';

export async function POST(req) {
    try {
        await dbConnect();
        const user = await req.json();

        const existUser = await User.findOne({ email: user.email });
        if (existUser) return NextResponse.json({ message: 'El usuario ya existe' }, { status: 400 });

        const newUser = new User({
            ...user,
            password: await bcrypt.hash(user.password, 10)
        });
        const savedUser = await newUser.save();
        return NextResponse.json(savedUser);
    } catch (error) {
        return NextResponse.json({ message: 'Error al realizar la petición', error: error.message }, { status: 500 })
    }
}

export async function GET(req) {
    try {
        await dbConnect();

        const { searchParams } = new URL(req.url);
        const page = searchParams.get('page');
        const limit = searchParams.get('limit') || 10;
        const search = searchParams.get('search');
        const excludeEmails = searchParams.get('excludeEmails');

        let filter = {};

        // Filtro de búsqueda
        if (search) {
            filter.$or = [
                { username: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }

        // Excluir emails específicos
        if (excludeEmails) {
            const emailsToExclude = excludeEmails.split(',').filter(email => email.trim());
            filter.email = { $nin: emailsToExclude };
        }

        const currentPage = Number(page) || 1;

        if (page) {
            // Paginación
            const usersPagination = await User.find(filter)
                .select('-password')
                .populate('favorites', '_id name')
                .limit(limit)
                .skip(limit * (currentPage - 1))
                .sort({ createdAt: -1 });

            const totalPages = Math.ceil(await User.countDocuments(filter) / limit);

            return NextResponse.json({ 
                users: usersPagination, 
                totalPages, 
                currentPage, 
                lastPage: (totalPages === currentPage) || (totalPages === 0) 
            });
        } else {
            // Sin paginación (para compatibilidad)
            const users = await User.find(filter).select('-password');
            return NextResponse.json(users);
        }
    } catch (error) {
        return NextResponse.json({ message: 'Error al realizar la petición', error: error.message }, { status: 500 })
    }
}