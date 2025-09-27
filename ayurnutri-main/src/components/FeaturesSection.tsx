import { Card, CardContent } from "@/components/ui/card";
import { Users, Brain, BarChart, Calendar, Zap, Shield } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Users,
      title: "Patient Management",
      description: "Complete patient profiles with dosha analysis, health history, and personalized tracking.",
      color: "bg-sage-light text-sage"
    },
    {
      icon: Brain,
      title: "AI-Powered Dosha Analysis",
      description: "Advanced algorithms determine Vata, Pitta, and Kapha constitutions for personalized care.",
      color: "bg-saffron-light text-saffron"
    },
    {
      icon: BarChart,
      title: "Nutrient Analysis",
      description: "Comprehensive nutritional breakdown aligned with Ayurvedic principles and seasonal foods.",
      color: "bg-terracotta-light text-terracotta"
    },
    {
      icon: Calendar,
      title: "Seasonal Diet Planning",
      description: "Create diet plans that align with natural cycles and individual constitution needs.",
      color: "bg-earth-light text-earth"
    },
    {
      icon: Zap,
      title: "Six Taste Balance",
      description: "Ensure proper balance of sweet, sour, salty, pungent, bitter, and astringent tastes.",
      color: "bg-sage-light text-sage"
    },
    {
      icon: Shield,
      title: "HIPAA Compliant",
      description: "Enterprise-grade security ensuring complete privacy and compliance for your practice.",
      color: "bg-saffron-light text-saffron"
    }
  ];

  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Everything You Need for 
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              Holistic Practice Management
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Streamline your Ayurvedic practice with tools designed specifically for constitutional assessment, 
            seasonal nutrition planning, and personalized patient care.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-warm transition-all duration-300 border-border">
              <CardContent className="p-8 space-y-4">
                <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;