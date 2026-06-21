import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

type FAQItem = {
  question: string;
  answer: string;
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "What is the dress code protocol?",
      answer: "We observe a smart elegant dress code. We kindly request that guests avoid athletic wear, beach attire, and open-toed shoes for gentlemen."
    },
    {
      question: "Can you accommodate severe dietary allergies?",
      answer: "Yes. Our culinary team can adapt paths for gluten-free, vegan, and specific allergen requests. Please note your requirements in detail when executing your reservation request."
    },
    {
      question: "Do you offer private events or full buyouts?",
      answer: "Ember & Oak features a private dining room accommodating up to 24 guests. Full restaurant buyouts for up to 85 guests can be arranged via our concierge email desk."
    },
    {
      question: "What is your cancellation policy?",
      answer: "Because our menus rely heavily on daily farm-sourced allocations, we require cancellation updates at least 48 hours prior to your scheduled dining time."
    }
  ];

  return (
    <section className="py-24 lg:py-36 bg-card border-t border-border/40">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        
        <div className="text-center mb-20 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-gold block font-medium">Inquiries</span>
          <h2 className="text-4xl md:text-5xl font-heading text-cream">Essential Details</h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4"></div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="border-b border-border/40 pb-4">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center py-4 text-left text-cream focus:outline-none group"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-lg md:text-xl tracking-wide group-hover:text-gold transition-colors duration-300">
                    {faq.question}
                  </span>
                  <ChevronDown 
                    className={`w-5 h-5 text-gold transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
                  />
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-secondary/80 text-sm leading-relaxed pb-4 max-w-2xl">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}