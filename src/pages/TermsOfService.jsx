import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const sections = [
  {
    title: '1. Description of Service',
    content: 'formGenius is a form builder application for monday.com that allows users to:',
    items: [
      'Create single-step and multi-step forms connected to monday.com boards.',
      'Collect form submissions that create or update items on monday.com boards.',
      'Share forms via public links with external users.',
      'Customize form design, apply conditional logic, and manage submission settings.',
    ],
  },
  {
    title: '2. Eligibility',
    content: 'You must have an active monday.com account to use the App. The App is intended for use by individuals aged 16 or older. By using the App, you represent that you meet these requirements.',
  },
  {
    title: '3. Account and Access',
    items: [
      'The App authenticates through monday.com\'s OAuth system. You are responsible for maintaining the security of your monday.com account.',
      'Access to the form builder is restricted to board owners and subscribers of the board where the App is installed.',
      'You are responsible for all activity under your account, including forms created and data submitted.',
    ],
  },
  {
    title: '4. Acceptable Use',
    content: 'You agree not to:',
    items: [
      'Use the App to collect sensitive personal data (e.g., government IDs, financial account numbers, health records) without appropriate legal basis and security measures.',
      'Use the App to send spam, phishing attempts, or misleading content through shared form links.',
      'Attempt to reverse-engineer, decompile, or extract source code from the App.',
      'Circumvent plan limits, rate limits, or access controls.',
      'Use the App in any manner that violates monday.com\'s Terms of Service or applicable laws.',
    ],
  },
  {
    title: '5. Plans and Pricing',
    items: [
      'The App offers multiple subscription tiers (Starter, Growth, Pro) with different feature sets and usage limits.',
      'Plan pricing and features are managed through the monday.com Marketplace billing system.',
      'Free plan users are subject to template and submission limits as displayed in the App.',
      'We reserve the right to modify plan features and pricing with reasonable notice.',
    ],
  },
  {
    title: '6. Form Submissions and Data',
    items: [
      'Form submissions are processed and sent to your monday.com board. The App stores submission metadata (timestamps, counts) for dashboard functionality.',
      'You are the data controller for any data collected through forms you create. You are responsible for ensuring your forms comply with applicable data protection laws (e.g., GDPR, CCPA).',
      'If you share a form link publicly, anyone with the link can submit responses. You are responsible for managing access through the App\'s security features (passwords, CAPTCHA, response limits).',
    ],
  },
  {
    title: '7. Intellectual Property',
    items: [
      'The App, including its design, code, and documentation, is the intellectual property of AppSquad Labs.',
      'You retain ownership of all content and data you create or collect using the App.',
      'We grant you a limited, non-exclusive, non-transferable license to use the App for its intended purpose while your subscription is active.',
    ],
  },
  {
    title: '8. Availability and Support',
    items: [
      'We aim to maintain high availability but do not guarantee uninterrupted service. The App depends on monday.com\'s API and infrastructure.',
      'Support is available via the in-app Support modal or by emailing us directly.',
      'Priority support is available on higher-tier plans as described in the Pricing section of the App.',
    ],
  },
  {
    title: '9. Limitation of Liability',
    items: [
      'The App is provided "as is" without warranties of any kind, express or implied.',
      'We are not liable for any data loss, missed submissions, or board data corruption arising from the use of the App, to the maximum extent permitted by law.',
      'Our total liability for any claim related to the App shall not exceed the amount you paid for the App in the 12 months preceding the claim.',
    ],
  },
  {
    title: '10. Termination',
    items: [
      'You may stop using the App at any time by uninstalling it from your monday.com account.',
      'We may suspend or terminate your access if you violate these Terms or if we discontinue the App.',
      'Upon termination, your form templates and submission metadata may be deleted. Item data on your monday.com board is not affected.',
    ],
  },
  {
    title: '11. Changes to Terms',
    content: 'We may update these Terms from time to time. The "Last updated" date at the top reflects the latest revision. Continued use of the App after changes constitutes acceptance of the updated Terms.',
  },
  {
    title: '12. Governing Law',
    content: 'These Terms are governed by the laws of India. Any disputes shall be resolved in the courts of Bangalore, Karnataka, India.',
  },
  {
    title: '13. Contact',
    content: 'For questions about these Terms, contact us at:',
    contact: true,
  },
];

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-surface">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <Link to="/" className="mb-10 inline-flex items-center gap-2 text-sm text-gray-500 no-underline transition-colors hover:text-brand-light">
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="mb-2 inline-block rounded-full border border-brand/20 bg-brand-glow px-3 py-1 text-xs font-medium text-brand-light">
          Legal
        </div>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">Terms of Service</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: May 18, 2026</p>

        <div className="mt-8 rounded-2xl border border-line bg-card p-8 sm:p-10">
          <p className="text-sm leading-relaxed text-gray-400">
            These Terms of Service ("Terms") govern your use of formGenius ("the App"), a monday.com application developed by AppSquad Labs ("we", "our"). By installing or using the App, you agree to these Terms.
          </p>

          {sections.map((section, i) => (
            <div key={i} className="mt-8 first:mt-6">
              <h2 className="text-lg font-semibold text-white">{section.title}</h2>
              {section.content && (
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{section.content}</p>
              )}
              {section.items && (
                <ul className="mt-3 space-y-2.5 pl-5">
                  {section.items.map((item, j) => (
                    <li key={j} className="text-sm leading-relaxed text-gray-400 list-disc marker:text-brand/40">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {section.contact && (
                <div className="mt-3 rounded-xl border border-line bg-glass p-4">
                  <p className="text-sm text-gray-400">
                    <strong className="text-gray-300">Email:</strong>{' '}
                    <a href="mailto:contact.appsquad@gmail.com" className="text-brand-light no-underline hover:underline">
                      contact.appsquad@gmail.com
                    </a>
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-line pt-6 text-center text-xs text-gray-600">
          AppSquad Labs &mdash; Building modern software products
        </div>
      </div>
    </div>
  );
}
