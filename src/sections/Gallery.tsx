import { motion } from 'framer-motion';

export default function Gallery() {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=600&q=80",
      alt: "Pouring premium red wine",
      span: "md:col-span-2 h-[350px]"
    },
    {
      url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
      alt: "Chef plating a dish close up",
      span: "md:col-span-1 h-[350px]"
    },
    {
      url: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80",
      alt: "Cocktail mixology at the oak bar",
      span: "md:col-span-1 h-[350px]"
    },
    {
      url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
      alt: "Gourmet hearth-cooked dish presentation",
      span: "md:col-span-1 h-[350px]"
    },
    {
      url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=600&q=80",
      alt: "The main dining room ambience",
      span: "md:col-span-1 h-[350px]"
    },
    {
      // New 6th Image to perfectly square off the bottom row
      url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
      alt: "Open wood fire hearth embers",
      span: "md:col-span-3 h-[400px]" // Creates a dramatic, full-width cinematic anchor at the bottom
    }
  ];

  return (
    <section id="gallery" className="py-24 lg:py-36 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="mb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-gold block font-medium mb-3">Visual Narrative</span>
          <h2 className="text-4xl md:text-5xl font-heading text-cream">Atmosphere & Artistry</h2>
        </div>

        {/* Unified standard CSS grid track layout to guarantee no alignment gaps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={`relative overflow-hidden border border-border/10 group ${img.span} w-full`}
            >
              <div className="absolute inset-0 bg-background/10 transition-colors duration-500 z-10" />
              <img 
                src={img.url} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}