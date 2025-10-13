'use client'
import { LucideLoaderCircle } from "lucide-react";
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function layout({ children }) {
    const { data, status } = useSession()

    const router = useRouter();

    useEffect(() => {
        if (status === "authenticated") {
            if (data.user.admin) router.replace('/admin/products')
            else router.replace('/catalogo')
        }
    }, [status, router]);

    if (status === 'loading' || status === 'authenticated') return (
        <div className="flex bg-black text-white items-center justify-center h-screen">
            <LucideLoaderCircle className="animate-spin" size={40} />
        </div>
    )

    return children

}
