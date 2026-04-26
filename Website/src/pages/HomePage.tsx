import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';

const CATEGORIES = [
  { id: 1, name: 'Casual Wear', image: 'https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&q=80', link: '/shop?category=casual' },
  { id: 2, name: 'Formal Elegance', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80', link: '/shop?category=formal' },
  { id: 3, name: 'Accessories', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80', link: '/shop?category=accessories' },
];

const TRENDING = [
  { id: 1, name: 'Silk Serenity Dress', price: '$180', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80' },
  { id: 2, name: 'Minimalist Blazer', price: '$220', image: 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?auto=format&fit=crop&q=80' },
  { id: 3, name: 'Pleated Midi Skirt', price: '$145', image: 'https://images.unsplash.com/photo-1583391733958-d25e6112d0c2?auto=format&fit=crop&q=80' },
  { id: 4, name: 'Golden Hour Knit', price: '$110', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80' },
];

const TESTIMONIALS = [
  { id: 1, name: 'Sarah M.', content: 'Alyor pieces are an absolute dream. The silk dress feels incredibly luxurious and the fit is perfection.', rating: 5 },
  { id: 2, name: 'Elena R.', content: 'I have never felt so confident. The minimalist blazer is my new go-to for both meetings and dinners.', rating: 5 },
  { id: 3, name: 'Jessica T.', content: 'Stunning quality and beautiful packaging. You can truly feel the attention to detail in every seam.', rating: 5 },
];

export default function HomePage() {
  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80" 
            alt="Luxury Fashion" 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-primary/20" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white/80 text-[11px] tracking-[0.3em] uppercase mb-4"
          >
            Collection Summer 2026
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl md:text-8xl lg:text-[110px] leading-[0.9] font-serif italic text-white mb-8"
          >
            Modern<br/>Elegance
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              to="/shop" 
              className="bg-white text-primary px-10 py-4 uppercase tracking-[0.2em] text-[11px] font-medium hover:bg-black hover:text-white transition-all w-full sm:w-auto"
            >
              Shop The Collection
            </Link>
            <Link 
              to="/gallery" 
              className="bg-transparent border border-white text-white px-10 py-4 uppercase tracking-[0.2em] text-[11px] font-medium hover:bg-white hover:text-primary transition-all w-full sm:w-auto"
            >
              Explore Lookbook
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">Curated Configurations</h2>
            <p className="text-primary-light max-w-2xl mx-auto">Discover styles crafted for your everyday elegance and special moments.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CATEGORIES.map((category, idx) => (
              <motion.div 
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative h-[80vh] md:h-[60vh] overflow-hidden cursor-pointer"
              >
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col items-center text-white text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-serif mb-2">{category.name}</h3>
                  <Link 
                    to={category.link} 
                    className="opacity-0 group-hover:opacity-100 uppercase tracking-widest text-xs border-b border-white pb-1 transition-all duration-500 delay-100 flex items-center"
                  >
                    View Products <ArrowRight size={14} className="ml-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sale / Banner Section */}
      <section className="py-20 bg-blush">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-accent uppercase tracking-[0.2em] text-[11px] font-bold mb-3">Seasonal Offer</h4>
              <h2 className="text-4xl md:text-6xl font-serif italic text-primary mb-6 leading-[1.1]">The Summer Edit <br/>Up to 40% Off</h2>
              <p className="text-primary-light mb-8 max-w-md text-sm leading-relaxed">Embrace the warmth with our exclusive summer pieces. Light fabrics, elegant silhouettes, and timeless designs at exceptional value.</p>
              <Link 
                to="/shop?sale=true" 
                className="inline-block border border-primary text-primary px-10 py-4 uppercase tracking-[0.2em] text-[11px] font-medium hover:bg-primary hover:text-secondary transition-all"
              >
                Shop The Sale
              </Link>
            </motion.div>
          </div>
          <div className="md:w-1/2 w-full h-[60vh]">
             <motion.img 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80" 
              alt="Sale Collection" 
              className="w-full h-full object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12 border-b border-primary/10 pb-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-primary mb-2">New Arrivals</h2>
              <p className="text-primary-light">Pieces securing their place in our permanent collection.</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center text-sm font-medium uppercase tracking-wider text-primary hover:text-accent transition-colors">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRENDING.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[3/4] mb-4 bg-nude">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-center text-white">
                     <span className="uppercase tracking-wider text-xs border-b border-transparent hover:border-white pb-0.5">Quick Add</span>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-primary font-medium text-sm md:text-base mb-1">{item.name}</h3>
                  <p className="text-primary/70">{item.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center md:hidden">
             <Link to="/shop" className="inline-flex items-center text-sm font-medium uppercase tracking-wider text-primary border-b border-primary pb-1">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-primary text-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Loved by Women Worldwide</h2>
            <div className="flex justify-center space-x-1 mb-4 text-accent">
              {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
            </div>
            <p className="text-secondary/70">Based on 10,000+ verified customer reviews</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, idx) => (
              <motion.div 
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-secondary/5 p-8 border border-secondary/10"
              >
                <div className="flex space-x-1 text-accent mb-6">
                   {[...Array(testimonial.rating)].map((_, i) => <Star key={i} fill="currentColor" size={16} />)}
                </div>
                <p className="font-serif text-lg leading-relaxed mb-6">"{testimonial.content}"</p>
                <p className="text-sm font-medium uppercase tracking-wider text-secondary/60">— {testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
