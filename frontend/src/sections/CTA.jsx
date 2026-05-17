import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import Glow from '../components/Glow';

export default function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 lg:py-32">
      <Glow className="top-0 left-1/4 h-[500px] w-[500px] bg-brand/25" />
      <Glow className="bottom-0 right-1/4 h-[400px] w-[400px] bg-blue/15" delay={4} />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-line bg-card-alt/50 backdrop-blur-xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/8 via-transparent to-blue/5" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.008)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.008)_1px,transparent_1px)] bg-[size:48px_48px]" />

          <div className="relative px-6 py-16 sm:px-12 sm:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <motion.h2
                className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Let's Build Something{' '}
                <span className="bg-gradient-to-r from-brand-light to-blue-light bg-clip-text text-transparent">
                  Great Together
                </span>
              </motion.h2>

              <motion.p
                className="mx-auto mt-5 max-w-lg text-base text-gray-400 sm:text-lg"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Whether you want to try FormGenius, explore a partnership, or
                build a custom product — we'd love to hear from you.
              </motion.p>

              <motion.div
                className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <a href="mailto:contact.appsquad@gmail.com" className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand to-brand-light px-8 py-3.5 text-sm font-semibold text-white no-underline shadow-xl shadow-brand/25 transition-all duration-300 hover:shadow-2xl hover:shadow-brand/35 hover:brightness-110">
                  Get in Touch
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </a>
                <a href="#products" className="rounded-xl border border-white/10 bg-white/[0.03] px-8 py-3.5 text-sm font-semibold text-gray-300 no-underline backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white">
                  Explore Products
                </a>
              </motion.div>
            </div>

            {/* Contact details */}
            <motion.div
              className="mx-auto mt-14 flex max-w-md flex-col items-center justify-center gap-6 border-t border-line pt-8 sm:flex-row sm:gap-10"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="flex items-center gap-2.5">
                <Mail size={15} className="text-brand-light" />
                <a href="mailto:contact.appsquad@gmail.com" className="text-sm text-gray-400 no-underline transition-colors hover:text-white">
                  contact.appsquad@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin size={15} className="text-brand-light" />
                <span className="text-sm text-gray-500">BTM 2nd Stage, Bengaluru</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
