import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchIcon, BagIcon, BellIcon } from './icons';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = ['Nouveautes', 'Sneakers', 'Streetwear', 'Drops'];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/90 backdrop-blur-xl shadow-lg shadow-[#E60023]/10'
          : 'bg-transparent'
      }`}
    >
      <div className="px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E60023] text-sm font-black text-white shadow-lg shadow-[#E60023]/40">
              K
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6F00]">
                KickFlow
              </p>
              <p className="text-[10px] text-white/50">Sneakers & Streetwear</p>
            </div>
          </motion.div>

          <motion.div
            className="relative hidden flex-1 max-w-md sm:block"
            whileFocus={{ scale: 1.02 }}
          >
            <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder="Rechercher une paire, une marque..."
              className="w-full rounded-full border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/40 outline-none transition-all focus:border-[#E60023]/50 focus:bg-white/10 focus:ring-2 focus:ring-[#E60023]/20"
            />
          </motion.div>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition-colors hover:bg-[#E60023]/20 hover:text-[#E60023]"
              aria-label="Notifications"
            >
              <BellIcon className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#E60023] animate-pulse" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition-colors hover:bg-[#FF6F00]/20 hover:text-[#FF6F00]"
              aria-label="Panier"
            >
              <BagIcon className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#E60023] text-[10px] font-bold text-white">
                3
              </span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1 rounded-full bg-white/5 sm:hidden"
              aria-label="Menu"
            >
              <span
                className={`h-0.5 w-5 bg-white transition-all ${menuOpen ? 'translate-y-1.5 rotate-45' : ''}`}
              />
              <span className={`h-0.5 w-5 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
              <span
                className={`h-0.5 w-5 bg-white transition-all ${menuOpen ? '-translate-y-1.5 -rotate-45' : ''}`}
              />
            </motion.button>
          </div>
        </div>

        <div className="mt-3 sm:hidden">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full rounded-full border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#E60023]/50"
            />
          </div>
        </div>

        <nav className="mt-3 hidden gap-1 overflow-x-auto pb-1 sm:flex">
          {navLinks.map((link, i) => (
            <motion.a
              key={link}
              href="#"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              whileHover={{ y: -2 }}
              className="group relative whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              {link}
              <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-[#E60023] transition-all group-hover:w-3/4" />
            </motion.a>
          ))}
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-black/95 sm:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link}
                  href="#"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-[#E60023]"
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
