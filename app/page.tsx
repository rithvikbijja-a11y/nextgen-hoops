import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProgramsSection from "@/components/ProgramsSection";
import SignUpSection from "@/components/SignUpSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] text-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <SignUpSection />
      <ContactSection />
      <Footer />
      <ChatBot />
    </main>
  );
}
