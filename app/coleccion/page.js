import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import CatalogoClient from "@/components/CatalogoClient";
import Footer from "@/components/Footer";
import { getAllProducts, getCategories } from "@/lib/products";

export const metadata = { title: "Catálogo — KVANI" };

export default function CatalogoPage({ searchParams }) {
  const q = typeof searchParams?.q === "string" ? searchParams.q : "";
  const categoria =
    typeof searchParams?.categoria === "string" ? searchParams.categoria : "";

  const products = getAllProducts();
  const categories = getCategories();

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="flex-grow pt-32 px-margin-mobile md:px-margin-desktop w-full max-w-7xl mx-auto pb-xl">
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-tertiary font-black uppercase tracking-tighter mb-md">
          Catálogo
        </h1>

        {/* key: si cambia la búsqueda desde el menú, el catálogo se reinicia con el nuevo texto */}
        <CatalogoClient
          key={`${q}|${categoria}`}
          products={products}
          categories={categories}
          initialQuery={q}
          initialCategory={categoria}
        />
      </main>
      <Footer />
    </>
  );
}
