import { cn } from "@/lib/utils";
import { LucideLoaderCircle } from "lucide-react";

export default function Loading({ className }) {
    return (
        <div className={cn("flex bg-black text-white items-center justify-center h-screen", className)}>
            <LucideLoaderCircle className="animate-spin" size={40} />
        </div>
    )
}
