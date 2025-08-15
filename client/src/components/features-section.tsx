import { BookOpen, Users, BarChart3 } from "lucide-react";

export function FeaturesSection() {
  const mainFeatures = [
    {
      icon: BookOpen,
      title: "Adaptive Learning",
      description: "AI-powered system that adapts to your learning pace and identifies areas for improvement"
    },
    {
      icon: Users,
      title: "Expert Tutoring", 
      description: "One-on-one sessions with experienced GMAT instructors who understand your goals"
    },
    {
      icon: BarChart3,
      title: "Progress Analytics",
      description: "Comprehensive tracking and insights to monitor your improvement journey"
    }
  ];

  const additionalFeatures = [
    { emoji: "🚀", title: "Quick Start", description: "Get started in minutes" },
    { emoji: "⭐", title: "Premium Content", description: "Access exclusive materials" },
    { emoji: "🎯", title: "Target Focused", description: "Achieve your dream score" },
    { emoji: "🌟", title: "Success Guarantee", description: "Score improvement promise" }
  ];

  return (
    <section id="features" className="relative section-min-height py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-display font-bold mb-6 cosmic-glow text-black dark:text-white">
            Cosmic Features
          </h2>
          <p className="text-xl text-black dark:text-gray-300 max-w-3xl mx-auto">
            Discover the tools and resources that will propel your GMAT score to stellar heights
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {mainFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="glassmorphism dark:glassmorphism-dark p-8 rounded-2xl cosmic-glow-hover animate-float"
                style={{ animationDelay: `${index * 0.5}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-cosmic-500 to-cosmic-600 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-display font-bold mb-4 text-center text-black dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-black dark:text-gray-300 text-center">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {additionalFeatures.map((feature, index) => (
            <div 
              key={index}
              className="glassmorphism dark:glassmorphism-dark p-6 rounded-xl text-center cosmic-glow-hover"
            >
              <div className="text-2xl mb-2">{feature.emoji}</div>
              <h4 className="font-semibold mb-2 text-black dark:text-white">
                {feature.title}
              </h4>
              <p className="text-sm text-black dark:text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
