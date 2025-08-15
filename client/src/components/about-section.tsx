import { CheckCircle } from "lucide-react";

export function AboutSection() {
  const features = [
    "Personalized learning paths",
    "Expert tutoring support", 
    "Comprehensive practice materials"
  ];

  const whyChooseItems = [
    {
      icon: "💡",
      title: "Expert Methodology",
      description: "Proven strategies developed by GMAT experts"
    },
    {
      icon: "⚡",
      title: "Rapid Results", 
      description: "Average score improvement of 150+ points"
    }
  ];

  return (
    <section id="about" className="relative section-min-height flex items-center py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-display font-bold mb-6 cosmic-glow text-black dark:text-white">
            About GMAT Recipe
          </h2>
          <p className="text-xl text-black dark:text-gray-300 max-w-3xl mx-auto">
            We're pioneers in transforming GMAT preparation through innovative learning methodologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="glassmorphism dark:glassmorphism-dark p-8 rounded-2xl cosmic-glow-hover">
            <h3 className="text-2xl font-display font-bold mb-4 text-black dark:text-white">
              Our Mission
            </h3>
            <p className="text-black dark:text-gray-300 mb-6">
              To revolutionize GMAT preparation by combining cutting-edge educational technology with personalized learning experiences that adapt to each student's unique needs.
            </p>
            <ul className="space-y-3">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-cosmic-500 flex-shrink-0" />
                  <span className="text-black dark:text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glassmorphism dark:glassmorphism-dark p-8 rounded-2xl cosmic-glow-hover">
            <h3 className="text-2xl font-display font-bold mb-4 text-black dark:text-white">
              Why Choose Us
            </h3>
            <div className="space-y-6">
              {whyChooseItems.map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="text-3xl">{item.icon}</div>
                  <div>
                    <h4 className="font-semibold mb-2 text-black dark:text-white">
                      {item.title}
                    </h4>
                    <p className="text-black dark:text-gray-300 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
