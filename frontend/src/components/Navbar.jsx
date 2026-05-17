import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Home', href: '#' },
  { label: 'Products', href: '#products' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-line bg-surface/75 backdrop-blur-2xl' : ''
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex items-center gap-2.5 no-underline">
          <img src="/logo.svg" alt="AppSquad Labs" className="h-9 w-9" />
          <span className="text-[15px] font-semibold tracking-tight text-white">
            AppSquad Labs
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a key={l.href + l.label} href={l.href} className="rounded-lg px-4 py-2 text-[13px] font-medium text-gray-400 no-underline transition-all hover:bg-white/5 hover:text-white">
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="#contact" className="rounded-xl bg-brand px-5 py-2.5 text-[13px] font-semibold text-white no-underline shadow-lg shadow-brand/20 transition-all duration-300 hover:bg-brand-light hover:shadow-brand/30">
            Get Started
          </a>
        </div>

        <button className="rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="border-t border-line bg-surface/95 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="space-y-1 px-5 py-4">
              {links.map((l) => (
                <a key={l.href + l.label} href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-4 py-3 text-sm text-gray-400 no-underline hover:bg-white/5 hover:text-white">
                  {l.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="mt-2 block rounded-xl bg-brand py-3 text-center text-sm font-semibold text-white no-underline">
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
