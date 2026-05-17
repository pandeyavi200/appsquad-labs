import { motion } from 'framer-motion';
import Section from '../components/Section';
import Heading from '../components/Heading';
import { whyUs } from '../data/content';

export default function WhyUs() {
  return (
    <Section id="about">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.05),transparent_50%)]" />

      <Heading
        badge="Why AppSquad Labs"
        title="Built different, built to last"
        subtitle="We combine AI-first thinking with battle-tested engineering to ship products that actually work at scale."
      />

      <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {whyUs.map((item, i) => (
          <motion.div
            key={item.label}
            className="group relative overflow-hidden rounded-2xl border border-line bg-glass p-6 text-center backdrop-blur-sm transition-all duration-500 hover:border-line-hover hover:bg-glass-hover"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative">
              <p className="bg-gradient-to-r from-brand-light to-blue-light bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-white">{item.label}</p>
              <p className="mt-2 text-xs leading-relaxed text-gray-500">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
