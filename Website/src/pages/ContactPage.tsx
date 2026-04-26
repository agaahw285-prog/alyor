import { motion } from 'motion/react';
import { MapPin, Phone, Mail, MessageCircle, Instagram, Facebook, Twitter } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="bg-secondary pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h1 className="text-sm font-bold tracking-[0.2em] uppercase text-accent mb-4">Get In Touch</h1>
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">Contact Alyor</h2>
          <p className="text-primary-light">
            Whether you have a question about our collections, need styling advice, or assistance with an order, our team is here for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Informational Section */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            <div>
              <h3 className="text-2xl font-serif text-primary mb-6">Customer Care</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Mail className="mt-1 mr-4 text-accent" size={20} />
                  <div>
                    <h4 className="font-bold text-primary text-sm uppercase tracking-wider mb-1">Email Support</h4>
                    <p className="text-primary-light">support@alyor.com</p>
                    <p className="text-primary-light text-sm mt-1">We aim to reply within 24 hours.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="mt-1 mr-4 text-accent" size={20} />
                  <div>
                    <h4 className="font-bold text-primary text-sm uppercase tracking-wider mb-1">Phone</h4>
                    <p className="text-primary-light">+1 (555) 123-4567</p>
                    <p className="text-primary-light text-sm mt-1">Mon-Fri, 9am - 6pm EST</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MessageCircle className="mt-1 mr-4 text-accent" size={20} />
                  <div>
                    <h4 className="font-bold text-primary text-sm uppercase tracking-wider mb-1">WhatsApp Orders</h4>
                    <p className="text-primary-light">+1 (555) 987-6543</p>
                    <p className="text-primary-light text-sm mt-1">Message us for quick orders and styling tips.</p>
                    <a href="https://wa.me/15559876543" className="inline-block mt-2 text-sm font-medium border-b border-primary text-primary hover:text-accent hover:border-accent transition-colors">Chat Now</a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-serif text-primary mb-6">Visit Our Flagship</h3>
              <div className="flex items-start mb-6">
                <MapPin className="mt-1 mr-4 text-accent" size={20} />
                <div>
                   <h4 className="font-bold text-primary text-sm uppercase tracking-wider mb-1">Alyor Atelier</h4>
                   <p className="text-primary-light">123 Fashion Avenue<br/>New York, NY 10001<br/>United States</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-serif text-primary mb-6">Follow Us</h3>
              <div className="flex space-x-6">
                <a href="#" className="flex items-center text-primary hover:text-accent transition-colors">
                  <Instagram className="mr-2" size={20} /> Instagram
                </a>
                <a href="#" className="flex items-center text-primary hover:text-accent transition-colors">
                  <Facebook className="mr-2" size={20} /> Facebook
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form Section */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-12 shadow-sm border border-black/5"
          >
            <h3 className="text-2xl font-serif text-primary mb-6">Send an Inquiry</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-xs uppercase tracking-wider text-primary mb-2">First Name</label>
                  <input type="text" id="firstName" className="w-full border-b border-primary/20 py-2 bg-transparent focus:outline-none focus:border-accent transition-colors" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-xs uppercase tracking-wider text-primary mb-2">Last Name</label>
                  <input type="text" id="lastName" className="w-full border-b border-primary/20 py-2 bg-transparent focus:outline-none focus:border-accent transition-colors" />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-wider text-primary mb-2">Email Address</label>
                <input type="email" id="email" className="w-full border-b border-primary/20 py-2 bg-transparent focus:outline-none focus:border-accent transition-colors" />
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs uppercase tracking-wider text-primary mb-2">Subject</label>
                <select id="subject" className="w-full border-b border-primary/20 py-2 bg-transparent focus:outline-none focus:border-accent transition-colors text-primary">
                  <option value="">Select a subject...</option>
                  <option value="order">Order Inquiry</option>
                  <option value="styling">Styling Advice</option>
                  <option value="returns">Returns & Exchanges</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-wider text-primary mb-2">Message</label>
                <textarea id="message" rows={4} className="w-full border-b border-primary/20 py-2 bg-transparent focus:outline-none focus:border-accent transition-colors resize-none"></textarea>
              </div>

              <button type="submit" className="w-full bg-primary text-secondary py-4 uppercase tracking-widest text-sm font-medium hover:bg-accent transition-colors">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full h-96 bg-gray-200"
        >
           {/* Placeholder for actual Google Map iframe */}
           <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2spl!4v1689360565011!5m2!1sen!2spl" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Alyor Location"
          ></iframe>
        </motion.div>

      </div>
    </div>
  );
}
