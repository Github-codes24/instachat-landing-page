export const NAV_ITEMS = [
  {
    key: 'product',
    label: 'Product',
    href: '#chatbot',
    hasChevron: true,
    megaMenu: {
      eyebrow: 'PRODUCT SUITE',
      title: 'Complete WhatsApp Business API Platform',
      description:
        'Automate support, run bulk broadcasts, and convert leads directly on WhatsApp.',
      primaryCta: { label: 'Book a Demo', action: 'enquiry' },
      secondaryCta: { label: 'Explore Product', href: '#chatbot' },
      columns: [
        {
          heading: 'Core Products',
          links: [
            { label: 'AI Chatbot', href: '#chatbot' },
            { label: 'Bulk Campaigns', href: '#campaigns' },
            { label: 'Lead Management', href: '#features' },
          ],
        },
        {
          heading: 'Automation & Scale',
          links: [
            { label: 'Smart Workflows', href: '#how-it-works' },
            { label: 'Multi-Agent Inbox', href: '#features' },
            { label: 'Meta Verified API', href: '#trusted-by' },
          ],
        },
        {
          heading: 'Analytics & Logs',
          links: [
            { label: 'Campaign Analytics', href: '#campaigns' },
            { label: 'Delivery Reports', href: '#features' },
            { label: 'Template Manager', href: '#campaigns' },
          ],
        },
      ],
      promo: {
        title: 'Launch in 10 minutes',
        description:
          'Connect your official WhatsApp Business number with zero coding.',
        ctaLabel: 'Enquire Now',
        action: 'enquiry',
      },
    },
  },
  {
    key: 'features',
    label: 'Features',
    href: '#features',
    megaMenu: {
      eyebrow: 'FEATURES',
      title: 'Built for sales, support & marketing teams',
      description:
        'Everything your business needs to sell, support, and grow from one unified dashboard.',
      primaryCta: { label: 'View All Features', href: '#features' },
      secondaryCta: { label: 'Request Demo', action: 'enquiry' },
      columns: [
        {
          heading: 'AI & Automation',
          links: [
            { label: '24/7 AI Chatbot', href: '#chatbot' },
            { label: 'No-Code Flow Builder', href: '#how-it-works' },
            { label: 'Auto Follow-Ups', href: '#features' },
          ],
        },
        {
          heading: 'Campaigns & CRM',
          links: [
            { label: 'Personalized Broadcasts', href: '#campaigns' },
            { label: 'Contact Segmentation', href: '#campaigns' },
            { label: 'Lead Pipeline', href: '#features' },
          ],
        },
        {
          heading: 'Team & Compliance',
          links: [
            { label: 'Multi-Agent Inbox', href: '#features' },
            { label: 'Role-Based Access', href: '#features' },
            { label: 'Green Tick Ready', href: '#features' },
          ],
        },
      ],
      promo: {
        title: 'See InstaChat in action',
        description:
          'Get a personalized walkthrough tailored to your business use case.',
        ctaLabel: 'Schedule Demo',
        action: 'enquiry',
      },
    },
  },
  {
    key: 'integrations',
    label: 'Integrations',
    href: '#integrations',
    megaMenu: {
      eyebrow: 'INTEGRATIONS',
      title: 'Connect WhatsApp with your existing stack',
      description:
        'Sync leads, orders, and customer updates seamlessly via native apps & webhooks.',
      primaryCta: { label: 'All Integrations', href: '#integrations' },
      secondaryCta: { label: 'API & Webhooks', href: '#integrations' },
      columns: [
        {
          heading: 'E-Commerce & Payments',
          links: [
            { label: 'Shopify', href: '#integrations' },
            { label: 'WooCommerce', href: '#integrations' },
            { label: 'Razorpay', href: '#integrations' },
          ],
        },
        {
          heading: 'CRM & Productivity',
          links: [
            { label: 'HubSpot & Zoho', href: '#integrations' },
            { label: 'Google Sheets', href: '#integrations' },
            { label: 'Zapier', href: '#integrations' },
          ],
        },
        {
          heading: 'Developer Tools',
          links: [
            { label: 'REST APIs', href: '#integrations' },
            { label: 'Real-time Webhooks', href: '#integrations' },
            { label: 'Custom Triggers', href: '#how-it-works' },
          ],
        },
      ],
      promo: {
        title: 'Need a custom integration?',
        description:
          'Our team helps you connect your ERP, CRM, or custom backend.',
        ctaLabel: 'Talk to Us',
        action: 'enquiry',
      },
    },
  },
  {
    key: 'pricing',
    label: 'Pricing',
    href: '#pricing',
    megaMenu: {
      eyebrow: 'PRICING',
      title: 'Simple, transparent plans for every stage',
      description:
        'Start small or scale to millions of messages with zero hidden markup.',
      primaryCta: { label: 'Compare Plans', href: '#pricing' },
      secondaryCta: { label: 'Custom Quote', action: 'enquiry' },
      columns: [
        {
          heading: 'Plans',
          links: [
            { label: 'Starter — ₹999/mo', href: '#pricing', plan: 'Starter' },
            { label: 'Growth — ₹2,499/mo', href: '#pricing', plan: 'Growth' },
            { label: 'Enterprise — Custom', href: '#pricing', plan: 'Enterprise' },
          ],
        },
        {
          heading: 'Included in All Plans',
          links: [
            { label: 'Official WhatsApp API', href: '#pricing' },
            { label: 'AI Chatbot & Flows', href: '#pricing' },
            { label: 'Bulk Broadcasting', href: '#pricing' },
          ],
        },
        {
          heading: 'Billing & Support',
          links: [
            { label: 'Save 20% Yearly', href: '#pricing' },
            { label: 'Dedicated Onboarding', href: '#pricing' },
            { label: 'Pricing FAQ', href: '#faq' },
          ],
        },
      ],
      promo: {
        title: 'Not sure which plan fits?',
        description:
          'Tell us your monthly volume and we will recommend the best tier.',
        ctaLabel: 'Get Plan Advice',
        action: 'enquiry',
      },
    },
  },
  {
    key: 'blog',
    label: 'Blog',
    href: '#faq',
    megaMenu: {
      eyebrow: 'RESOURCES & BLOG',
      title: 'Guides to master WhatsApp marketing',
      description:
        'Playbooks, template best practices, and automation tips from our team.',
      primaryCta: { label: 'Read FAQs', href: '#faq' },
      secondaryCta: { label: 'How It Works', href: '#how-it-works' },
      columns: [
        {
          heading: 'Popular Guides',
          links: [
            { label: 'WhatsApp API Setup Guide', href: '#how-it-works' },
            { label: 'High-Converting Templates', href: '#campaigns' },
            { label: 'AI Chatbot Best Practices', href: '#chatbot' },
          ],
        },
        {
          heading: 'Use Cases',
          links: [
            { label: 'E-Commerce Order Alerts', href: '#integrations' },
            { label: 'Lead Qualification Flows', href: '#features' },
            { label: 'Re-engagement Campaigns', href: '#campaigns' },
          ],
        },
        {
          heading: 'Help & Support',
          links: [
            { label: 'Common Questions (FAQ)', href: '#faq' },
            { label: 'Talk to Sales', action: 'enquiry' },
            { label: 'How It Works', href: '#how-it-works' },
          ],
        },
      ],
      promo: {
        title: 'Want our WhatsApp playbook?',
        description:
          'Connect with our specialists for templates & campaign strategy.',
        ctaLabel: 'Enquire Now',
        action: 'enquiry',
      },
    },
  },
]
