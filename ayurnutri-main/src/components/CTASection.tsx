import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-primary">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8 text-white">
          <h2 className="text-3xl md:text-5xl font-bold">
            Ready to Transform Your Practice?
          </h2>
          <p className="text-xl text-white/90 leading-relaxed">
            Join hundreds of Ayurvedic practitioners who are already using AyurNutri Pro 
            to deliver better patient outcomes and grow their practice.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 py-8">
            <div className="flex items-center justify-center gap-3">
              <CheckCircle className="h-6 w-6 text-white" />
              <span className="text-lg">30-Day Free Trial</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <CheckCircle className="h-6 w-6 text-white" />
              <span className="text-lg">No Setup Fees</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <CheckCircle className="h-6 w-6 text-white" />
              <span className="text-lg">Cancel Anytime</span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg px-8 py-6 bg-white text-foreground hover:bg-white/90 shadow-warm"
              asChild
            >
              <Link to="/auth">
                Start Your Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-6 border-white text-white hover:bg-white/10"
              asChild
            >
              <Link to="/auth">
                Schedule Demo
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;