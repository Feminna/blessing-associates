import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const response = await fetch("https://formspree.io/f/mzzlndrv", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      toast.success("Your message has been sent successfully!");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } else {
      toast.error("Failed to send. Please try again.");
    }
  } catch (error) {
    toast.error("Something went wrong!");
  }
};


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary">
              Contact Us
            </h2>
            <div className="h-0.5 w-24 bg-gold mx-auto mt-4"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
          <div className="animate-fade-in">
            <h3 className="text-2xl font-serif font-bold text-primary mb-6">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="border-border focus:border-gold"
                />
              </div>
              <div>
                <Input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="border-border focus:border-gold"
                />
              </div>
              <div>
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="border-border focus:border-gold"
                />
              </div>
              <div>
                <Textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="border-border focus:border-gold resize-none"
                />
              </div>
              <div className="flex flex-col md:flex-row gap-4 pt-2">
                
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center bg-primary text-white py-6 rounded-md font-medium hover:bg-primary/90 transition"
                >
                  Send Message
                </button>


                <a
                  href="https://wa.me/918526555533"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white text-center py-6 rounded-md font-medium hover:bg-green-700 transition"
                >
                  {/* WhatsApp Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    fill="currentColor"
                    className="w-5 h-5"
                  >
                    <path d="M16 .007C7.163.007.007 7.163.007 16c0 2.82.733 5.457 2.02 7.74L0 32l8.52-2a15.91 15.91 0 0 0 7.48 1.875h.007c8.837 0 15.993-7.156 15.993-15.993C32 7.163 24.844.007 16 .007zm9.42 22.595c-.398 1.12-2.32 2.06-3.185 2.18-.815.12-1.873.173-3.02-.187-.695-.22-1.592-.518-2.745-1.01-4.833-2.09-7.97-6.95-8.21-7.27-.24-.32-1.96-2.6-1.96-4.96 0-2.36 1.235-3.52 1.673-4 .438-.48.955-.6 1.28-.6.32 0 .64.003.92.017.3.014.69-.11 1.082.827.398.953 1.348 3.3 1.47 3.54.12.24.2.52.04.84-.16.32-.24.52-.48.8-.24.28-.5.62-.72.83-.24.24-.48.5-.2.98.28.48 1.24 2.04 2.66 3.3 1.83 1.63 3.36 2.14 3.84 2.38.48.24.76.2 1.04-.12.28-.32 1.2-1.4 1.52-1.88.32-.48.64-.4 1.08-.24.44.16 2.78 1.31 3.26 1.55.48.24.8.36.92.56.12.2.12 1.16-.28 2.28z" />
                  </svg>

                  Chat With Us
                </a>

              </div>


            </form>
          </div>

          <div className="animate-fade-in-up">
            <h3 className="text-2xl font-serif font-bold text-primary mb-6">
              Direct Contact

            </h3>
            <div className="space-y-8 mb-8">
              <div>
                <h4 className="font-serif font-bold text-xl text-primary mb-4">
                  Blessing Associates
                </h4>
                <p className="text-muted-foreground mb-2">Prabha Dass, Advocate</p>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-gold flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-primary mb-2">Main Phone</p>
                  <a
                    href="tel:8526555533"
                    className="text-lg font-bold text-primary hover:text-gold transition-colors block mb-1"
                  >
                    85265 55533
                  </a>
                  <div className="text-sm text-muted-foreground space-y-1 mt-3">
                    <p>Thiruporur: 85265 55533</p>
                    <p>Kelambakkam: 85265 55522</p>
                    <p>Navalur: 85265 55588</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-gold flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-primary mb-2">Main Office</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    No. 6, First Floor, South Mada Street (Near Kulam),
                    Thiruporur 603 110.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1009.6985660353267!2d80.1879708!3d12.7240622!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525152d722c699%3A0xcdf548bac444ba07!2sBLESSING%20Documentation%20Center!5e1!3m2!1sen!2sin!4v1764452774134!5m2!1sen!2sin"
    width="100%"
    height="300"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    className="border-t-2 border-gold"
  />

  {/* REMOVE THE EXTRA LINK BELOW SO YOU ONLY HAVE THE GOOGLE ONE */}
</div>



          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
