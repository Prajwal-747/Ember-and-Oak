import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type MenuItem = {
  name: string;
  description: string;
  price: string;
  image: string;
};

type MenuData = {
  [key: string]: MenuItem[];
};

export default function MenuPreview() {
  const [activeTab, setActiveTab] = useState<'starters' | 'mains' | 'desserts' | 'wine'>('starters');

  const menuData: MenuData = {
    starters: [
      { 
        name: "Heirloom Tomato & Smoked Lard", 
        description: "Charred oak-fired tomatoes, house-cured heritage lard, wild basil oil.", 
        price: "$24", 
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&h=300&q=80" 
      },
      { 
        name: "Wood-Fired Bone Marrow", 
        description: "Smoked sea salt, pickled chanterelles, sourdough crisp.", 
        price: "$28", 
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&h=300&q=80" 
      },
      { 
        name: "Hand-Dived Scallops", 
        description: "Embers-roasted, hazelnut brown butter, coastal sea greens.", 
        price: "$32", 
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=300&h=300&q=80" 
      }
    ],
    mains: [
      { 
        name: "45-Day Dry Aged Ribeye", 
        description: "Cooked over cherry wood, charred leaks, bone marrow jus.", 
        price: "$68", 
        image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=300&h=300&q=80" 
      },
      { 
        name: "Line-Caught Wild Turbot", 
        description: "Smoked on the bone, white asparagus, wild garlic emulsion.", 
        price: "$54", 
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=300&h=300&q=80" 
      },
      { 
        name: "Hearth-Roasted Duck Breast", 
        description: "Fermented plum glaze, parsnip purée, coal-roasted chicory.", 
        price: "$48", 
        image: "https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&w=300&h=300&q=80" 
      }
    ],
    desserts: [
      { 
        name: "Smoked Birch Sap Tart", 
        description: "Charcoal pastry, salt-cured caramel, cultured cream ice cream.", 
        price: "$18", 
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=300&h=300&q=80" 
      },
      { 
        name: "Oak-Aged Chocolate Ganache", 
        description: "Single-origin cacao, single-malt whiskey mist, sea salt.", 
        price: "$20", 
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=300&h=300&q=80" 
      },
      { 
        name: "Roasted Orchard Pear", 
        description: "Wild honey glaze, thyme infusion, frozen buttermilk crisp.", 
        price: "$16", 
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=300&h=300&q=80" 
      }
    ],
    wine: [
      { 
        name: "Reserva Cabernet Sauvignon", 
        description: "Napa Valley, 2018. Bold oak, dark currant notes.", 
        price: "$28 / gl", 
        image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=300&h=300&q=80" 
      },
      { 
        name: "Grand Cru Chardonnay", 
        description: "Burgundy, 2020. Crisp minerality, subtle buttery finish.", 
        price: "$32 / gl", 
        image: "https://images.unsplash.com/photo-1569919659476-f0852f6834b7?auto=format&fit=crop&w=300&h=300&q=80" 
      },
      { 
        name: "Vintage Brut Champagne", 
        description: "Épernay, 2015. Delicate bubbles, brioche aromatics.", 
        price: "$38 / gl", 
        image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=300&h=300&q=80" 
      }
    ]
  };

  const tabs = [
    { id: 'starters', label: 'Starters' },
    { id: 'mains', label: 'Main Course' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'wine', label: 'Wine Pairings' }
  ];

  return (
    <section className="py-16 lg:py-24 bg-card border-y border-border/40 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Header - Reduced padding below */}
        <div className="text-center mb-10 space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] text-gold block font-medium">The Culinary Collection</span>
          <h2 className="text-3xl md:text-4xl font-heading text-cream">Menu Preview</h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-3"></div>
        </div>

        {/* Navigation Tabs - Pulled closer to content */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12 border-b border-border/40 pb-3 max-w-full">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className="relative pb-3 text-xs uppercase tracking-[0.2em] font-medium transition-colors focus:outline-none cursor-pointer whitespace-nowrap"
              style={{ color: activeTab === tab.id ? 'var(--color-cream)' : 'var(--color-secondary)' }}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeMenuLine"
                  className="absolute bottom-0 left-0 right-0 h-[1px] bg-gold"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Menu Items Grid - Tightened grid gaps and card row heights */}
        <div className="min-h-[300px] w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-8 w-full"
            >
              {menuData[activeTab].map((item, index) => (
                <div key={index} className="group flex gap-4 items-center border-b border-border/10 pb-4 w-full min-w-0">
                  {/* Image wrapper sizes adjusted for streamlined flow */}
                  <div className="w-14 h-14 md:w-20 md:h-20 bg-background border border-border/40 overflow-hidden shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-500 ease-out scale-100 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline gap-2 mb-1">
                      <h3 className="font-heading text-base md:text-lg text-cream tracking-wide group-hover:text-gold transition-colors duration-300 truncate">
                        {item.name}
                      </h3>
                      <span className="text-xs font-heading text-gold whitespace-nowrap">{item.price}</span>
                    </div>
                    <p className="text-secondary/70 text-xs leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}