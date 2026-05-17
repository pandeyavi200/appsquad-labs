import { motion } from 'framer-motion';
import { Check, ArrowRight, Zap } from 'lucide-react';
import Section from '../components/Section';
import Glow from '../components/Glow';
import Window from '../components/Window';
import { formGeniusFeatures } from '../data/content';

function FeatureMockup({ mockup }) {
  return (
    <Window title={mockup.title}>
      <div className="space-y-2">
        {mockup.items.map((item, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-lg border border-line bg-white/[0.015] px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand/10 text-[10px] font-bold text-brand-light">
                {item.label.slice(0, 2)}
              </span>
              <div>
                <p className="text-xs font-medium text-gray-200">{item.label}</p>
                <p className="text-[10px] text-gray-500">{item.type}</p>
              </div>
            </div>
            <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-gray-400">
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </Window>
  );
}

function ShowcaseRow({ feature, index }) {
  const reversed = index % 2 === 1;

  return (
    <motion.div
      className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
        index > 0 ? 'mt-20 lg:mt-28' : ''
      }`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
    >
      <div className={reversed ? 'lg:order-2' : ''}>
        <span className="mb-3 inline-flex rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-[10px] font-semibold tracking-wider text-brand-light uppercase">
          {feature.tag}
        </span>
        <h3 className="text-2xl font-bold text-white sm:text-3xl">
          {feature.title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-gray-400 sm:text-base">
          {feature.desc}
        </p>
        <ul className="mt-5 space-y-2.5">
          {feature.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10">
                <Check size={11} className="text-brand-light" />
              </span>
              <span className="text-sm text-gray-300">{b}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={reversed ? 'lg:order-1' : ''}>
        <div className="relative">
          <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-brand/8 to-blue/5 blur-xl" />
          <div className="relative">
            <FeatureMockup mockup={feature.mockup} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FormGeniusShowcase() {
  return (
    <Section id="formgenius" className="overflow-hidden">
      <Glow className="top-0 right-0 h-[500px] w-[500px] bg-brand/15" />
      <Glow className="bottom-0 left-0 h-[400px] w-[400px] bg-blue/10" delay={4} />

      {/* Product hero banner */}
      <div className="relative mb-20 overflow-hidden rounded-3xl border border-brand/15 bg-gradient-to-br from-brand/5 via-transparent to-blue/5 p-8 sm:p-12 lg:p-16">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.008)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.008)_1px,transparent_1px)] bg-[size:48px_48px]" />

        <div className="relative mx-auto max-w-3xl text-center">
          <motion.span
            className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-brand-light uppercase"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Zap size={13} />
            Flagship Product
          </motion.span>

          <motion.h2
            className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            The Form Builder That{' '}
            <span className="bg-gradient-to-r from-brand-light to-blue-light bg-clip-text text-transparent">
              Monday.com Deserves
            </span>
          </motion.h2>

          <motion.p
            className="mx-auto mt-5 max-w-2xl text-base text-gray-400 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            16+ field types, conditional logic, multi-step workflows, custom
            branding, and deep Monday.com integration — all in one powerful
            form builder.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-brand px-7 py-3 text-sm font-semibold text-white no-underline shadow-lg shadow-brand/20 transition-all hover:bg-brand-light hover:shadow-brand/30"
            >
              Install on Monday.com
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#how-to-use"
              className="rounded-xl border border-white/10 bg-white/[0.03] px-7 py-3 text-sm font-semibold text-gray-300 no-underline backdrop-blur-sm transition-all hover:border-white/20 hover:text-white"
            >
              See How It Works
            </a>
          </motion.div>
        </div>
      </div>

      {/* Alternating feature sections */}
      {formGeniusFeatures.map((f, i) => (
        <ShowcaseRow key={f.title} feature={f} index={i} />
      ))}
    </Section>
  );
}
