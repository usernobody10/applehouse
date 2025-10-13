import { Hero } from "@/components/hero"
import { ProductCategories } from "@/components/product-categories"
import { ExperiencesSection } from "@/components/experiences-section"
import { ProductsSection } from "@/components/products-section"
import DiscountModal from "@/components/DiscountModal";

export default function Home() {
  return (
    <main className="min-h-screen">
      <DiscountModal />
      <Hero />
      <ProductCategories />
      <ProductsSection />
      <ExperiencesSection />
    </main>
  );
}

