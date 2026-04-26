import { motion } from 'motion/react';

export default function AboutPage() {
  return (
    <div className="bg-secondary pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-24">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80" 
            alt="Alyor Atelier" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/40" />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-serif mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl font-light max-w-2xl mx-auto"
          >
            Redefining modern femininity through uncompromising quality and timeless elegance.
          </motion.p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-32 text-center">
        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-accent mb-6">The Philosophy</h2>
        <p className="text-2xl md:text-4xl font-serif leading-relaxed text-primary">
          "We believe that true luxury lies in the details. Alyor was born from a desire to create garments that empower women, making them feel effortlessly beautiful and entirely themselves."
        </p>
      </section>

      {/* Grid Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?auto=format&fit=crop&q=80" 
              alt="Designer working" 
              className="w-full aspect-[4/5] object-cover shadow-xl"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-primary">Designer Inspiration</h2>
            <p className="text-primary-light leading-relaxed">
              Founded in 2023, Alyor began with a simple sketch and a profound respect for structured silhouettes mixed with fluid drape. Our founder sought to bridge the gap between high-fashion editorial looks and wearable, everyday luxury.
            </p>
            <p className="text-primary-light leading-relaxed">
              Every collection draws inspiration from classic European architecture, the subtle tones of nature, and the dynamic lives of the women who wear our pieces.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center flex-col-reverse md:flex-row-reverse">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-8 md:mt-0"
          >
             <img 
              src="https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?auto=format&fit=crop&q=80" 
              alt="Fabric detail" 
              className="w-full aspect-[4/5] object-cover shadow-xl"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-primary">Commitment to Quality</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-primary mb-1">Premium Fabrics</h3>
                <p className="text-primary-light text-sm">We source only the finest silks, responsibly milled cottons, and genuine wool blends from long-standing mills.</p>
              </div>
              <div>
                <h3 className="font-bold text-primary mb-1">Ethical Craftsmanship</h3>
                <p className="text-primary-light text-sm">Our ateliers operate under strict fair-trade guidelines. We believe beautiful clothes should be made beautifully.</p>
              </div>
              <div>
                <h3 className="font-bold text-primary mb-1">Sustainable Practices</h3>
                <p className="text-primary-light text-sm">From minimal-waste pattern cutting to recyclable packaging, we are constantly reducing our footprint.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Alyor */}
      <section className="bg-blush py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-primary mb-12">The Alyor Difference</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="bg-secondary p-10 shadow-sm border border-black/5 hover:-translate-y-1 transition-transform">
                <h3 className="text-xl font-serif text-primary mb-4">Timeless Design</h3>
                <p className="text-primary-light text-sm leading-relaxed">Pieces designed to transcend seasons, forming a versatile foundation for any wardrobe.</p>
             </div>
             <div className="bg-secondary p-10 shadow-sm border border-black/5 hover:-translate-y-1 transition-transform">
                <h3 className="text-xl font-serif text-primary mb-4">Perfect Fit</h3>
                <p className="text-primary-light text-sm leading-relaxed">Extensive fit testing ensures our silhouettes flatter and celebrate all body types.</p>
             </div>
             <div className="bg-secondary p-10 shadow-sm border border-black/5 hover:-translate-y-1 transition-transform">
                <h3 className="text-xl font-serif text-primary mb-4">Exquisite Details</h3>
                <p className="text-primary-light text-sm leading-relaxed">From hidden stitching to custom hardware, perfection is found in the micro-details.</p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
