import { NextResponse } from "next/server";
import jwt from 'jsonwebtoken'
import Email from "@/models/Email";
import { dbConnect } from "@/db/db_config";

export async function DELETE(_, { params }) {
    try {
        await dbConnect()
        const paramsData = await params

        const content = jwt.verify(paramsData.token, process.env.JWT_SECRET)
        await Email.findOneAndDelete({ email: content.email })

        return NextResponse.json({ message: 'Unsubscribe success' })
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: 'Invalid token' }, { status: 400 })
    }
}