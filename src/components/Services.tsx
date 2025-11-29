const Services = () => {
  const services = [
    "Sale Deed, Gift Deed, Settlement, Lease & Mortgage",
    "MOD (Memorandum of Deposit of Title Deed)",
    "Encumbrance Certificate (EC), Patta, Chitta, Guideline Value Support",
    "Drafting: Agreement, Indemnity Bond, Rectification Deed, Partition Deed, Trust Deed, Partnership Deed",
    "Joint Venture, Settlement, Will, Marriage Registration",
    "Token Booking & Online Slot Assistance",
    "Sub-Registrar Office Coordination",
    "Document Verification & Certified Copies",
  ];

  return (
    <section id="services" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary">
              Services We Provide
            </h2>
            <div className="h-0.5 w-24 bg-gold mx-auto mt-4"></div>
          </div>
          <p className="text-xl text-muted-foreground mt-6 font-serif italic">
            அனைத்து வகையான பத்திரங்களும் தயார் செய்து தரப்படும் & லீகல் ஒப்பீனியன்
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-background p-8 border-t-2 border-gold hover:shadow-lg transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-2 h-2 bg-gold mt-2"></div>
                <p className="text-base text-foreground leading-relaxed">{service}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
