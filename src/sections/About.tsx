import { motion } from 'framer-motion';

export default function About() {
  const achievements = [
    { year: '2018', title: 'The Spark', desc: 'Ember & Oak founded as an open-hearth culinary concept.' },
    { year: '2021', title: 'First Michelin Star', desc: 'Recognized for our dedication to sustainable wood-fired craftsmanship.' },
    { year: '2025', title: 'Global Recognition', desc: 'Named among the top dining experiences for modern heritage cuisine.' },
  ];

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const fadeInUp = {
      hidden: { opacity: 0, y: 30 },
      show: { 
        opacity: 1, 
        y: 0, 
        transition: { 
          duration: 0.8, 
          ease: [0.16, 1, 0.3, 1] as const // Added 'as const' to fix the TypeScript tuple type
        } 
      }
    };

  return (
    <section className="py-24 lg:py-36 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* PART 1: ABOUT SPLIT LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center mb-32">
          {/* Left: Premium Image with Frame effect */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="lg:col-span-5 relative"
          >
            <div className="absolute -inset-4 border border-border/40 translate-x-2 translate-y-2 pointer-events-none"></div>
            <img 
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80" 
              alt="Ember and Oak dining room ambience" 
              className="w-full h-[500px] object-cover filter grayscale contrast-125"
              loading="lazy"
            />
          </motion.div>

          {/* Right: Philosophy Story */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-gold block font-medium">Our Philosophy</span>
            <h2 className="text-4xl md:text-5xl font-heading text-cream leading-tight">
              Rooted in heritage, <br />
              <span className="italic font-light">refined by fire.</span>
            </h2>
            <p className="text-secondary leading-relaxed text-base max-w-xl">
              Founded in 2018, Ember & Oak emerged from a singular vision: to strip fine dining down to its most raw, elemental form. Every dish is an exploration of flavor unlocked purely through primordial wood-fire hearth cooking techniques.
            </p>
            <p className="text-secondary/80 leading-relaxed text-sm max-w-xl">
              We partner exclusively with multi-generational local heritage farms, ensuring every ingredient tells a story of geographic identity, uncompromised craftsmanship, and culinary integrity.
            </p>
          </motion.div>
        </div>

        <hr className="border-border/40 my-24" />

        {/* PART 2: CHEF STORY TIMELINE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left: Chef Quote & Image */}
          <div className="lg:col-span-6 space-y-8">
            <span className="text-xs uppercase tracking-[0.3em] text-gold block font-medium">The Master Craftsman</span>
            <blockquote className="font-heading text-2xl md:text-3xl italic text-cream leading-relaxed border-l-2 border-gold pl-6">
              "Fire is unpredictable. It demands your complete presence. You do not master the flame; you enter a continuous dialogue with it."
            </blockquote>
            
            <div className="flex items-center gap-4">
              <div>
                <p className="text-cream font-heading text-lg tracking-wide">Chef Silas Vance</p>
                <p className="text-xs uppercase tracking-widest text-secondary/60">Executive Chef & Owner</p>
              </div>
            </div>

            <img 
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80" 
              alt="Chef Silas Vance framing an open flame dish" 
              className="w-full h-[350px] object-cover object-top filter contrast-110 opacity-90"
              loading="lazy"
            />
          </div>

          {/* Right: Clean, Minimalist Timeline */}
          <div className="lg:col-span-6 lg:pt-16">
            <h3 className="text-xs uppercase tracking-[0.2em] text-secondary/60 mb-10">Chronicle of Excellence</h3>
            
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-12 relative before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-[1px] before:bg-border"
            >
              {achievements.map((item) => (
                <motion.div key={item.year} variants={fadeInUp} className="flex gap-8 relative items-start group">
                  {/* Timeline Node */}
                  <div className="w-6 h-6 rounded-full bg-background border-2 border-gold flex items-center justify-center z-10 transition-colors group-hover:bg-gold shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-cream"></div>
                  </div>
                  
                  {/* Timeline Text */}
                  <div className="-mt-1">
                    <span className="font-heading text-gold text-xl block mb-1 font-semibold">{item.year}</span>
                    <h4 className="text-cream text-lg font-medium tracking-wide mb-2">{item.title}</h4>
                    <p className="text-secondary/80 text-sm max-w-md leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}