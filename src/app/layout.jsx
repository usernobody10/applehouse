import { Inter } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CartProvider } from "@/contexts/cart-context"
import { Toaster } from "sonner"
import SessionAuthProvider from "@/contexts/SessionProvider"
import { Suspense } from "react"
import WhatsAppButton from "@/components/WhatsAppButton"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Apple House",
  description: "Your one-stop shop for Apple products",
}

export default function RootLayout({
  children
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black`}>
        <Suspense>
          <SessionAuthProvider>
            <CartProvider>
              <Toaster position="top-center" richColors />
              <Navbar />
              {children}
              <Footer />
              <WhatsAppButton />
            </CartProvider>
          </SessionAuthProvider>
        </Suspense>
      </body>
    </html>
  );
}

