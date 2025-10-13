import { LoginForm } from "@/components/login-form"
import { Breadcrumb } from "@/components/breadcrumb"

export default function LoginPage() {
    return (
        (<main className="min-h-screen bg-black">
            <div className="container mx-auto px-4 py-4">
                <Breadcrumb
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Login", href: "#" },
                    ]} />
            </div>
            <div
                className="container mx-auto px-4 flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
                <div className="relative w-full max-w-md">
                    <div
                        className="absolute inset-0 bg-center bg-black bg-no-repeat opacity-10 blur-sm"
                    />
                    <div className="relative">
                        <h1 className="text-3xl font-bold text-white text-center mb-8">Iniciar sesion</h1>
                        <LoginForm />
                    </div>
                </div>
            </div>
        </main>)
    );
}

