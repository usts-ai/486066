import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRightIcon } from './icons';
import { heroImage } from '../data/products';

const HeroSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = ['Drop', 'Exclusive', 'Street'];

  return (
    <section ref={ref} className="relative min-h-[85vh] overflow-hidden">
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0"
      >
        <img
          src={heroImage}
          alt="Collection sneakers streetwear"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#E60023]/20 to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity }}
        className="relative z-10 flex min-h-[85vh] flex-col justify-end px-4 pb-10 pt-24 sm:px-6"
      >
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-4 py-1.5 backdrop-blur-sm"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#4CAF50]" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#4CAF50]">
            Synchro Shopify en temps reel
          </span>
        </motion.div>

        <div className="mb-4 flex flex-wrap gap-2">
          {words.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 40, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.3 + i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`text-4xl font-black uppercase leading-none tracking-tight sm:text-6xl ${
                i === 0
                  ? 'text-white'
                  : i === 1
                    ? 'text-[#E60023]'
                    : 'text-transparent bg-clip-text bg-gradient-to-r from-[#FF6F00] to-[#FFC0CB]'
              }`}
            >
              {word}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-8 max-w-md text-base text-white/70 sm:text-lg"
        >
          La boutique mobile qui fusionne culture urbaine et shopping premium.
          Decouvrez les dernieres paires avant tout le monde.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="flex flex-wrap gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(230,0,35,0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2 rounded-full bg-[#E60023] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#E60023]/30"
          >
            Voir le drop
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#FF6F00]/50 hover:text-[#FF6F00]"
          >
            Explorer le catalogue
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-10 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md"
        >
          {[
            { value: '2.4K+', label: 'Produits' },
            { value: '48h', label: 'Livraison' },
            { value: '4.9', label: 'Note app' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.2 + i * 0.1 }}
              className="text-center"
            >
              <p className="text-xl font-black text-white sm:text-2xl">{stat.value}</p>
              <p className="text-[10px] uppercase tracking-wider text-white/50 sm:text-xs">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-8 w-5 items-start justify-center rounded-full border-2 border-white/30 p-1">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="h-1.5 w-1.5 rounded-full bg-white/60"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
