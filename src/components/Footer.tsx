import React from 'react';
import { motion } from 'framer-motion';
import { InstagramIcon, TwitterIcon, TikTokIcon } from './icons';

const footerLinks = {
  boutique: ['Nouveautes', 'Sneakers', 'Streetwear', 'Promotions'],
  aide: ['Livraison', 'Retours', 'FAQ', 'Contact'],
  legal: ['Mentions legales', 'CGV', 'Confidentialite', 'Cookies'],
};

const socialLinks = [
  { id: 'instagram', icon: InstagramIcon, label: 'Instagram' },
  { id: 'twitter', icon: TwitterIcon, label: 'Twitter' },
  { id: 'tiktok', icon: TikTokIcon, label: 'TikTok' },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-8 overflow-hidden border-t border-white/10 bg-black pb-28">
      <div className="absolute inset-0 bg-gradient-to-b from-[#E60023]/5 to-transparent pointer-events-none" />

      <div className="relative px-4 py-10 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center"
        >
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E60023] text-xl font-black text-white shadow-lg shadow-[#E60023]/30">
            K
          </div>
          <h3 className="text-xl font-black text-white">KickFlow</h3>
          <p className="mt-1 text-sm text-white/50">
            Sneakers & Streetwear — Powered by Shopify
          </p>
        </motion.div>

        <div className="mb-8 grid grid-cols-3 gap-4 sm:gap-6">
          {Object.entries(footerLinks).map(([section, links], sectionIndex) => (
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sectionIndex * 0.1 }}
            >
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#FF6F00]">
                {section === 'boutique' ? 'Boutique' : section === 'aide' ? 'Aide' : 'Legal'}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4, color: '#E60023' }}
                      className="text-xs text-white/60 transition-colors sm:text-sm"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8 flex justify-center gap-4"
        >
          {socialLinks.map(({ id, icon: Icon, label }) => (
            <motion.a
              key={id}
              href="#"
              aria-label={label}
              whileHover={{ scale: 1.15, y: -4, backgroundColor: 'rgba(230,0,35,0.2)' }}
              whileTap={{ scale: 0.9 }}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:border-[#E60023]/50 hover:text-[#E60023]"
            >
              <Icon className="h-5 w-5" />
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-sm"
        >
          <p className="text-xs font-semibold text-white">Newsletter Drop Alert</p>
          <p className="mt-1 text-[10px] text-white/50 sm:text-xs">
            Recevez les alertes des prochains drops en exclusivite
          </p>
          <div className="mt-3 flex gap-2">
            <input
              type="email"
              placeholder="votre@email.com"
              className="flex-1 rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-xs text-white placeholder:text-white/30 outline-none focus:border-[#E60023]/50"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-xl bg-[#E60023] px-4 py-2 text-xs font-bold text-white"
            >
              OK
            </motion.button>
          </div>
        </motion.div>

        <p className="mt-8 text-center text-[10px] text-white/30 sm:text-xs">
          © 2026 KickFlow. Tous droits reserves. Paiement securise Stripe & PayPal.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
