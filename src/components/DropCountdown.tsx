import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { dropBannerImage } from '../data/products';

const DropCountdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 45, seconds: 12 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds -= 1;
        if (seconds < 0) {
          seconds = 59;
          minutes -= 1;
        }
        if (minutes < 0) {
          minutes = 59;
          hours -= 1;
        }
        if (hours < 0) {
          return { hours: 23, minutes: 59, seconds: 59 };
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section className="px-4 py-6 sm:px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl"
      >
        <img
          src={dropBannerImage}
          alt="Prochain drop exclusif"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-[#E60023]/40" />

        <div className="relative z-10 p-6 sm:p-8">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E60023] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white sm:text-xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            Drop imminent
          </motion.div>

          <h2 className="mb-2 text-2xl font-black uppercase text-white sm:text-3xl">
            Jordan x Off-White
          </h2>
          <p className="mb-6 max-w-xs text-sm text-white/70">
            Activez les notifications push pour ne rien manquer de ce drop ultra limite.
          </p>

          <div className="flex gap-3">
            {[
              { value: pad(timeLeft.hours), label: 'Heures' },
              { value: pad(timeLeft.minutes), label: 'Min' },
              { value: pad(timeLeft.seconds), label: 'Sec' },
            ].map((unit, i) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center rounded-2xl bg-black/50 px-4 py-3 backdrop-blur-sm border border-white/10"
              >
                <motion.span
                  key={unit.value}
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-2xl font-black tabular-nums text-white sm:text-3xl"
                >
                  {unit.value}
                </motion.span>
                <span className="text-[10px] uppercase tracking-wider text-white/50">
                  {unit.label}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.03, boxShadow: '0 10px 30px rgba(255,111,0,0.4)' }}
            whileTap={{ scale: 0.97 }}
            className="mt-6 w-full rounded-2xl bg-[#FF6F00] py-3.5 text-sm font-bold text-white sm:w-auto sm:px-8"
          >
            Activer les alertes push
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};

export default DropCountdown;
