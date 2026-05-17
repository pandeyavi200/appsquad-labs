import Section from '../components/Section';
import Heading from '../components/Heading';
import Card from '../components/Card';
import { capabilities } from '../data/content';

export default function CompanyOverview() {
  return (
    <Section id="solutions">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.04),transparent_60%)]" />

      <Heading
        badge="What We Do"
        title="A modern product studio"
        subtitle="We design, build, and scale software products that solve real business problems — with clean engineering, smart automation, and thoughtful design."
      />

      <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {capabilities.map((cap, i) => {
          const Icon = cap.icon;
          return (
            <Card key={cap.title} delay={i * 0.07} className="p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-brand/10 bg-brand/5 text-brand-light transition-colors duration-300 group-hover:border-brand/20 group-hover:bg-brand/10">
                <Icon size={19} />
              </div>
              <h3 className="mb-1.5 text-sm font-semibold text-white">{cap.title}</h3>
              <p className="text-xs leading-relaxed text-gray-500">{cap.desc}</p>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
