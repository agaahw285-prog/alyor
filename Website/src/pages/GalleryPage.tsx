import { motion } from 'motion/react';
import { ArrowUpDown } from 'lucide-react';

const LOOKS = [
  { id: 1, image: 'https://images.unsplash.com/photo-1549439602-43ebca2327af?auto=format&fit=crop&q=80', span: 'col-span-1 md:col-span-2 row-span-2', title: 'The Spring Edit' },
  { id: 2, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80', span: 'col-span-1 row-span-1', title: 'Everyday Silk' },
  { id: 3, image: 'https://images.unsplash.com/photo-1510832842233-436cd97dea41?auto=format&fit=crop&q=80', span: 'col-span-1 row-span-1', title: 'Evening Wear' },
  { id: 4, image: 'https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&q=80', span: 'col-span-1 row-span-2', title: 'Urban Casuals' },
  { id: 5, image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80', span: 'col-span-1 md:col-span-2 row-span-1', title: 'Autumn Tones' },
  { id: 6, image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80', span: 'col-span-1 md:col-span-3 row-span-2', title: 'The Campaign' },
];

export default function GalleryPage() {
  return (
    <div className="bg-secondary pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h1 className="text-sm font-bold tracking-[0.2em] uppercase text-accent mb-4">Lookbook</h1>
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">Styling Inspiration</h2>
          <p className="text-primary-light">
            Explore our curated editorial shots and discover how to style Alyor pieces for maximum elegance and impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4 md:gap-6">
          {LOOKS.map((look, idx) => (
            <motion.div
              key={look.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative group overflow-hidden bg-nude ${look.span}`}
            >
              <img 
                src={look.image} 
                alt={look.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div className="absolute bottom-6 left-6 text-white translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="uppercase text-[10px] tracking-widest block mb-1">Look {look.id}</span>
                <h3 className="font-serif text-2xl">{look.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
           <h3 className="text-2xl font-serif text-primary mb-4">Shop the Looks</h3>
           <p className="text-primary-light max-w-lg mx-auto mb-8">Follow us on Instagram <span className="text-accent">@alyorfashion</span> to see how our community is styling our latest collections.</p>
           <a href="#shop" className="inline-block bg-primary text-secondary px-8 py-4 uppercase tracking-widest text-sm font-medium hover:bg-accent transition-colors">
              Explore Store
           </a>
        </div>
      </div>
    </div>
  );
}
