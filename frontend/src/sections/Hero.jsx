import { motion } from 'framer-motion';
import { ArrowRight, Play, FileText, BarChart3, Rocket } from 'lucide-react';
import Glow from '../components/Glow';
import Window from '../components/Window';

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-[72px]">
      <Glow className="-top-40 -left-40 h-[600px] w-[600px] bg-brand/40" />
      <Glow className="-right-40 top-1/4 h-[500px] w-[500px] bg-blue/25" delay={3} />
      <Glow className="bottom-20 left-1/3 h-[400px] w-[400px] bg-brand/15" delay={6} />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(124,58,237,0.1),transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:72px_72px]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-brand-light uppercase backdrop-blur-sm">
                Software Product Studio
              </span>
            </motion.div>

            <motion.h1
              className="mt-7 text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-[56px]"
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            >
              We Build Software
              <br />
              Products That{' '}
              <span className="bg-gradient-to-r from-brand-light via-brand to-blue bg-clip-text text-transparent">
                Teams Love
              </span>
            </motion.h1>

            <motion.p
              className="mt-6 max-w-lg text-base leading-relaxed text-gray-400 sm:text-lg"
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
            >
              AppSquad Labs is a Bengaluru-based product studio that designs and
              builds modern SaaS platforms, workflow tools, and smart automation
              products for businesses of every size.
            </motion.p>

            <motion.div
              className="mt-9 flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
            >
              <a href="#products" className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand to-brand-light px-7 py-3.5 text-sm font-semibold text-white no-underline shadow-xl shadow-brand/25 transition-all duration-300 hover:shadow-2xl hover:shadow-brand/35 hover:brightness-110">
                Explore Products
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="#contact" className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-gray-300 no-underline backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white">
                <Play size={14} className="text-brand-light" />
                Contact Us
              </a>
            </motion.div>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50, scale: 0.96 }} animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-brand/10 via-transparent to-blue/10 blur-2xl" />

            <Window title="AppSquad Labs — Products" className="relative shadow-2xl shadow-brand/10">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">Our Products</p>
                  <span className="rounded-lg bg-brand/10 px-2.5 py-1 text-[11px] font-semibold text-brand-light">3 Products</span>
                </div>

                {[
                  { icon: FileText, name: 'FormGenius', desc: 'Form builder for Monday.com', status: 'Live', color: 'bg-emerald-500', pct: 100 },
                  { icon: BarChart3, name: 'LeadStack', desc: 'Lead generation platform', status: 'Coming Soon', color: 'bg-blue', pct: 55 },
                  { icon: Rocket, name: 'LaunchFlow', desc: 'Launch management', status: 'In Development', color: 'bg-amber-500', pct: 25 },
                ].map((p) => (
                  <div key={p.name} className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.015] px-4 py-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-white/[0.03]">
                      <p.icon size={16} className="text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-200">{p.name}</p>
                          <p className="text-[10px] text-gray-500">{p.desc}</p>
                        </div>
                        <span className="text-[10px] text-gray-500">{p.status}</span>
                      </div>
                      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/5">
                        <div className={`h-full rounded-full ${p.color}`} style={{ width: `${p.pct}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Window>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-surface to-transparent" />
    </section>
  );
}
