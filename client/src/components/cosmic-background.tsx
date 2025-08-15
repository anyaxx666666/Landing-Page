import { useTheme } from "@/components/theme-provider";

export function CosmicBackground() {
  const { theme } = useTheme();

  return (
    <div 
      className={`fixed inset-0 z-0 ${
        theme === "dark" ? "cosmic-bg" : "cosmic-bg-light"
      }`}
    >
      <div className="stars" />
      <div className="particle particle-1" />
      <div className="particle particle-2" />
      <div className="particle particle-3" />
    </div>
  );
}
