import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductShowcase from "@/components/ProductShowcase";
import Features from "@/components/Features";
import Vision from "@/components/Vision";
import Experience from "@/components/Experience";
import Specs from "@/components/Specs";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-black">
      <Header />
      <Hero />
      <ProductShowcase />
      <Features />
      <Vision />
      <Experience />
      <Specs />
      <CTA />
      <Footer />
    </main>
  );
}
