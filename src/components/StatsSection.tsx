import React from 'react';
import { motion } from 'framer-motion';
import { statBars } from '../data/mockAfricaMarket';

export function StatsSection() {
  return (
    <section
      id="impact"
      className="relative overflow-hidden bg-[#111111] py-20 sm:py-28"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2000&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/92 to-black" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#FFC0CB]">
            Performance
          </p>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
            Indicateurs visuels pour piloter la croissance
          </h2>
          <p className="mt-3 text-white/65">
            {
              "Visualisation rapide des tendances : l'objectif est de rendre la lecture aussi limpide qu'un coup d'œil sur un tableau de bord."
            }
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-white/10 bg-black/60 p-6 backdrop-blur-xl sm:p-8"
          >
            <p className="text-sm font-semibold text-white/80">
              Répartition des indicateurs clés (démo)
            </p>
            <div className="mt-6 space-y-5">
              {statBars.map((s, i) => (
                <div key={s.label}>
                  <div className="mb-2 flex items-center justify-between text-xs font-medium text-white/70">
                    <span>{s.label}</span>
                    <span className="tabular-nums text-white">{s.value}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: s.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.value}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.1,
                        delay: 0.1 + i * 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#E60023]/20 via-black/40 to-[#4CAF50]/15 p-6 backdrop-blur-xl sm:p-8"
          >
            <p className="text-sm font-semibold text-white/85">
              Courbe d&apos;engagement simulée
            </p>
            <div className="mt-6 h-48 w-full">
              <svg
                viewBox="0 0 400 160"
                className="h-full w-full"
                preserveAspectRatio="none"
                aria-hidden
              >
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E60023" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#E60023" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M0,120 C60,100 80,130 140,90 C200,50 240,70 280,40 C320,15 360,30 400,10 L400,160 L0,160 Z"
                  fill="url(#g1)"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
                <motion.path
                  d="M0,120 C60,100 80,130 140,90 C200,50 240,70 280,40 C320,15 360,30 400,10"
                  fill="none"
                  stroke="#FF6F00"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.circle
                  cx="280"
                  cy="40"
                  r="6"
                  fill="#4CAF50"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 18 }}
                />
              </svg>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-3 text-xs text-white/65">
              <li className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2">
                <span className="block text-[10px] uppercase tracking-widest text-white/45">
                  Sessions
                </span>
                <span className="text-lg font-black text-white">+38%</span>
              </li>
              <li className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2">
                <span className="block text-[10px] uppercase tracking-widest text-white/45">
                  Conversion
                </span>
                <span className="text-lg font-black text-[#4CAF50]">+12%</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
