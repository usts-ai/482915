import React from 'react';
import { motion } from 'framer-motion';
import { featuredProducts } from '../data/mockAfricaMarket';

export function ProductsSection() {
  return (
    <section id="produits" className="relative bg-black py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E60023]/60 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#4CAF50]">
              Sélection du moment
            </p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              Produits qui racontent une histoire
            </h2>
            <p className="mt-3 max-w-xl text-white/65">
              Textiles, artisanat, bien-être : une vitrine pensée pour mettre en
              valeur le meilleur des créateurs africains.
            </p>
          </motion.div>
          <motion.a
            href="#temoignages"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            className="inline-flex shrink-0 items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/90 hover:border-[#FFC0CB]/60"
          >
            Lire les avis
          </motion.a>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.55,
                delay: i * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -10 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/50"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <motion.img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  {p.category}
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-white">{p.name}</h3>
                  <span className="text-xs font-semibold text-[#FF6F00]">
                    ★ {p.rating.toFixed(1)}
                  </span>
                </div>
                <p className="mt-2 text-lg font-black text-[#4CAF50]">{p.price}</p>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  className="mt-4 w-full rounded-full bg-gradient-to-r from-[#E60023] to-[#FF6F00] py-2.5 text-xs font-bold text-white opacity-90 transition-opacity group-hover:opacity-100"
                >
                  Ajouter au panier (démo)
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
