import React from 'react';
import { motion } from 'framer-motion';

const social = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com' },
  { name: 'Instagram', href: 'https://www.instagram.com' },
  { name: 'X', href: 'https://twitter.com' },
  { name: 'YouTube', href: 'https://www.youtube.com' },
];

const legal = [
  { label: 'Mentions légales', href: '#' },
  { label: 'Politique de confidentialité', href: '#' },
  { label: 'CGU', href: '#' },
  { label: 'Cookies', href: '#' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black text-white">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#E60023]/20 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#4CAF50]/15 blur-3xl"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#E60023] via-[#FF6F00] to-[#4CAF50] text-sm font-black">
                A
              </span>
              <span className="text-lg font-bold tracking-tight">
                Africa Smart Market
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              {
                "Le marché numérique qui rapproche l'Afrique : vendeurs, acheteurs et livraisons dans une expérience fluide et sécurisée."
              }
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#FF6F00]">
              Explorer
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {['Marketplace', 'Devenir partenaire', "Centre d'aide", 'Carrières'].map(
                (item) => (
                  <li key={item}>
                    <motion.a
                      href="#top"
                      whileHover={{ x: 6, color: '#ffffff' }}
                      className="inline-block border-b border-transparent transition-colors hover:border-[#E60023]"
                    >
                      {item}
                    </motion.a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#4CAF50]">
              Réseaux
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {social.map((s) => (
                <li key={s.name}>
                  <motion.a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/85 shadow-inner shadow-white/5 transition-colors hover:border-[#E60023]/70 hover:bg-[#E60023]/15"
                  >
                    {s.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#FFC0CB]">
              Légal
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {legal.map((l) => (
                <li key={l.label}>
                  <motion.a
                    href={l.href}
                    whileHover={{ letterSpacing: '0.04em' }}
                    className="text-white/70 transition-all hover:text-white"
                  >
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Africa Smart Market. Tous droits réservés.</p>
          <p className="text-center sm:text-right">
            Conçu pour une expérience e-commerce immersive — démo visuelle sans backend.
          </p>
        </div>
      </div>
    </footer>
  );
}
