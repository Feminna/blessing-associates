import { useState } from "react";
import { X } from "lucide-react";
import officeThiruporur from "@/assets/office-thiruporur.jpg";
import officeKelambakkam from "@/assets/office-kelambakkam.jpg";
import officeNavalur from "@/assets/office-navalur.jpg";
import ownerPrabha from "@/assets/owner-prabha.jpg";
import ownerDass from "@/assets/owner-dass.jpg";
import heroImage from "@/assets/hero-office.jpg";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: officeThiruporur, alt: "Thiruporur Office" },
    { src: officeKelambakkam, alt: "Kelambakkam Office" },
    { src: officeNavalur, alt: "Navalur Office" },
    { src: ownerPrabha, alt: "Prabha Dass - Advocate" },
    { src: ownerDass, alt: "M. Dass - Document Writer" },
    { src: heroImage, alt: "Office Interior" },
  ];

  return (
    <>
      <section id="gallery" className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary">
                Gallery
              </h2>
              <div className="h-0.5 w-24 bg-gold mx-auto mt-4"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {images.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden cursor-pointer group bg-background border-t-2 border-gold animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setSelectedImage(image.src)}
              >
                <div className="aspect-[4/3]">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gold transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="h-8 w-8" />
          </button>
          <img
            src={selectedImage}
            alt="Gallery Image"
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}
    </>
  );
};

export default Gallery;
