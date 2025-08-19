import { ClassesSection } from "@/components/ClassesSection";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { AboutSection } from "@/components/AboutSection";


export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ClassesSection />
        <AboutSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
