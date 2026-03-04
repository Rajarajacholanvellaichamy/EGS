import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SessionsSection from "@/components/SessionsSection";
import PrizesSection from "@/components/PrizesSection";
import GuidelinesSection from "@/components/GuidelinesSection";
import RegistrationSection from "@/components/RegistrationSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SessionsSection />
      <PrizesSection />
      <GuidelinesSection />
      <RegistrationSection />
      <FooterSection />
    </div>
  );
};

export default Index;
