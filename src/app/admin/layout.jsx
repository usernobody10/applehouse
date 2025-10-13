import { Navbar } from "@/components/admin/navbar"

export default function AdminLayout({ children }) {
  return (
    (<div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="container pt-24 mx-auto px-4 py-8">{children}</main>
    </div>)
  );
}
