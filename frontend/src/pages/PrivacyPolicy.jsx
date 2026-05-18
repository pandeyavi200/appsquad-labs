import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const sections = [
  {
    title: '1. Information We Collect',
    content: 'When you install and use formGenius, we may collect the following information:',
    items: [
      '<strong class="text-gray-300">monday.com Account Data:</strong> Your user ID, display name, email address, and account ID as provided by the monday.com SDK and OAuth flow.',
      '<strong class="text-gray-300">Board Data:</strong> Board names, column definitions, group names, board subscriber lists, and item data for the boards where the app is installed. This data is accessed only to render and process forms.',
      '<strong class="text-gray-300">Form Submissions:</strong> Data entered by end users into forms created with the App. This data is stored temporarily to create or update items on your monday.com board.',
      '<strong class="text-gray-300">Usage Data:</strong> Submission counts, form creation timestamps, and plan usage metrics for the Management dashboard.',
      '<strong class="text-gray-300">API Keys:</strong> If you manually provide a monday.com API key, it is encrypted using AES-256 before storage.',
    ],
  },
  {
    title: '2. How We Use Your Information',
    items: [
      'To provide the core functionality of the App: building forms, rendering forms to end users, and submitting data to your monday.com boards.',
      'To authenticate your identity and verify board ownership/subscription.',
      'To display submission statistics and account usage on the Management dashboard.',
      'To enforce plan limits (template count, submission count, feature access).',
      'To provide customer support when you contact us.',
    ],
  },
  {
    title: '3. Data Storage and Security',
    items: [
      'Form templates and submission metadata are stored in a MongoDB database.',
      'API keys are encrypted with AES-256 encryption before being stored.',
      'All communication between the App and our servers uses HTTPS.',
      'We do not store monday.com OAuth tokens on disk; they are held in-memory for the duration of the session.',
      'Form submission data is used only to create or update items on your board and for displaying submission counts. We do not sell or share submission data with third parties.',
    ],
  },
  {
    title: '4. Third-Party Services',
    content: 'The App integrates with the following third-party services:',
    items: [
      '<strong class="text-gray-300">monday.com API:</strong> To read board data and create/update items.',
      '<strong class="text-gray-300">Google reCAPTCHA v3:</strong> To protect forms from spam submissions. Google\'s privacy policy applies to reCAPTCHA usage.',
      '<strong class="text-gray-300">MongoDB Atlas:</strong> For database hosting. Data is stored in compliance with MongoDB\'s security practices.',
    ],
  },
  {
    title: '5. Data Sharing',
    content: 'We do not sell, rent, or share your personal information or form submission data with third parties, except:',
    items: [
      'When required by law or legal process.',
      'To the third-party services listed above, strictly for the App\'s functionality.',
    ],
  },
  {
    title: '6. Data Retention',
    items: [
      'Form templates are retained as long as your account is active or until you delete them.',
      'Submission metadata is retained for the purpose of displaying statistics. Actual item data lives on your monday.com board.',
      'If you uninstall the App, you may request deletion of all associated data by contacting us.',
    ],
  },
  {
    title: '7. Your Rights',
    content: 'You have the right to:',
    items: [
      'Access the data we hold about your account.',
      'Request correction of inaccurate data.',
      'Request deletion of your data.',
      'Uninstall the App at any time, which revokes all OAuth permissions.',
    ],
  },
  {
    title: '8. Children\'s Privacy',
    content: 'The App is not intended for use by children under 16. We do not knowingly collect data from children.',
  },
  {
    title: '9. Changes to This Policy',
    content: 'We may update this Privacy Policy from time to time. The "Last updated" date at the top of this page reflects the most recent revision. Continued use of the App after changes constitutes acceptance of the updated policy.',
  },
  {
    title: '10. Contact Us',
    content: 'If you have questions about this Privacy Policy or wish to exercise your data rights, contact us at:',
    contact: true,
  },
];

export default function PrivacyPolicy() {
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
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">Privacy Policy</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: May 18, 2026</p>

        <div className="mt-8 rounded-2xl border border-line bg-card p-8 sm:p-10">
          <p className="text-sm leading-relaxed text-gray-400">
            This Privacy Policy describes how formGenius ("we", "our", or "the App"), developed by AppSquad Labs, collects, uses, and protects information when you use our monday.com application.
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
                    <li key={j} className="text-sm leading-relaxed text-gray-400 list-disc marker:text-brand/40" dangerouslySetInnerHTML={{ __html: item }} />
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
