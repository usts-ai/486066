import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Product } from '../data/products';
import { HeartIcon } from './icons';

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  const [liked, setLiked] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/5"
    >
      <div className="relative aspect-square overflow-hidden">
        <motion.img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {product.tag && (
          <motion.span
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 + index * 0.05 }}
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
              product.tag.includes('-')
                ? 'bg-[#4CAF50] text-white'
                : product.tag === 'Drop'
                  ? 'bg-[#FF6F00] text-white'
                  : 'bg-[#E60023] text-white'
            }`}
          >
            {product.tag}
          </motion.span>
        )}

        {product.isNew && (
          <span className="absolute right-3 top-3 rounded-full bg-[#FFC0CB] px-2 py-0.5 text-[10px] font-bold text-black">
            NEW
          </span>
        )}

        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => setLiked(!liked)}
          className={`absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-colors ${
            liked ? 'bg-[#E60023] text-white' : 'bg-black/40 text-white hover:bg-[#E60023]/80'
          }`}
          aria-label="Ajouter aux favoris"
        >
          <HeartIcon className={`h-4 w-4 ${liked ? 'fill-current' : ''}`} />
        </motion.button>
      </div>

      <div className="p-3 sm:p-4">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#FF6F00] sm:text-xs">
          {product.brand}
        </p>
        <h3 className="mt-0.5 truncate text-sm font-bold text-white sm:text-base">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-base font-black text-white sm:text-lg">{product.price} €</span>
          {product.originalPrice && (
            <span className="text-xs text-white/40 line-through">
              {product.originalPrice} €
            </span>
          )}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-3 w-full rounded-xl bg-white/5 py-2.5 text-xs font-bold text-white transition-all hover:bg-[#E60023] sm:text-sm"
        >
          Ajouter au panier
        </motion.button>
      </div>
    </motion.article>
  );
};

export default ProductCard;
