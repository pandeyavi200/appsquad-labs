import {
  Bot, Cloud, Workflow, Code2, TrendingUp,
  FileText, BarChart3, Rocket,
  Zap, Activity, Users, Shield, Clock, RefreshCw,
  Layers, Settings, UserCog, MonitorSmartphone,
  Target, Megaphone, Briefcase, Building2,
  Eye, Lock, Palette, GitBranch, Split,
  Filter, Star, Phone, Mail, Calendar,
  Hash, CheckSquare, ChevronDown, Tag, Upload,
  Globe, Type, AlignLeft, ListChecks, Sparkles,
  MousePointerClick, LayoutDashboard, PenLine,
  ArrowLeftRight, ClipboardCheck, Gauge,
  Copy, FileDown, Save, Smartphone, FolderOpen,
  Search, ArrowRight, Check, GripVertical
} from 'lucide-react';

// ── Company capabilities ──────────────────────────
export const capabilities = [
  { icon: Layers, title: 'SaaS Products', desc: 'Cloud-native platforms designed for reliability, performance, and effortless scaling.' },
  { icon: Workflow, title: 'Workflow Tools', desc: 'Custom workflow engines with conditional logic, routing, and smart orchestration.' },
  { icon: Code2, title: 'Product Engineering', desc: 'Full-stack development with modern frameworks, clean architecture, and best practices.' },
  { icon: Building2, title: 'Enterprise Solutions', desc: 'Secure, compliant, and scalable tools built for enterprise-grade operations.' },
  { icon: TrendingUp, title: 'Growth Platforms', desc: 'Data-driven platforms that help teams acquire, retain, and grow revenue faster.' },
];

// ── Products ecosystem ────────────────────────────
export const products = [
  {
    id: 'formgenius',
    name: 'FormGenius',
    tagline: 'AI-Powered Form Builder for Monday.com',
    description: 'Build powerful, customizable forms connected directly to your Monday.com boards. Collect data, create or update items, and automate workflows — all from one form.',
    status: 'Live',
    statusColor: 'emerald',
    icon: FileText,
    gradient: 'from-brand/20 via-brand/5 to-transparent',
    glow: 'shadow-brand/15',
    featured: true,
  },
  {
    id: 'leadstack',
    name: 'LeadStack',
    tagline: 'Lead Generation & Analytics',
    description: 'Capture, qualify, and route leads automatically with intelligent scoring and real-time analytics.',
    status: 'Coming Soon',
    statusColor: 'blue',
    icon: BarChart3,
    gradient: 'from-blue/20 via-blue/5 to-transparent',
    glow: 'shadow-blue/15',
    featured: false,
  },
  {
    id: 'launchflow',
    name: 'LaunchFlow',
    tagline: 'Product Launch Management',
    description: 'Plan, execute, and measure product launches with automated checklists, timelines, and growth tracking.',
    status: 'In Development',
    statusColor: 'amber',
    icon: Rocket,
    gradient: 'from-amber-500/20 via-amber-500/5 to-transparent',
    glow: 'shadow-amber-500/15',
    featured: false,
  },
];

// ── FormGenius showcase features — PRIME features first ──
export const formGeniusFeatures = [
  {
    tag: 'Templates',
    title: 'Form Templates & Reusability',
    desc: 'Save any form as a reusable template and deploy it across multiple boards in seconds. Build your library of templates for onboarding, feedback, intake, and more — then reuse them without rebuilding from scratch.',
    bullets: [
      'Save any form as a template with one click',
      'Template library with all saved forms',
      'Deploy templates to any board instantly',
      'Save as draft to continue editing later',
      'Duplicate fields with all settings & logic preserved',
      'Download form structure as PDF for offline review',
    ],
    mockup: {
      title: 'Template Library',
      items: [
        { label: 'Client Onboarding', type: 'Template', status: '12 fields' },
        { label: 'Feedback Survey', type: 'Template', status: '8 fields' },
        { label: 'Bug Report Form', type: 'Template', status: '10 fields' },
        { label: 'Employee Intake', type: 'Draft', status: '6 fields' },
        { label: 'Event Registration', type: 'Template', status: '15 fields' },
      ],
    },
  },
  {
    tag: 'Multi-Step',
    title: 'Multi-Step Form Workflows',
    desc: 'Break long forms into guided, step-by-step flows. Assign fields to steps, show progress indicators, validate each step independently, and only allow final submission from the last step.',
    bullets: [
      'Visual step builder with drag-and-drop field assignment',
      'Step-by-step navigation with Next/Previous buttons',
      'Per-step validation — errors caught before advancing',
      'Progress bar with step titles for user guidance',
    ],
    mockup: {
      title: 'Multi-Step Form',
      items: [
        { label: 'Step 1', type: 'Personal Info', status: 'Completed' },
        { label: 'Step 2', type: 'Work Details', status: 'Current' },
        { label: 'Step 3', type: 'Preferences', status: 'Pending' },
        { label: 'Step 4', type: 'Review & Submit', status: 'Pending' },
      ],
    },
  },
  {
    tag: 'Item Updates',
    title: 'Show Assigned Items to Update',
    desc: 'Not just creating — let users pick existing Monday.com items from a searchable dropdown and update them directly through the form. Filter items by column values so users only see what is relevant to them.',
    bullets: [
      'Searchable item selector with pagination (15 per page)',
      'Filter visible items by people or status column',
      'Pre-fill form with existing item data automatically',
      'Update item columns, rename items, or add sub-items',
    ],
    mockup: {
      title: 'Item Selector — Update Mode',
      items: [
        { label: 'Client: Acme Corp', type: 'Status', status: 'In Progress' },
        { label: 'Client: Globex Inc', type: 'Status', status: 'Review' },
        { label: 'Client: Initech LLC', type: 'Status', status: 'Active' },
        { label: 'Client: Umbrella Co', type: 'Status', status: 'Onboarding' },
        { label: '+ Create New Item', type: 'Action', status: 'Insert Mode' },
      ],
    },
  },
  {
    tag: 'Advanced Conditions',
    title: 'Advanced Conditional Logic',
    desc: 'Show or hide any field based on complex rules. Chain multiple conditions with AND/OR operators, use 7 comparison operators, and build dynamic forms that adapt to every user response.',
    bullets: [
      'Show/hide fields based on any other field value',
      'AND/OR condition chaining for complex rule sets',
      '7 operators: equals, not_equals, contains, is_empty, is_not_empty, less_than, greater_than',
      'Works across dropdowns, status, tags, numbers, checkboxes, ratings',
    ],
    mockup: {
      title: 'Conditional Logic Builder',
      items: [
        { label: 'IF Department', type: 'equals', status: '"Engineering"' },
        { label: 'AND Role Level', type: 'greater_than', status: '"3"' },
        { label: 'THEN Show', type: 'field', status: 'Team Size' },
        { label: 'THEN Show', type: 'field', status: 'Tech Stack' },
        { label: 'ELSE Hide', type: 'field', status: 'Manager Name' },
      ],
    },
  },
  {
    tag: 'Form Builder',
    title: '16+ Field Types with Smart Mapping',
    desc: 'Build forms with every field type you need — all auto-mapped to Monday.com columns. Drag to reorder, configure inline, duplicate with one click, and preview on desktop or mobile instantly.',
    bullets: [
      'Text, Long Text, Email, Phone, Number, Date, Hour, Week',
      'Dropdown, Status, Tags — all with multi-select support',
      'Rating (1-5 stars), Checkbox, People picker, World Clock',
      'File upload with direct Monday.com file column sync',
    ],
    mockup: {
      title: 'Field Palette',
      items: [
        { label: 'Full Name', type: 'Text', status: 'Required' },
        { label: 'Email Address', type: 'Email', status: 'Validated' },
        { label: 'Department', type: 'Dropdown', status: 'Multi-select' },
        { label: 'Satisfaction', type: 'Rating', status: '1-5 Stars' },
        { label: 'Resume', type: 'File Upload', status: 'Max 10MB' },
      ],
    },
  },
  {
    tag: 'Branding & Security',
    title: 'Custom Branding & Enterprise Security',
    desc: 'Make forms look like yours — custom colors, 6 font families, logo uploads. Then lock them down with password protection, reCAPTCHA, time-range availability, response limits, and board-owner editing restrictions.',
    bullets: [
      'Custom primary color, background color, and font family',
      'Logo upload (PNG/JPG/SVG) or external logo URL',
      'Password protection & Google reCAPTCHA v2',
      'Time-range availability windows & max response caps',
    ],
    mockup: {
      title: 'Settings Overview',
      items: [
        { label: 'Brand Color', type: 'Design', status: '#7C3AED' },
        { label: 'Logo', type: 'Design', status: 'company-logo.svg' },
        { label: 'Password', type: 'Security', status: 'Enabled' },
        { label: 'reCAPTCHA', type: 'Security', status: 'Active' },
        { label: 'Available Until', type: 'Restriction', status: 'Jun 30' },
      ],
    },
  },
];

// ── FormGenius feature grid — PRIME features first ──
export const formGeniusGrid = [
  // ★ Prime differentiators
  { icon: FolderOpen, title: 'Form Templates', desc: 'Save any form as a reusable template. Build once, deploy across boards instantly.', prime: true },
  { icon: ListChecks, title: 'Multi-Step Forms', desc: 'Break forms into guided steps with per-step validation and progress tracking.', prime: true },
  { icon: ArrowLeftRight, title: 'Update Assigned Items', desc: 'Show assigned items in a searchable dropdown — update existing records, not just create new ones.', prime: true },
  { icon: Split, title: 'Advanced Conditions', desc: 'AND/OR logic with 7 operators. Dynamic forms that adapt to every response.', prime: true },
  { icon: FileDown, title: 'PDF Export', desc: 'Download your form layout as a printable PDF for offline review or approvals.', prime: true },
  { icon: Gauge, title: 'Lowest Pricing', desc: 'Start free, then just $12/mo. The most affordable form builder for Monday.com.', prime: true },
  // All other features
  { icon: Copy, title: 'Field Duplication', desc: 'Duplicate any field with all its settings, options, and logic in one click.' },
  { icon: Save, title: 'Save as Draft', desc: 'Save work-in-progress forms as drafts and continue editing later.' },
  { icon: GripVertical, title: 'Drag & Drop Reorder', desc: 'Rearrange fields instantly by dragging them to any position.' },
  { icon: Layers, title: 'Sub-Item Support', desc: 'Create sub-items on parent items directly from form submissions.' },
  { icon: Filter, title: 'URL Prefill', desc: 'Auto-fill fields via URL parameters matching field ID, column ID, or label.' },
  { icon: Upload, title: 'File Uploads', desc: 'Accept file attachments uploaded directly to Monday.com file columns.' },
  { icon: Palette, title: 'Custom Branding', desc: 'Custom colors, 6 font families, and logo uploads to match your brand.' },
  { icon: Lock, title: 'Password Protection', desc: 'Require a password before users can access or submit a form.' },
  { icon: Shield, title: 'reCAPTCHA v2', desc: 'Google reCAPTCHA integration to prevent spam submissions.' },
  { icon: Clock, title: 'Time-Range Availability', desc: 'Limit when forms are active with configurable start and end date/time.' },
  { icon: Users, title: 'People Picker', desc: 'Searchable multi-select of board subscribers for people columns.' },
  { icon: Star, title: 'Star Ratings', desc: '1-5 star rating field mapped to Monday.com rating columns.' },
  { icon: Tag, title: 'Tags & Dropdowns', desc: 'Multi-select tags and searchable dropdowns with option management.' },
  { icon: Eye, title: 'Desktop & Mobile Preview', desc: 'Preview forms at desktop (full) and mobile (375px) widths before publishing.' },
  { icon: ClipboardCheck, title: 'Submission Tracking', desc: 'Track all responses with timestamps, IP logging, and submission counts.' },
  { icon: Search, title: 'Item Search & Filter', desc: 'Searchable item selector with pagination (15/page) for update mode.' },
  { icon: Smartphone, title: 'Fully Responsive', desc: 'Forms render beautifully on any device — desktop, tablet, or phone.' },
  { icon: Settings, title: 'Board Owner Restriction', desc: 'Lock form editing to board owners only for team governance.' },
];

// ── How to Use FormGenius (step-by-step) ──
export const howToUseSteps = [
  {
    step: '01',
    title: 'Install & Connect',
    description: 'Install FormGenius from the Monday.com Marketplace. Authorize via OAuth — the app connects to your boards instantly.',
    details: ['One-click install from marketplace', 'OAuth 2.0 secure authentication', 'Automatic board detection'],
    icon: Zap,
  },
  {
    step: '02',
    title: 'Build Your Form',
    description: 'Open the Form Builder from any board view. Drag and drop from 16+ field types. Each field auto-maps to your Monday.com columns.',
    details: ['Drag & drop field palette', 'Auto column-type mapping', 'Inline label editing & reordering'],
    icon: PenLine,
  },
  {
    step: '03',
    title: 'Configure Settings',
    description: 'Set up conditional logic, multi-step flows, custom branding, security restrictions, and submission behavior from the settings panels.',
    details: ['Build, Design, and Restrictions tabs', 'Enable prefill, captcha, time limits', 'Custom success message & redirect URL'],
    icon: Settings,
  },
  {
    step: '04',
    title: 'Share & Collect',
    description: 'Preview your form, then share the public URL. Submissions automatically create or update items on your connected Monday.com board.',
    details: ['Public form URL for anyone', 'Prefill via URL parameters', 'Real-time Monday.com item creation'],
    icon: MousePointerClick,
  },
  {
    step: '05',
    title: 'Track & Manage',
    description: 'Monitor submissions from the dashboard. View response data, track counts, manage templates, and export data from one central view.',
    details: ['Submission list with all responses', 'Form template library', 'Account-wide form management'],
    icon: LayoutDashboard,
  },
];

// ── Why AppSquad Labs ──
export const whyUs = [
  { value: 'Product', label: 'First Mindset', desc: 'Every decision starts with user value, not technology hype.' },
  { value: 'Fast', label: 'Execution', desc: 'We ship working products in weeks, iterate fast, and listen closely.' },
  { value: 'Scalable', label: 'Architecture', desc: 'Cloud-native, secure, and built to handle real-world growth.' },
  { value: 'Modern', label: 'Tech Stack', desc: 'React, Node.js, MongoDB, and smart integrations — no legacy baggage.' },
  { value: 'Bengaluru', label: 'Based Team', desc: 'A focused team in India building products for global users.' },
];

// ── Pricing plans (formGenius) ──
export const pricingPlans = [
  {
    name: 'Free',
    price: '0',
    period: '/mo',
    description: 'Try FormGenius with basic features. Perfect for getting started.',
    features: [
      '1 form template',
      '20 submissions/month',
      'All 16+ field types',
      'Conditional logic',
      'File uploads',
      'Custom branding',
      'reCAPTCHA protection',
    ],
    cta: 'Start Free',
    popular: false,
  },
  {
    name: 'Starter',
    price: '12',
    period: '/mo',
    description: 'For small teams getting more done with forms.',
    features: [
      '2 form templates',
      '100 submissions/month',
      'Everything in Free',
      'Group targeting',
      'URL prefill',
      'Password protection',
      'Email support',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Growth',
    price: '25',
    period: '/mo',
    description: 'For growing teams that need advanced workflows.',
    features: [
      '5 form templates',
      '500 submissions/month',
      'Everything in Starter',
      'Multi-step forms',
      'Time-range availability',
      'Response limits',
      'Priority support',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    price: '49',
    period: '/mo',
    description: 'Best for teams running complex form operations.',
    features: [
      '10 form templates',
      '2,000 submissions/month',
      'Everything in Growth',
      'Sub-item creation',
      'Advanced conditional logic',
      'PDF export',
      'Form duplication',
      'Template library',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Premium',
    price: '99',
    period: '/mo',
    description: 'For large teams with heavy form usage.',
    features: [
      '20 form templates',
      '5,000 submissions/month',
      'Everything in Pro',
      'Board owner restrictions',
      'IP tracking',
      'Dedicated support',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Unlimited everything. Built for scale.',
    features: [
      'Unlimited templates',
      'Unlimited submissions',
      'Everything in Premium',
      'Custom SLA',
      'Dedicated account manager',
      'Custom integrations',
      'On-boarding support',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];
