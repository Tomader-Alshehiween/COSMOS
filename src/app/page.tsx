import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Categories from "@/components/categories";
import Impact from "@/components/impact";
import Featured from "@/components/featured";
import Medina from "@/components/medina";
import Footer from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <Impact />

      <Medina />
      <Footer />
    </>
  );
}
