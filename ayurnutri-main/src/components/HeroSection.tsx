import { Button } from "@/components/ui/button";
import { ArrowRight, Users, BarChart3, Leaf } from "lucide-react";
import heroImage from "@/assets/hero-ayurveda.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-earth">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
              Transform Your
              <span className="block bg-gradient-primary bg-clip-text text-transparent">
                Ayurvedic Practice
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              Complete practice management and nutrient analysis software designed specifically 
              for Ayurvedic dietitians. Blend ancient wisdom with modern technology.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-warm text-lg px-8 py-6">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 border-border hover:bg-secondary">
              Watch Demo
            </Button>
          </div>
          
          <div className="grid grid-cols-3 gap-6 pt-8">
            <div className="text-center space-y-2">
              <div className="flex justify-center">
                <div className="p-3 rounded-full bg-sage-light">
                  <Users className="h-6 w-6 text-sage" />
                </div>
              </div>
              <p className="text-2xl font-semibold text-foreground">500+</p>
              <p className="text-sm text-muted-foreground">Practitioners</p>
            </div>
            <div className="text-center space-y-2">
              <div className="flex justify-center">
                <div className="p-3 rounded-full bg-terracotta-light">
                  <BarChart3 className="h-6 w-6 text-terracotta" />
                </div>
              </div>
              <p className="text-2xl font-semibold text-foreground">10K+</p>
              <p className="text-sm text-muted-foreground">Diet Plans</p>
            </div>
            <div className="text-center space-y-2">
              <div className="flex justify-center">
                <div className="p-3 rounded-full bg-saffron-light">
                  <Leaf className="h-6 w-6 text-saffron" />
                </div>
              </div>
              <p className="text-2xl font-semibold text-foreground">98%</p>
              <p className="text-sm text-muted-foreground">Satisfaction</p>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="rounded-2xl overflow-hidden shadow-natural">
            <img 
              src={heroImage} 
              alt="Ayurvedic nutrition software interface with traditional herbs and spices"
              className="w-full h-auto"
            />
          </div>
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-primary rounded-full blur-xl opacity-60"></div>
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-secondary rounded-full blur-xl opacity-40"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;