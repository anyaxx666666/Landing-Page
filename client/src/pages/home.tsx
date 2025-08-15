import { useState } from "react";
import { CosmicBackground } from "@/components/cosmic-background";
import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { FeaturesSection } from "@/components/features-section";
import { ContactSection } from "@/components/contact-section";
import { AuthModal } from "@/components/auth-modal";
import { AuthProvider } from "@/hooks/use-auth";

export default function Home() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");

  const handleAuthToggle = (mode: "login" | "register") => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleAuthClose = () => {
    setAuthModalOpen(false);
  };

  return (
    <AuthProvider>
      <div className="min-h-screen relative">
        <CosmicBackground />
        
        <div className="relative z-10">
          <Navigation onAuthToggle={handleAuthToggle} />
          
          <main>
            <HeroSection />
            <AboutSection />
            <FeaturesSection />
            <ContactSection onAuthToggle={handleAuthToggle} />
          </main>
          
          <AuthModal
            isOpen={authModalOpen}
            onClose={handleAuthClose}
            initialMode={authMode}
          />
        </div>
      </div>
    </AuthProvider>
  );
}
