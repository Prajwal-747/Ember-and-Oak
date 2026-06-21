import { MapPin, Phone, Mail } from 'lucide-react';

export default function ContactFooter() {
  return (
    <footer id="contact" className="bg-background border-t border-border/40 pt-24 pb-12">
      {/* Added justify-between and adjusted grid spans for premium breathing room */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-border/20 items-start justify-between">
        
        {/* Branding Column - Restored and polished */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="font-heading text-2xl tracking-[0.2em] text-cream uppercase">
            Ember <span className="text-gold">&</span> Oak
          </h3>
          <p className="text-secondary/70 text-sm leading-relaxed max-w-sm">
            An elite wood-fire fine dining experience centered around raw craftsmanship, seasonal identity, and uncompromised elegance.
          </p>
          <div className="flex gap-5 pt-2">
            <a href="#" className="text-secondary hover:text-gold transition-colors duration-300" aria-label="Instagram Profile">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a href="#" className="text-secondary hover:text-gold transition-colors duration-300" aria-label="Facebook Profile">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Hours Column */}
        <div className="lg:col-span-4 space-y-4">
          <h4 className="text-xs uppercase tracking-[0.25em] text-gold font-medium">Hours of Operation</h4>
          <div className="space-y-3 text-sm text-secondary/80">
            <p className="flex justify-between gap-4"><span>Tuesday – Thursday</span> <span className="text-cream font-light">5:00 PM – 10:00 PM</span></p>
            <p className="flex justify-between gap-4"><span>Friday – Saturday</span> <span className="text-cream font-light">5:00 PM – 11:00 PM</span></p>
            <p className="flex justify-between gap-4"><span>Sunday Dinner</span> <span className="text-cream font-light">4:30 PM – 9:30 PM</span></p>
            <p className="text-xs text-secondary/40 pt-1">Closed on Mondays</p>
          </div>
        </div>

        {/* Location/Contact Column */}
        <div className="lg:col-span-4 space-y-4 lg:pl-6">
          <h4 className="text-xs uppercase tracking-[0.25em] text-gold font-medium">The Sanctuary</h4>
          <div className="space-y-3 text-sm text-secondary/80">
            <p className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span className="leading-relaxed">142 Hearthstone Way, <br />Burlingame, CA 94010</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <span>+1 (650) 555-0192</span>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-gold shrink-0" />
              <span>concierge@emberandoak.com</span>
            </p>
          </div>
        </div>

      </div>

      {/* Copyright Strip */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-secondary/40">
        <p>&copy; {new Date().getFullYear()} Ember & Oak. All Rights Reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gold transition-colors duration-300">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors duration-300">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}