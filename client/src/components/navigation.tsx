import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useTheme } from "@/components/theme-provider";
import { useActiveSection } from "@/hooks/use-scroll";
import { Menu, Moon, Sun } from "lucide-react";

interface NavigationProps {
  onAuthToggle: (mode: "login" | "register") => void;
}

export function Navigation({ onAuthToggle }: NavigationProps) {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 64;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "features", label: "Features" },
    { id: "contact", label: "Contact" },
  ];

  const NavLink = ({ id, label }: { id: string; label: string }) => (
    <button
      onClick={() => scrollToSection(id)}
      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all cosmic-glow-hover ${
        activeSection === id 
          ? "bg-cosmic-600 text-white" 
          : "text-black dark:text-white hover:text-cosmic-300"
      }`}
      data-testid={`nav-link-${id}`}
    >
      {label}
    </button>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glassmorphism dark:glassmorphism-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cosmic-500 to-nebula-500 rounded-lg" />
            <span className="text-xl font-display font-bold text-black dark:text-white">
              GMAT Recipe
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <NavLink key={item.id} {...item} />
            ))}
            <Button
              onClick={() => onAuthToggle("login")}
              className="cosmic-glow-hover bg-cosmic-600 hover:bg-cosmic-700 text-white"
              data-testid="button-login"
            >
              Login
            </Button>
            <Button
              onClick={() => onAuthToggle("register")}
              className="cosmic-glow-hover bg-nebula-600 hover:bg-nebula-700 text-white"
              data-testid="button-register"
            >
              Register
            </Button>
          </div>

          {/* Theme Toggle */}
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="cosmic-glow-hover text-black dark:text-white"
              data-testid="button-theme-toggle"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden text-black dark:text-white"
                  data-testid="button-mobile-menu"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="glassmorphism dark:glassmorphism-dark border-none">
                <div className="flex flex-col space-y-4 mt-8">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeSection === item.id 
                          ? "bg-cosmic-600 text-white" 
                          : "text-black dark:text-white hover:text-cosmic-300"
                      }`}
                      data-testid={`mobile-nav-link-${item.id}`}
                    >
                      {item.label}
                    </button>
                  ))}
                  <Button
                    onClick={() => {
                      onAuthToggle("login");
                      setMobileMenuOpen(false);
                    }}
                    className="justify-start bg-cosmic-600 hover:bg-cosmic-700 text-white"
                    data-testid="mobile-button-login"
                  >
                    Login
                  </Button>
                  <Button
                    onClick={() => {
                      onAuthToggle("register");
                      setMobileMenuOpen(false);
                    }}
                    className="justify-start bg-nebula-600 hover:bg-nebula-700 text-white"
                    data-testid="mobile-button-register"
                  >
                    Register
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
