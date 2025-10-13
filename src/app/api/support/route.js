import { NextResponse } from "next/server";
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const techEmail = 'saidsamuel2006@hotmail.com'

export async function POST(req) {
    const { email, issue, name, product, message } = await req.json()

    resend.emails.send({
        from: 'Apple house tec <onboarding@resend.dev>',
        to: techEmail,
        subject: `Soporte técnico - Problema: ${issue}`,
        html: `
        <body style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
        <table style="max-width: 600px; margin: auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
            <tr>
            <td style="text-align: center;">
                <h2 style="color: #333;">Nuevo Ticket de Soporte</h2>
                <p style="color: #555;">Un usuario ha solicitado soporte técnico.</p>
            </td>
            </tr>
            <tr>
            <td>
                <p><strong>Nombre:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Producto:</strong> ${product}</p>
                <p><strong>Categoría del problema:</strong> ${issue}</p>
                <p><strong>Mensaje:</strong></p>
                <p style="background: #f9f9f9; padding: 10px; border-left: 4px solid #007BFF;">${message}</p>
            </td>
            </tr>
            <tr>
            <td style="text-align: center; padding-top: 20px;">
                <p style="color: #777; font-size: 14px;">Responda al correo indicado para atender la solicitud.</p>
            </td>
            </tr>
        </table>
        </body>
        `
    });

    return NextResponse.json({ message: "Solicitud enviada" });
}