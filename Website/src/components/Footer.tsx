import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-secondary pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <h3 className="text-3xl font-serif font-bold tracking-tight">ALYOR</h3>
            <p className="text-secondary/70 text-sm leading-relaxed max-w-sm">
              Elevating women's fashion with luxurious, elegant, and modern designs. 
              Discover your perfect outfit for any occasion.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-secondary/70 hover:text-accent transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-secondary/70 hover:text-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-secondary/70 hover:text-accent transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[11px] tracking-[0.2em] font-bold mb-6 uppercase">Quick Links</h4>
            <ul className="space-y-4 text-sm text-secondary/70">
              <li><Link to="/shop" className="hover:text-accent transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop" className="hover:text-accent transition-colors">Best Sellers</Link></li>
              <li><Link to="/gallery" className="hover:text-accent transition-colors">Lookbook</Link></li>
              <li><Link to="/shop" className="hover:text-accent transition-colors">Sale</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="text-[11px] tracking-[0.2em] font-bold mb-6 uppercase">Customer Care</h4>
            <ul className="space-y-4 text-sm text-secondary/70">
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-accent transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[11px] tracking-[0.2em] font-bold mb-6 uppercase">Newsletter</h4>
            <p className="text-secondary/70 text-sm mb-4">
              Subscribe to get exclusive offers, styling tips, and early access to new collections.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent border border-secondary/30 focus:border-accent outline-none px-4 py-2 w-full text-sm placeholder:text-secondary/50 rounded-l-sm"
              />
              <button
                type="button"
                className="bg-accent text-primary px-4 py-2 font-medium text-sm hover:bg-accent-light transition-colors rounded-r-sm uppercase tracking-wider"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-secondary/20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-secondary/50 space-y-4 md:space-y-0">
          <p>&copy; {new Date().getFullYear()} Alyor Fashion. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
