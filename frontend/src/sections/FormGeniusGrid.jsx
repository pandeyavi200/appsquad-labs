import { Sparkles } from 'lucide-react';
import Section from '../components/Section';
import Heading from '../components/Heading';
import Card from '../components/Card';
import { formGeniusGrid } from '../data/content';

export default function FormGeniusGrid() {
  return (
    <Section id="features">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.03),transparent_65%)]" />

      <Heading
        badge="All Features"
        title="Everything inside FormGenius"
        subtitle="Templates, multi-step forms, item updates, conditional logic, PDF export, and 20+ more features — all at the lowest price on the marketplace."
      />

      <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {formGeniusGrid.map((f, i) => {
          const Icon = f.icon;
          const isPrime = f.prime;
          return (
            <Card
              key={f.title}
              delay={i * 0.04}
              className={`relative overflow-hidden p-5 ${
                isPrime ? 'border-brand/15 shadow-lg shadow-brand/5' : ''
              }`}
            >
              {isPrime && (
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-transparent" />
              )}
              <div className="relative">
                <div className="mb-3 flex items-center gap-2">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                    isPrime
                      ? 'border-brand/20 bg-brand/10 text-brand-light group-hover:bg-brand/15'
                      : 'border-brand/10 bg-brand/5 text-brand-light group-hover:border-brand/20 group-hover:bg-brand/10'
                  }`}>
                    <Icon size={18} />
                  </div>
                  {isPrime && (
                    <Sparkles size={13} className="text-brand-light/60" />
                  )}
                </div>
                <h3 className="mb-1 text-sm font-semibold text-white">
                  {f.title}
                </h3>
                <p className="text-xs leading-relaxed text-gray-500">{f.desc}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
