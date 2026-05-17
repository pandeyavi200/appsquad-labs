import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Section from '../components/Section';
import Heading from '../components/Heading';
import { howToUseSteps } from '../data/content';

export default function HowToUse() {
  return (
    <Section id="how-to-use">
      <Heading
        badge="How It Works"
        title="From install to automation in 5 steps"
        subtitle="Get started with FormGenius in minutes. No code, no complexity — just connect, build, and collect."
      />

      <div className="relative mx-auto max-w-4xl">
        {/* Vertical connector line */}
        <div className="absolute left-6 top-0 bottom-0 hidden w-px bg-gradient-to-b from-brand/30 via-brand/10 to-transparent lg:left-8 lg:block" />

        <div className="space-y-8 lg:space-y-12">
          {howToUseSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                className="relative grid grid-cols-1 gap-6 lg:grid-cols-[80px_1fr] lg:gap-10"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Step number */}
                <div className="relative flex items-start justify-center lg:justify-start">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-brand/20 bg-brand/10 text-brand-light shadow-lg shadow-brand/10 lg:h-16 lg:w-16">
                    <span className="text-lg font-bold lg:text-xl">{step.step}</span>
                  </div>
                </div>

                {/* Content card */}
                <div className="group rounded-2xl border border-line bg-glass p-6 backdrop-blur-sm transition-all duration-500 hover:border-line-hover hover:bg-glass-hover sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/10 bg-brand/5 text-brand-light sm:flex">
                      <Icon size={18} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-400">
                        {step.description}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {step.details.map((detail) => (
                          <li key={detail} className="flex items-center gap-2.5">
                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand/10">
                              <Check size={9} className="text-brand-light" />
                            </span>
                            <span className="text-xs text-gray-400">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
