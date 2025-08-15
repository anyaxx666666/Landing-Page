import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 64;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  };

  const downloadBrochure = () => {
    const brochureContent = `
      <!DOCTYPE html>
      <html>
      <head>
          <title>GMAT Recipe - Cosmic Learning Guide</title>
          <style>
              body { font-family: Arial, sans-serif; margin: 40px; background: linear-gradient(135deg, #0a0e27 0%, #1e3a8a 100%); color: white; }
              h1 { color: #6366f1; text-align: center; }
              .section { margin: 30px 0; padding: 20px; background: rgba(255,255,255,0.1); border-radius: 10px; }
          </style>
      </head>
      <body>
          <h1>🚀 GMAT Recipe - Cosmic Learning Experience</h1>
          <div class="section">
              <h2>About Our Program</h2>
              <p>Transform your GMAT preparation with our revolutionary cosmic approach to learning.</p>
          </div>
          <div class="section">
              <h2>Key Features</h2>
              <ul>
                  <li>Adaptive AI-powered learning system</li>
                  <li>Expert one-on-one tutoring sessions</li>
                  <li>Comprehensive progress analytics</li>
                  <li>Interactive cosmic-themed interface</li>
              </ul>
          </div>
          <div class="section">
              <h2>Success Statistics</h2>
              <p>• Average score improvement: 150+ points</p>
              <p>• 95% of students reach their target score</p>
              <p>• Over 10,000 successful GMAT candidates</p>
          </div>
      </body>
      </html>
    `;
    
    const blob = new Blob([brochureContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gmat-recipe-cosmic-guide.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="hero" className="relative section-min-height flex items-center justify-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="animate-float">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold mb-6 cosmic-glow text-white dark:text-white">
            Master the{" "}
            <span className="bg-gradient-to-r from-cosmic-400 to-nebula-400 bg-clip-text text-transparent">
              GMAT
            </span>{" "}
            Universe
          </h1>
          <p className="text-xl sm:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
            Embark on your journey to business school success with our cosmic approach to GMAT preparation
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button
            onClick={() => scrollToSection("features")}
            className="cosmic-glow-hover px-8 py-4 bg-gradient-to-r from-cosmic-600 to-cosmic-700 hover:from-cosmic-700 hover:to-cosmic-800 text-white font-semibold text-lg h-auto"
            data-testid="button-explore-features"
          >
            Explore Features
          </Button>
          <Button
            onClick={downloadBrochure}
            variant="outline"
            className="cosmic-glow-hover px-8 py-4 glassmorphism dark:glassmorphism-dark border-white/20 text-white hover:text-white hover:bg-white/10 font-semibold text-lg h-auto"
            data-testid="button-download-brochure"
          >
            Download Brochure
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
          onClick={() => scrollToSection("about")}
          data-testid="scroll-indicator"
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
          </div>
          <p className="text-sm mt-2 text-gray-300">Scroll to explore</p>
        </div>
      </div>
    </section>
  );
}
