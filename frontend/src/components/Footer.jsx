import { Globe, GitBranch, Link, Mail, MapPin, Phone } from 'lucide-react';

const footerLinks = {
  Products: [
    { label: 'FormGenius', href: '#formgenius' },
    { label: 'LeadStack (Soon)', href: '#products' },
    { label: 'LaunchFlow (Soon)', href: '#products' },
  ],
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
    { label: 'Careers', href: '#' },
  ],
  Resources: [
    { label: 'Documentation', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
};

const socials = [
  { icon: Globe, href: '#', label: 'Website' },
  { icon: GitBranch, href: '#', label: 'GitHub' },
  { icon: Link, href: '#', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:contact.appsquad@gmail.com', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand + Contact */}
          <div className="col-span-1 sm:col-span-2">
            <a href="#" className="flex items-center gap-2.5 no-underline">
              <img src="/logo.svg" alt="AppSquad Labs" className="h-9 w-9" />
              <span className="text-[15px] font-semibold text-white">AppSquad Labs</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-500">
              Building modern software products that help teams work smarter.
              From Monday.com apps to custom SaaS platforms.
            </p>

            <div className="mt-5 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <Mail size={14} className="mt-0.5 shrink-0 text-gray-500" />
                <a href="mailto:contact.appsquad@gmail.com" className="text-sm text-gray-400 no-underline transition-colors hover:text-white">
                  contact.appsquad@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin size={14} className="mt-0.5 shrink-0 text-gray-500" />
                <span className="text-sm text-gray-500">
                  BTM 2nd Stage, Bengaluru,<br />
                  Karnataka 560076, India
                </span>
              </div>
            </div>

            <div className="mt-5 flex gap-2.5">
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-glass text-gray-500 transition-all duration-300 hover:border-brand/20 hover:bg-brand/5 hover:text-brand-light">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, items]) => (
            <div key={group}>
              <h4 className="mb-4 text-[11px] font-semibold tracking-widest text-gray-400 uppercase">{group}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="text-sm text-gray-500 no-underline transition-colors hover:text-gray-300">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} AppSquad Labs. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Made with care in Bengaluru, India
          </p>
        </div>
      </div>
    </footer>
  );
}
