import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { testimonials } from '../data/mockAfricaMarket';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  return (
    <section id="temoignages" className="bg-[#0a0a0a] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#E60023]">
            Témoignages
          </p>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
            Une expérience qui fait parler la communauté
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div
            className="relative overflow-hidden rounded-[2rem] border border-white/10"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1400&q=80"
              alt="Collaboration et e-commerce"
              className="h-64 w-full object-cover sm:h-80 lg:h-full lg:min-h-[22rem]"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/20 to-transparent" />
            <p className="absolute bottom-6 left-6 max-w-sm text-sm font-medium text-white/90">
              Des équipes et des vendeurs unis autour d&apos;une même vision : un
              marché digital fiable pour toute l&apos;Afrique.
            </p>
          </motion.div>

          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-6 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={t.quote}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="text-lg font-medium leading-relaxed text-white sm:text-xl"
              >
                « {t.quote} »
              </motion.blockquote>
            </AnimatePresence>
            <div className="mt-6 text-sm text-white/55">
              <p className="font-semibold text-white">{t.author}</p>
              <p>{t.role}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Témoignage ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === index
                      ? 'w-10 bg-gradient-to-r from-[#E60023] to-[#FF6F00]'
                      : 'w-2.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
