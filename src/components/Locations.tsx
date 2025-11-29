import { useState } from "react";
import { MapPin, Phone, ChevronDown } from "lucide-react";
import officeThiruporur from "@/assets/office-thiruporur.jpg";
import officeKelambakkam from "@/assets/office-kelambakkam.jpg";
import officeNavalur from "@/assets/office-navalur.jpg";

const Locations = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const locations = [
    {
      title: "Thiruporur",
      address: "No. 6, First Floor, South Mada Street (Near Kulam), Thiruporur 603 110.",
      nearby: "Near Thiruporur SRO",
      phone: "85265 55533",
      mapUrl: "https://goo.gl/maps/wac58TrsQzBf3FKL6",
      image: officeThiruporur,
    },
    {
      title: "Kelambakkam",
      address: "No. 3/429, First Floor, Kangaiamman Koil Street, Kelambakkam 603 103.",
      nearby: "Near Kelambakkam Sub Registrar office",
      phone: "85265 55522",
      mapUrl: "https://www.google.com/maps/place/?q=place_id:ChIJGU9atNFRUjoRU4hyR9MgJSA",

      image: officeKelambakkam,
    },
    {
      title: "Navalur (OMR)",
      address: "Plot No. 306, Shop No. 1 (Back side), Ram Nagar, Near EB Office, Opp. Chennai Cars Care, Thazhambur Main Road, Navalur (OMR) 600 130.",
      nearby: "Near Navalur SRO",
      phone: "85265 55588",
      mapUrl: "https://www.google.com/maps/place/?q=place_id:ChIJreXQVRVbUjoRaEQ_xNZannU",

      image: officeNavalur,
    },
  ];

  const toggleCard = (index: number) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <section id="locations" className="py-24 bg-navy text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl font-serif font-bold">
              Our Locations
            </h2>
            <div className="h-0.5 w-24 bg-gold mx-auto mt-4"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {locations.map((location, index) => (
            <div
              key={index}
              className="bg-background text-foreground border-t-2 border-gold overflow-hidden hover:shadow-xl transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={location.image}
                  alt={`${location.title} Office`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                  {location.title}
                </h3>
                <div className="h-0.5 w-12 bg-gold mb-4"></div>

                <button
                  onClick={() => toggleCard(index)}
                  className="w-full flex items-center justify-between text-left group mb-4"
                >
                  <span className="text-sm font-medium text-muted-foreground">
                    {expandedCard === index ? "Hide Details" : "View Details"}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-gold transition-transform duration-300 ${
                      expandedCard === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    expandedCard === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="space-y-4 pb-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-gold flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-foreground leading-relaxed mb-1">
                          {location.address}
                        </p>
                        <p className="text-sm text-muted-foreground italic">
                          {location.nearby}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-gold" />
                      <a
                        href={`tel:${location.phone.replace(/\s/g, "")}`}
                        className="text-lg font-bold text-primary hover:text-gold transition-colors"
                      >
                        {location.phone}
                      </a>
                    </div>

                    <a
                      href={location.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 text-sm font-medium text-gold hover:underline"
                    >
                      View on Google Maps →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Locations;
