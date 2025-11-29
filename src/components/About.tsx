import ownerPrabha from "@/assets/owner-prabha.jpg";
import ownerDass from "@/assets/owner-dass.jpg";
const About = () => {
  return <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary">
              About Us
            </h2>
            <div className="h-0.5 w-24 bg-gold mx-auto mt-4"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto items-center">
          <div className="animate-fade-in">
            <h3 className="text-2xl font-serif font-bold text-primary mb-6">
              Blessing Associates – Document Registration & Property Consultation
            </h3>
            <div className="h-0.5 w-16 bg-gold mb-6"></div>
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              Founded by <strong>M. Dass</strong>, BBA – Document Writer, and <strong>Prabha Dass</strong>, Advocate (M.A.B.L.), providing accurate and transparent documentation services focused on legal compliance, property registration, drafting, and smooth registration workflow.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              We combine legal expertise with meticulous attention to detail to ensure every 
              document is handled with the highest standards of professionalism and care.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 animate-fade-in-up">
            <div className="text-center">
              <div className="relative mb-4 mx-auto w-48 h-48">
                <div className="absolute inset-0 border-t-2 border-gold"></div>
                <img src={ownerDass} alt="Prabha Dass - Advocate" className="w-full h-full object-cover shadow-lg" />
              </div>
              <h4 className="font-serif font-bold text-xl text-primary mb-1">
                M. Dass
              </h4>
              <p className="text-sm text-muted-foreground font-medium">
                BBA – Document Writer
              </p>
            </div>

            <div className="text-center">
              <div className="relative mb-4 mx-auto w-48 h-48">
                <div className="absolute inset-0 border-t-2 border-gold"></div>
                <img src={ownerPrabha} alt="M. Dass - Document Writer" className="w-full h-full object-cover shadow-lg" />
              </div>
              <h4 className="font-serif font-bold text-xl text-primary mb-1">
                Prabha Dass
              </h4>
              <p className="text-sm text-muted-foreground font-medium">
                M.A.B.L., Advocate
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default About;