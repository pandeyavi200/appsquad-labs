import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Clock, CheckCircle } from 'lucide-react';
import Section from '../components/Section';
import Heading from '../components/Heading';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Section id="contact">
      <Heading
        badge="Contact Us"
        title="Get in touch"
        subtitle="Have a question about FormGenius, need help with setup, or want to explore a partnership? We'd love to hear from you."
      />

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 lg:grid-cols-5">
        {/* Form */}
        <motion.div
          className="lg:col-span-3"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          {submitted ? (
            <div className="flex flex-col items-center rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-8 py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10">
                <CheckCircle size={28} className="text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Message sent!</h3>
              <p className="mt-2 max-w-sm text-sm text-gray-400">
                Thank you for reaching out. We'll get back to you within 24 hours at the email you provided.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-lg border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold tracking-wider text-gray-400 uppercase">
                    Name <span className="text-brand-light">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-line bg-glass px-4 py-3 text-sm text-white placeholder-gray-600 outline-none backdrop-blur-sm transition-all duration-300 focus:border-brand/40 focus:ring-2 focus:ring-brand/10"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold tracking-wider text-gray-400 uppercase">
                    Email <span className="text-brand-light">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-line bg-glass px-4 py-3 text-sm text-white placeholder-gray-600 outline-none backdrop-blur-sm transition-all duration-300 focus:border-brand/40 focus:ring-2 focus:ring-brand/10"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wider text-gray-400 uppercase">
                  Subject
                </label>
                <select className="w-full rounded-xl border border-line bg-card px-4 py-3 text-sm text-gray-300 outline-none transition-all duration-300 focus:border-brand/40 focus:ring-2 focus:ring-brand/10">
                  <option value="general">General Inquiry</option>
                  <option value="formgenius">FormGenius Support</option>
                  <option value="feature">Feature Request</option>
                  <option value="bug">Bug Report</option>
                  <option value="pricing">Pricing & Plans</option>
                  <option value="partnership">Partnership</option>
                  <option value="enterprise">Enterprise / Custom</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wider text-gray-400 uppercase">
                  Company
                </label>
                <input
                  type="text"
                  placeholder="Your company name (optional)"
                  className="w-full rounded-xl border border-line bg-glass px-4 py-3 text-sm text-white placeholder-gray-600 outline-none backdrop-blur-sm transition-all duration-300 focus:border-brand/40 focus:ring-2 focus:ring-brand/10"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wider text-gray-400 uppercase">
                  Message <span className="text-brand-light">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell us how we can help..."
                  className="w-full resize-none rounded-xl border border-line bg-glass px-4 py-3 text-sm text-white placeholder-gray-600 outline-none backdrop-blur-sm transition-all duration-300 focus:border-brand/40 focus:ring-2 focus:ring-brand/10"
                />
              </div>

              <button
                type="submit"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand to-brand-light px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition-all duration-300 hover:shadow-xl hover:shadow-brand/30 hover:brightness-110"
              >
                Send Message
                <Send size={14} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </form>
          )}
        </motion.div>

        {/* Contact info cards */}
        <motion.div
          className="space-y-4 lg:col-span-2"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <div className="rounded-2xl border border-line bg-glass p-5 backdrop-blur-sm">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/10 bg-brand/5">
                <Mail size={17} className="text-brand-light" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Email</h4>
                <a
                  href="mailto:contact.appsquad@gmail.com"
                  className="mt-1 block text-sm text-brand-light no-underline transition-colors hover:text-white"
                >
                  contact.appsquad@gmail.com
                </a>
                <p className="mt-0.5 text-xs text-gray-500">
                  For support, sales, and partnerships
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-glass p-5 backdrop-blur-sm">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/10 bg-brand/5">
                <MapPin size={17} className="text-brand-light" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Office</h4>
                <p className="mt-1 text-sm text-gray-400">
                  BTM 2nd Stage, Bengaluru
                </p>
                <p className="text-sm text-gray-400">
                  Karnataka 560076, India
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-glass p-5 backdrop-blur-sm">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/10 bg-brand/5">
                <Clock size={17} className="text-brand-light" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Response Time</h4>
                <p className="mt-1 text-sm text-gray-400">
                  Within 24 hours on business days
                </p>
                <p className="mt-0.5 text-xs text-gray-500">
                  Mon — Fri, 10 AM — 7 PM IST
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-brand/15 bg-brand/[0.03] p-5">
            <h4 className="text-sm font-semibold text-white">Enterprise?</h4>
            <p className="mt-1 text-xs leading-relaxed text-gray-400">
              Need custom integrations, SLA guarantees, or a dedicated account
              manager? We offer tailored plans for enterprise teams.
            </p>
            <a
              href="mailto:contact.appsquad@gmail.com?subject=Enterprise%20Inquiry"
              className="mt-3 inline-flex text-xs font-semibold text-brand-light no-underline transition-colors hover:text-white"
            >
              Contact for Enterprise →
            </a>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
