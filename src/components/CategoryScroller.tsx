import React from 'react';
import { motion } from 'framer-motion';
import { Category } from '../data/products';

interface CategoryScrollerProps {
  categories: Category[];
}

const CategoryScroller: React.FC<CategoryScrollerProps> = ({ categories }) => {
  return (
    <section className="px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-5 flex items-end justify-between"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6F00]">
            Categories
          </p>
          <h2 className="text-2xl font-black text-white">Parcourir par style</h2>
        </div>
        <motion.button
          whileHover={{ x: 4 }}
          className="text-sm font-semibold text-[#E60023]"
        >
          Tout voir
        </motion.button>
      </motion.div>

      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat, i) => (
          <motion.button
            key={cat.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -6, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group relative flex-shrink-0"
          >
            <div className="relative h-28 w-28 overflow-hidden rounded-2xl sm:h-32 sm:w-32">
              <img
                src={cat.image}
                alt={cat.label}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-0 rounded-2xl ring-2 ring-transparent transition-all group-hover:ring-[#E60023]/60" />
            </div>
            <p className="mt-2 text-center text-sm font-bold text-white transition-colors group-hover:text-[#E60023]">
              {cat.label}
            </p>
          </motion.button>
        ))}
      </div>
    </section>
  );
};

export default CategoryScroller;
