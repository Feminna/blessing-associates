import advocateBadge from "@/assets/advocate-badge.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-primary-foreground py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={advocateBadge} alt="Advocate Badge" className="h-12 w-12" />
              <span className="text-xl font-serif font-bold">
                Blessing Associates
              </span>
            </div>
            <p className="text-sm text-primary-foreground/80 italic">
              அனைத்து வகையான பத்திரங்களும் தயார் செய்து தரப்படும் & லீகல் ஒப்பீனியன்
            </p>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4 border-b border-gold pb-2">
              Locations
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Thiruporur
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Kelambakkam
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Navalur (OMR)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4 border-b border-gold pb-2">
              Contact
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="text-primary-foreground/80">
                Main: 85265 55533
              </li>
              <li className="text-primary-foreground/80">
                Kelambakkam: 85265 55522
              </li>
              <li className="text-primary-foreground/80">
                Navalur: 85265 55588
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4 border-b border-gold pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gold pt-8 text-center">
          <p className="text-[15px] text-muted-foreground mt-2 tracking-wide">
            © Blessing Associates • Built with care by Feminna
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
