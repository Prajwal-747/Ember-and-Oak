import { motion } from 'framer-motion';

export default function FeaturedAndExperience() {
  const dishes = [
    {
      name: "Hearth-Smoked Lobster Tail",
      desc: "Atlantic lobster basted in kelp butter, smoked over applewood embers, sea fennel.",
      price: "$62",
      img: "https://images.unsplash.com/photo-1559715745-e1b33a271c8f?auto=format&fit=crop&q=80"
    },
    {
      name: "A5 Miyazaki Wagyu",
      desc: "Flash-seared over white charcoal, volcanic salt, aged black garlic purée.",
      price: "$120",
      img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80"
    },
    {
      name: "Truffle & Charcoal Gnocchi",
      desc: "Hand-rolled potato gnocchi, black winter truffle mist, aged parmigiano cream.",
      price: "$46",
      img: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&q=80"
    }
  ];

  return (
    <>
      {/* FEATURED DISHES SECTION */}
      <section className="py-24 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="mb-20">
            <span className="text-xs uppercase tracking-[0.3em] text-gold block font-medium mb-3">Chef's Selection</span>
            <h2 className="text-4xl md:text-5xl font-heading text-cream">Signature Creations</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {dishes.map((dish, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between"
              >
                <div className="overflow-hidden mb-6 relative border border-border/10">
                  <img 
                    src={dish.img} 
                    alt={dish.name} 
                    className="w-full h-[400px] object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale-[20%] contrast-110"
                    loading="lazy"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-baseline gap-4 mb-3">
                    <h3 className="font-heading text-2xl text-cream group-hover:text-gold transition-colors duration-300">{dish.name}</h3>
                    <span className="font-heading text-gold text-lg shrink-0">{dish.price}</span>
                  </div>
                  <p className="text-secondary/75 text-sm leading-relaxed">{dish.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* AMBIENCE/EXPERIENCE SECTION */}
      <section className="relative h-[70vh] w-full flex items-center justify-start overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80')" }}
        >
          <div className="absolute inset-0 bg-background/60 backdrop-blur-[1px]"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="bg-card/90 border border-border p-8 md:p-12 max-w-lg backdrop-blur-md"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-gold block font-medium mb-4">The Atmosphere</span>
            <h3 className="text-3xl font-heading text-cream leading-snug mb-6">
              Candlelit evenings.<br />Live piano.<br />Private dining.
            </h3>
            <p className="text-secondary/80 text-sm leading-relaxed">
              Every detail is deliberately calibrated to heighten sensory awareness. From the low hum of acoustic melodies to the warmth radiating from our stone hearth, Ember & Oak provides a sanctuary away from the noise of modern life.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}