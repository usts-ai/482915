import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const navLinks = [
  { href: '#decouvrir', label: 'Découvrir' },
  { href: '#fonctionnalites', label: 'Fonctionnalités' },
  { href: '#produits', label: 'Produits' },
  { href: '#impact', label: 'Impact' },
  { href: '#temoignages', label: 'Témoignages' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,backdrop-filter] duration-500 ${
        scrolled
          ? 'bg-black/75 shadow-lg shadow-black/30 backdrop-blur-xl'
          : 'bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2 text-white"
        >
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#E60023] via-[#FF6F00] to-[#4CAF50] text-sm font-black tracking-tight shadow-lg shadow-[#E60023]/40 transition-transform duration-300 group-hover:scale-105">
            A
          </span>
          <span className="hidden text-sm font-semibold tracking-wide sm:block">
            Africa Smart Market
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <motion.a
              key={l.href}
              href={l.href}
              whileHover={{ y: -2 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="relative px-3 py-2 text-sm font-medium text-white/90 after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-[#FF6F00] after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100"
            >
              {l.label}
            </motion.a>
          ))}
          <div
            className="relative"
            onMouseEnter={() => setCatOpen(true)}
            onMouseLeave={() => setCatOpen(false)}
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-md transition-colors hover:border-[#FF6F00]/60 hover:bg-white/10"
            >
              Catégories
              <span className="text-xs opacity-70">▾</span>
            </motion.button>
            <AnimatePresence>
              {catOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-white/10 bg-black/90 p-2 shadow-2xl shadow-black/50 backdrop-blur-2xl"
                >
                  {[
                    'Mode et textile',
                    'Alimentaire',
                    'Artisanat',
                    'Tech et accessoires',
                    'Maison et déco',
                  ].map((c, i) => (
                    <motion.a
                      key={c}
                      href="#produits"
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="block rounded-xl px-3 py-2 text-sm text-white/85 transition-colors hover:bg-[#E60023]/20 hover:text-white"
                    >
                      {c}
                    </motion.a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white/90 transition-colors hover:border-[#4CAF50]/60 hover:text-white"
          >
            Connexion
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full bg-gradient-to-r from-[#E60023] to-[#FF6F00] px-5 py-2 text-sm font-bold text-white shadow-lg shadow-[#E60023]/35"
          >
            Vendre
          </motion.button>
        </div>

        <button
          type="button"
          aria-label="Menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="text-lg">{open ? '✕' : '☰'}</span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-black/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-medium text-white/90 hover:bg-white/10"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#produits"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-[#FF6F00] hover:bg-white/10"
              >
                Parcourir les catégories
              </a>
              <div className="mt-2 flex flex-col gap-2">
                <button
                  type="button"
                  className="rounded-full border border-white/20 py-3 text-sm font-semibold text-white"
                >
                  Connexion
                </button>
                <button
                  type="button"
                  className="rounded-full bg-gradient-to-r from-[#E60023] to-[#FF6F00] py-3 text-sm font-bold text-white"
                >
                  Devenir vendeur
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
