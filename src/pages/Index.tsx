import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import FAQ from "@/components/FAQ";
import About from "@/components/About";
import Locations from "@/components/Locations";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Locations />
      <Gallery />
      <Contact />
      <FAQ />
      <a
          href="https://wa.me/918526555533"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition z-50 flex items-center justify-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            fill="currentColor"
            className="w-6 h-6"
          >
            <path d="M16 .007C7.163.007.007 7.163.007 16c0 2.82.733 5.457 2.02 7.74L0 32l8.52-2a15.91 15.91 0 0 0 7.48 1.875h.007c8.837 0 15.993-7.156 15.993-15.993C32 7.163 24.844.007 16 .007zm9.42 22.595c-.398 1.12-2.32 2.06-3.185 2.18-.815.12-1.873.173-3.02-.187-.695-.22-1.592-.518-2.745-1.01-4.833-2.09-7.97-6.95-8.21-7.27-.24-.32-1.96-2.6-1.96-4.96 0-2.36 1.235-3.52 1.673-4 .438-.48.955-.6 1.28-.6.32 0 .64.003.92.017.3.014.69-.11 1.082.827.398.953 1.348 3.3 1.47 3.54.12.24.2.52.04.84-.16.32-.24.52-.48.8-.24.28-.5.62-.72.83-.24.24-.48.5-.2.98.28.48 1.24 2.04 2.66 3.3 1.83 1.63 3.36 2.14 3.84 2.38.48.24.76.2 1.04-.12.28-.32 1.2-1.4 1.52-1.88.32-.48.64-.4 1.08-.24.44.16 2.78 1.31 3.26 1.55.48.24.8.36.92.56.12.2.12 1.16-.28 2.28z" />
          </svg>
        </a>


      <Footer />
    </div>
  );
};

export default Index;
