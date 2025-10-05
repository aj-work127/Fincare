import { HeroSection } from "@/components/HeroSection"
import  CAconsult  from "@/components/CAconsult";
import Services from "@/components/Services";
import { NewsSection } from "@/components/NewsSection";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import BlogSection from "@/components/BlogSection";
import { Footer } from "@/components/Footer"; // adjust the path if FinalCTA is inside /components


export default function Home() {
  return (
    <div>
      <HeroSection />
      <CAconsult />
      <Services />
      <NewsSection />
      <BlogSection />
      <Footer />

    </div>
  )
}
