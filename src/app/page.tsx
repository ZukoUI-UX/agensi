import Hero from "@/components/Hero";
import ScrollAnimationSection from "@/components/ScrollAnimationSection";
import ServicesGrid from "@/components/ServicesGrid";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="w-full flex flex-col items-center justify-center">
      <Hero />
      <ScrollAnimationSection />
      <ServicesGrid />
      <Footer />
    </main>
  );
}
