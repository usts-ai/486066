import React from 'react';
import { motion } from 'framer-motion';
import { HomeIcon, GridIcon, HeartIcon, BagIcon, UserIcon } from './icons';

const navItems = [
  { id: 'accueil', label: 'Accueil', icon: HomeIcon, active: true },
  { id: 'catalogue', label: 'Catalogue', icon: GridIcon, active: false },
  { id: 'favoris', label: 'Favoris', icon: HeartIcon, active: false },
  { id: 'panier', label: 'Panier', icon: BagIcon, active: false, badge: 3 },
  { id: 'profil', label: 'Profil', icon: UserIcon, active: false },
];

const BottomNav: React.FC = () => {
  return (
    <motion.nav
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-black/90 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-lg items-center justify-around px-2 py-2 sm:max-w-xl">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.85 }}
              className="relative flex flex-col items-center gap-0.5 px-2 py-1"
            >
              {item.active && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -top-2 h-1 w-8 rounded-full bg-[#E60023]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <div className="relative">
                <Icon
                  className={`h-5 w-5 transition-colors ${
                    item.active ? 'text-[#E60023]' : 'text-white/50'
                  }`}
                />
                {item.badge && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#E60023] text-[9px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] font-medium ${
                  item.active ? 'text-[#E60023]' : 'text-white/40'
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
      <div className="h-safe-area-inset-bottom bg-black/90" />
    </motion.nav>
  );
};

export default BottomNav;
