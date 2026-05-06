import React from 'react';
import { motion } from 'framer-motion';
import { featureBlocks } from '../data/mockAfricaMarket';

export function FeaturesSection() {
  return (
    <section
      id="fonctionnalites"
      className="relative overflow-hidden bg-[#0a0a0a] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(230,0,35,0.08),transparent_40%,transparent_60%,rgba(76,175,80,0.08))]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#FF6F00]">
            Fonctionnalités
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Tout ce qu&apos;il faut pour un marché digital sans friction
          </h2>
          <p className="mt-4 text-base text-white/65">
            De la mise en relation à la livraison, chaque brique est pensée pour
            rassurer les acheteurs et accélérer les vendeurs.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featureBlocks.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.55,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-transparent p-6 shadow-xl shadow-black/40"
            >
              <div
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
                style={{ backgroundColor: f.accent }}
              />
              <div
                className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-black text-black"
                style={{ backgroundColor: f.accent }}
              >
                {i + 1}
              </div>
              <h3 className="text-lg font-bold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {f.description}
              </p>
              <motion.span
                className="mt-5 inline-block h-1 rounded-full"
                style={{ backgroundColor: f.accent }}
                initial={{ width: 0 }}
                whileInView={{ width: '40%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.05 }}
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
