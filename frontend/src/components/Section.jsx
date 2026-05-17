export default function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`relative py-24 lg:py-32 ${className}`}>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  );
}
