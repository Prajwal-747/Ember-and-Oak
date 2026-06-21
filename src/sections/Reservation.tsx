import { motion } from 'framer-motion';

export default function Reservation() {
  return (
    <section id="reserve" className="py-24 lg:py-36 bg-background relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-card border border-border p-8 md:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center shadow-2xl shadow-black/50"
        >
          {/* Left: Booking Info */}
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-[0.3em] text-gold block font-medium">Join Us</span>
            <h2 className="text-4xl font-heading text-cream leading-tight">
              Reserve Your <br /> Experience
            </h2>
            <p className="text-secondary/80 text-sm leading-relaxed max-w-sm">
              We release reservations 60 days in advance. For parties larger than six, or to inquire about our private dining room, please contact us directly.
            </p>
            <div className="pt-4 space-y-2">
              <p className="text-xs uppercase tracking-[0.15em] text-secondary">Dress Code: Smart Elegant</p>
              <p className="text-xs uppercase tracking-[0.15em] text-secondary">Valet Parking Available</p>
            </div>
          </div>

          {/* Right: The Form */}
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-[0.15em] text-secondary/80">Date</label>
                <input 
                  type="date" 
                  className="bg-transparent border-b border-border py-2 text-cream focus:outline-none focus:border-gold transition-colors text-sm"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-[0.15em] text-secondary/80">Time</label>
                <select className="bg-transparent border-b border-border py-2 text-cream focus:outline-none focus:border-gold transition-colors text-sm appearance-none cursor-pointer" required>
                  <option value="" className="bg-background text-secondary">Select Time</option>
                  <option value="18:00" className="bg-background">6:00 PM</option>
                  <option value="19:00" className="bg-background">7:00 PM</option>
                  <option value="20:00" className="bg-background">8:00 PM</option>
                  <option value="21:00" className="bg-background">9:00 PM</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-[0.15em] text-secondary/80">Guests</label>
              <select className="bg-transparent border-b border-border py-2 text-cream focus:outline-none focus:border-gold transition-colors text-sm appearance-none cursor-pointer" required>
                <option value="2" className="bg-background">2 Guests</option>
                <option value="3" className="bg-background">3 Guests</option>
                <option value="4" className="bg-background">4 Guests</option>
                <option value="5" className="bg-background">5 Guests</option>
                <option value="6" className="bg-background">6 Guests</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-[0.15em] text-secondary/80">Full Name</label>
              <input 
                type="text" 
                placeholder="Eleanor Vance"
                className="bg-transparent border-b border-border py-2 text-cream focus:outline-none focus:border-gold transition-colors text-sm placeholder:text-secondary/30"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-[0.15em] text-secondary/80">Phone Number</label>
              <input 
                type="tel" 
                placeholder="+1 (555) 000-0000"
                className="bg-transparent border-b border-border py-2 text-cream focus:outline-none focus:border-gold transition-colors text-sm placeholder:text-secondary/30"
                required
              />
            </div>

            <button 
              type="submit"
              className="w-full mt-4 bg-gold text-background py-4 text-sm font-medium uppercase tracking-[0.2em] transition-colors hover:bg-gold-hover focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-background"
            >
              Request Reservation
            </button>
          </form>
        </motion.div>
        
      </div>
    </section>
  );
}