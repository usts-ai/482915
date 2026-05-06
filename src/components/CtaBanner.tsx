import React from 'react';
import { motion } from 'framer-motion';

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-black py-16 sm:py-24">
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(90deg,#E60023,#FF6F00,#4CAF50)] opacity-25"
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        style={{ backgroundSize: '200% 200%' }}
      />
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-black text-white sm:text-4xl"
        >
          Prêt à rejoindre le marché le plus vivant du continent ?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="mx-auto mt-4 max-w-2xl text-white/70"
        >
          Ouvrez votre vitrine, activez les paiements sécurisés et livrez avec
          une expérience utilisateur digne des meilleurs sites primés.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="w-full rounded-full bg-white px-8 py-3.5 text-sm font-black text-black shadow-xl sm:w-auto"
          >
            Créer un compte vendeur
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="w-full rounded-full border border-white/30 bg-black/40 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-md sm:w-auto"
          >
            Planifier une démo
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
