"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function DiscountModal() {
    const [isOpen, setIsOpen] = useState(false);
    const { data } = useSession();

    // Verifica si el usuario es nuevo (registrado hace menos de 7 días)
    const isNewUser = data?.user
        ? new Date().getTime() - new Date(data.user.createdAt).getTime() < 1000 * 60 * 60 * 24 * 7
        : false;

    const closeModal = () => {
        setIsOpen(false);
        localStorage.setItem("welcome_modal_shown", "true");
    };

    useEffect(() => {
        const hasSeenModal = localStorage.getItem("welcome_modal_shown");
        if (isNewUser && !hasSeenModal) {
            setTimeout(() => setIsOpen(true), 2500);
        }
    }, [isNewUser]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                className="bg-black border border-gray-700 text-white p-8 rounded-2xl shadow-xl w-[90%] max-w-md text-center relative"
            >
                <h2 className="text-3xl font-extrabold">Bienvenido a nuestra tienda</h2>
                <p className="text-lg text-gray-400 mt-2">
                    🎉 Obtén <span className="font-bold">10% de descuento</span> en tu primera compra.
                </p>

                {/* Imagen decorativa opcional */}
                <img src="https://www.macobserver.com/wp-content/uploads/2024/12/Apple-discounts-for-seniors-featured-.png" alt="Descuento" className="w-full mt-4 rounded-lg shadow-sm" />

                <Link href="/catalogo">
                    <button
                        className="mt-6 px-5 py-2 bg-white text-black rounded-full font-medium hover:bg-gray-300 transition"
                        onClick={closeModal}
                    >
                        ¡Ver productos!
                    </button>
                </Link>

                {/* Botón de cerrar */}
                <button
                    className="absolute top-3 right-3 text-gray-500 hover:text-white"
                    onClick={closeModal}
                >
                    ✕
                </button>
            </motion.div>
        </div>
    );
}
