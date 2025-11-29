import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import heroImage from "@/assets/hero-office.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative pt-24 pb-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/90 to-background/80 z-10"></div>
        <img
          src={heroImage}
          alt="Professional Office"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-3xl pt-20 pb-16 animate-fade-in">
          <div className="inline-block mb-6 border-t-2 border-gold pt-4">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary leading-tight mb-4">
              Blessing Associates
            </h1>
            <div className="h-0.5 w-20 bg-gold"></div>
          </div>
          
          <p className="text-2xl font-serif text-primary mb-6">
            Document Registration & Property Consultation
          </p>
          
          <p className="text-lg text-foreground/80 leading-relaxed mb-8 max-w-2xl">
            Premium legal documentation services handled by qualified professionals with 
            accuracy, transparency, and trust.
          </p>

          <div className="flex items-center gap-3 mb-10 p-6 bg-gold-subtle/30 backdrop-blur-sm border-l-4 border-gold">
            <Phone className="h-6 w-6 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground font-medium">Main Contact</p>
              <a href="tel:8526555533" className="text-3xl font-bold text-primary hover:text-gold transition-colors">
                85265 55533
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={() => scrollToSection("services")}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base font-medium"
            >
              Our Services
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-base font-medium"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
