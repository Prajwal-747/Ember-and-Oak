import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Eleanor Vance",
      role: "Culinary Critic, The Times",
      quote: "A masterclass in primordial cooking. Ember & Oak strips away the pretension of fine dining and replaces it with raw, undeniable craftsmanship.",
      rating: 5,
    },
    {
      name: "Marcus Sterling",
      role: "Private Gastronomy Club",
      quote: "The hearth-smoked turbot is a revelation. The atmosphere manages to feel entirely exclusive yet intimately welcoming. A flawless evening.",
      rating: 5,
    },
    {
      name: "Sophia Laurent",
      role: "Sommelier Magazine",
      quote: "Beyond the extraordinary menu, the wine pairings are curated with a rare brilliance. Silas Vance has created a sanctuary for the senses.",
      rating: 5,
    }
  ];

  return (
    <section className="py-24 lg:py-36 bg-card border-t border-border/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="text-center mb-20 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-gold block font-medium">Guest Perspectives</span>
          <h2 className="text-4xl md:text-5xl font-heading text-cream">The Critique</h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="bg-background border border-border/50 p-8 lg:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="font-heading text-lg text-cream leading-relaxed mb-8 italic">
                  "{review.quote}"
                </blockquote>
              </div>
              
              <div className="border-t border-border/40 pt-6">
                <p className="text-cream font-medium tracking-wide text-sm">{review.name}</p>
                <p className="text-xs uppercase tracking-[0.15em] text-secondary/60 mt-1">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}