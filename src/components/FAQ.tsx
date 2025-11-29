import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";


const faqs = [
  {
    question: "What documents are required for property registration?",
    answer: "You'll need the sale deed, property tax receipts, ID proofs of both parties, passport-size photos, EC (Encumbrance Certificate), Patta, and Chitta. Our team will provide you with a complete checklist based on your specific case."
  },
  {
    question: "How long does document registration take?",
    answer: "The registration process typically takes 2-5 business days depending on the type of document and government processing times. We assist with token booking and online slot assistance for faster processing."
  },
  {
    question: "Which Sub-Registrar offices do you cover?",
    answer: "We have branches near Thiruporur SRO, Kelambakkam Sub-Registrar Office, and Navalur Sub-Registrar Office. We provide complete coordination with these offices for all your registration needs."
  },
  {
    question: "Do you assist with EC, Patta, and Chitta?",
    answer: "Yes, we provide complete support for obtaining Encumbrance Certificate (EC), Patta, Chitta, and Guideline Value documents. Our team handles all government coordination on your behalf."
  },
  {
    question: "What types of deeds do you handle?",
    answer: "We handle Sale Deed, Gift Deed, Settlement Deed, Lease, Mortgage, and all related property documentation. Our advocate provides professional drafting services for all legal documents."
  },
  {
    question: "Do you provide drafting services?",
    answer: "Yes, we provide professional drafting of Agreements, Indemnity Bonds, and all types of Legal Documentation. All drafts are prepared by our experienced advocate."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our services
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-lg px-6 shadow-card border border-border/50 overflow-hidden"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5 text-lg font-semibold font-sans text-foreground">
  {faq.question}
</AccordionTrigger>


                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;

