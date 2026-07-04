import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import CategoryScroller from '../components/CategoryScroller';
import ProductCard from '../components/ProductCard';
import DropCountdown from '../components/DropCountdown';
import Footer from '../components/Footer';
import BottomNav from '../components/BottomNav';
import { categories, featuredProducts } from '../data/products';

const filters = ['Tous', 'Nike', 'Adidas', 'Jordan', 'New Balance'];

const HomePage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('Tous');

  const filteredProducts =
    activeFilter === 'Tous'
      ? featuredProducts
      : featuredProducts.filter((p) => p.brand === activeFilter);

  return (
    <div className="relative min-h-screen bg-black text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-64 w-64 rounded-full bg-[#E60023]/10 blur-3xl" />
        <div className="absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-[#FF6F00]/10 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FFC0CB]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-lg sm:max-w-xl lg:max-w-2xl">
        <Header />
        <main>
          <HeroSection />
          <CategoryScroller categories={categories} />
          <DropCountdown />

          <section className="px-4 py-6 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-5"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6F00]">
                Selection
              </p>
              <h2 className="text-2xl font-black text-white">Tendances du moment</h2>
            </motion.div>

            <div className="mb-5 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {filters.map((filter) => (
                <motion.button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  whileTap={{ scale: 0.95 }}
                  className={`relative flex-shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    activeFilter === filter
                      ? 'text-white'
                      : 'bg-white/5 text-white/50 hover:text-white'
                  }`}
                >
                  {activeFilter === filter && (
                    <motion.div
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-[#E60023]"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </motion.button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-2 gap-3 sm:gap-4"
              >
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </motion.div>
            </AnimatePresence>
          </section>

          <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mx-4 mb-8 overflow-hidden rounded-3xl border border-[#4CAF50]/20 bg-gradient-to-br from-[#4CAF50]/10 to-transparent p-6 sm:mx-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4CAF50]/20 text-2xl">
                ✓
              </div>
              <div>
                <p className="text-sm font-bold text-white">Paiement 100% securise</p>
                <p className="text-xs text-white/50">Stripe, PayPal & Apple Pay disponibles</p>
              </div>
            </div>
          </motion.section>
        </main>
        <Footer />
      </div>
      <BottomNav />
    </div>
  );
};

export default HomePage;
