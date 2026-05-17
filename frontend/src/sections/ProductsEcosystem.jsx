import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Section from '../components/Section';
import Heading from '../components/Heading';
import { products } from '../data/content';

const statusStyle = {
  emerald: { dot: 'bg-emerald-400', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  blue:    { dot: 'bg-blue-400',    badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
  amber:   { dot: 'bg-amber-400',   badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
};

export default function ProductsEcosystem() {
  return (
    <Section id="products">
      <Heading
        badge="Products"
        title="Our product ecosystem"
        subtitle="A growing suite of AI-powered products designed to automate, scale, and simplify modern business operations."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {products.map((p, i) => {
          const Icon = p.icon;
          const s = statusStyle[p.statusColor];
          return (
            <motion.a
              key={p.id}
              href={p.featured ? '#formgenius' : '#products'}
              className={`group relative overflow-hidden rounded-2xl border bg-glass no-underline backdrop-blur-sm transition-all duration-500 ${
                p.featured
                  ? 'border-brand/20 shadow-xl ' + p.glow
                  : 'border-line hover:border-line-hover hover:shadow-2xl ' + p.glow
              }`}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -4 }}
            >
              <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-60 transition-opacity group-hover:opacity-100`} />

              {p.featured && (
                <div className="absolute top-0 right-0 rounded-bl-xl bg-brand px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                  Flagship
                </div>
              )}

              <div className="relative p-6 sm:p-8">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-white/[0.03]">
                    <Icon size={22} className="text-gray-300" />
                  </div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${s.badge}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${s.dot} ${p.statusColor === 'emerald' ? 'animate-pulse' : ''}`} />
                    {p.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white">{p.name}</h3>
                <p className="mt-1 text-xs font-medium text-gray-500">{p.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">{p.description}</p>

                {p.featured && (
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-light transition-colors group-hover:text-white">
                    View Product
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </div>
                )}
              </div>
            </motion.a>
          );
        })}
      </div>

      <motion.div
        className="mt-12 text-center"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <p className="text-sm text-gray-500">
          More products launching in 2026.{' '}
          <a href="#contact" className="font-medium text-brand-light no-underline transition-colors hover:text-white">
            Get notified &rarr;
          </a>
        </p>
      </motion.div>
    </Section>
  );
}
