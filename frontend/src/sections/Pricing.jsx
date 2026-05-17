import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import Section from '../components/Section';
import Heading from '../components/Heading';
import { pricingPlans } from '../data/content';

export default function Pricing() {
  return (
    <Section id="pricing">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(124,58,237,0.04),transparent_60%)]" />

      <Heading
        badge="Lowest on Marketplace"
        title="Powerful features, lowest prices"
        subtitle="Start free forever. Paid plans from just $12/mo — the most affordable form builder on the Monday.com marketplace. No hidden fees, cancel anytime."
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {pricingPlans.map((plan, i) => (
          <motion.div
            key={plan.name}
            className={`relative overflow-hidden rounded-2xl border p-6 transition-all duration-500 sm:p-7 ${
              plan.popular
                ? 'border-brand/30 bg-brand/[0.04] shadow-2xl shadow-brand/10'
                : 'border-line bg-glass hover:border-line-hover hover:bg-glass-hover'
            }`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -3 }}
          >
            {plan.popular && (
              <>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand/5 to-transparent" />
                <div className="absolute top-0 right-0 rounded-bl-xl bg-brand px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                  Most Popular
                </div>
              </>
            )}

            <div className="relative">
              <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
              <p className="mt-1 text-xs text-gray-500">{plan.description}</p>

              <div className="mt-5 flex items-baseline gap-1">
                {plan.price === 'Custom' ? (
                  <span className="text-3xl font-bold text-white">Custom</span>
                ) : (
                  <>
                    <span className="text-sm text-gray-500">$</span>
                    <span className="text-3xl font-bold text-white">{plan.price}</span>
                    <span className="text-sm text-gray-500">{plan.period}</span>
                  </>
                )}
              </div>

              <a
                href="#contact"
                className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold no-underline transition-all duration-300 ${
                  plan.popular
                    ? 'bg-brand text-white shadow-lg shadow-brand/20 hover:bg-brand-light hover:shadow-brand/30'
                    : 'border border-white/10 bg-white/[0.03] text-gray-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {plan.cta}
                <ArrowRight size={13} />
              </a>

              <div className="mt-6 border-t border-line pt-5">
                <p className="mb-3 text-[10px] font-semibold tracking-widest text-gray-500 uppercase">
                  Includes
                </p>
                <ul className="space-y-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                        plan.popular ? 'bg-brand/15' : 'bg-white/5'
                      }`}>
                        <Check size={9} className={plan.popular ? 'text-brand-light' : 'text-gray-500'} />
                      </span>
                      <span className="text-xs text-gray-400">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
