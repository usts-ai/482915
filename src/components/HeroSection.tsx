import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 120]);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.08]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.35]);

  return (
    <section
      ref={ref}
      id="decouvrir"
      className="relative min-h-[100svh] overflow-hidden bg-black"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=2400&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black" />
        <motion.div
          style={{ opacity }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(230,0,35,0.35),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(76,175,80,0.25),transparent_40%)]"
        />
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
          }}
          className="max-w-3xl"
        >
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFC0CB] backdrop-blur-md"
          >
            Marché connecté · Afrique
          </motion.p>
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 32 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            <span className="bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent">
              Africa Smart Market
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#4CAF50] bg-clip-text text-transparent">
              {
                "Le commerce digital qui rapproche l'Afrique"
              }
            </span>
          </motion.h1>
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 28 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            Une plateforme sécurisée pour vendre, acheter et suivre vos commandes
            avec des paiements fiables, une logistique claire et une communauté qui
            s&apos;exprime par les avis.
          </motion.p>
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <motion.a
              href="#produits"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#E60023] to-[#FF6F00] px-8 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#E60023]/40"
            >
              Explorer le marché
            </motion.a>
            <motion.a
              href="#fonctionnalites"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#4CAF50]/50"
            >
              Voir les atouts
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid gap-4 sm:grid-cols-3"
        >
          {[
            { k: 'Vendeurs vérifiés', v: '12 400+' },
            { k: 'Pays couverts', v: '24' },
            { k: 'Note moyenne', v: '4,9 / 5' },
          ].map((item) => (
            <div
              key={item.k}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md"
            >
              <p className="text-2xl font-black text-white">{item.v}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-widest text-white/50">
                {item.k}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-8 left-1/2 z-10 h-10 w-6 -translate-x-1/2 rounded-full border border-white/25"
        animate={reduce ? {} : { y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="mx-auto mt-2 block h-2 w-0.5 rounded-full bg-white/70" />
      </motion.div>
    </section>
  );
}
