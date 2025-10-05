import React from "react";
import { Card, CardContent } from "./ui/card"; // adjust path to your Card component
import { Brain, TrendingUp, Calculator, Zap } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: Calculator,
      title: "AI Tax Strategy",
      description:
        "Leverage machine learning to identify tax-saving opportunities and optimize your returns automatically.",
      badge: "Smart",
    },
    {
      icon: TrendingUp,
      title: "Smart Investing",
      description:
        "AI-powered portfolio management that adapts to market conditions and your risk preferences in real-time.",
      badge: "Adaptive",
    },
    {
      icon: Brain,
      title: "Retirement Goals",
      description:
        "Intelligent retirement planning that evolves with your life changes and market dynamics.",
      badge: "Predictive",
    },
    {
      icon: Zap,
      title: "Budget Automation",
      description:
        "Automated expense tracking and smart budget adjustments powered by AI spending analysis.",
      badge: "Automated",
    },
  ];

  return (
    <section
      id="services"
      className="py-12 sm:py-20 bg-background relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-100 dark:bg-emerald-900/20 rounded-full mix-blend-multiply filter blur-xl opacity-70" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-100 dark:bg-blue-900/20 rounded-full mix-blend-multiply filter blur-xl opacity-70" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6">
            <Brain className="w-4 h-4 text-emerald" />
            <span className="text-sm font-medium text-foreground">
              AI-Powered Services
            </span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
            Smart Financial Services
            <span className="ai-text-gradient block mt-2">Powered by AI</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Experience the next generation of financial planning with our
            AI-driven services that learn, adapt, and optimize your financial
            strategy 24/7.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group glass-card border-0 hover:scale-105 transition-all duration-500 hover:shadow-2xl relative overflow-hidden"
            >
              <CardContent className="p-6 sm:p-8 text-center relative z-10">
                {/* Badge */}
                <div className="absolute -top-2 -right-2">
                  <div className="glass-card px-2 py-1 sm:px-3 rounded-full">
                    <span className="text-xs font-semibold ai-text-gradient">
                      {service.badge}
                    </span>
                  </div>
                </div>

                {/* Icon */}
                <div className="mb-4 sm:mb-6 inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-2xl ai-gradient group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <service.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2 sm:mb-3 group-hover:text-emerald transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Hover background effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-emerald-900/10 dark:to-blue-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 rounded-xl" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Ready to experience AI-powered financial planning?
          </p>
          <button className="glass-card px-8 py-3 rounded-full hover:scale-105 transition-all duration-300 font-medium text-foreground hover:shadow-lg">
            Explore All Services →
          </button>
        </div>
      </div>
    </section>
  );
}
