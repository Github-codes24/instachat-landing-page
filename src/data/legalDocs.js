export const CONTACT_DETAILS = [
  ['Company / Platform Name', 'InstaChat (Talentrise Technokrate Private Limited)'],
  ['Email', 'info@talentrisetechnokrate.com'],
  ['Phone', '+91-98232 08362'],
  [
    'Address',
    '4th floor , F. No 2, Prince Complex, Aprt, Chatrapati Nagar, Nagpur, Maharashtra 440015',
  ],
  ['Website', 'https://instachat-user.netlify.app/'],
]

export const LEGAL_DOCS = {
  terms: {
    path: '/terms-of-service',
    eyebrow: 'LEGAL & COMPLIANCE DOCUMENTATION',
    title: 'Terms of Service for InstaChat',
    intro: [
      'Welcome to InstaChat ("we", "our", or "us"). These Terms of Service ("Terms") govern your access to and use of the InstaChat multi-tenant SaaS platform, web application, developer APIs, and WhatsApp Business integration services (collectively, the "Services").',
      'By registering an account, accessing, or using the Services, you agree to be bound by these Terms. If you are using the Services on behalf of a business or organization, you represent that you have the authority to bind that entity to these Terms.',
    ],
    sections: [
      {
        heading: '1. Eligibility & Account Registration',
        bullets: [
          'You must be at least 18 years old and legally capable of entering into a binding agreement to use InstaChat.',
          'You agree to provide accurate, complete, and up-to-date information during onboarding, including business details, contact information, and required KYC documents (such as GST Certificate, PAN Card, Business Registration, and Address Proof).',
          'Account Approval: New vendor accounts remain in Pending Approval and Inactive status until reviewed and approved by an administrator. Full access to messaging, campaigns, and automation modules requires an Approved and Active account.',
          'You are responsible for maintaining the confidentiality of your login credentials, API keys, and workspace access for your team members.',
        ],
      },
      {
        heading: '2. Meta WhatsApp Cloud API Compliance',
        body: 'InstaChat connects to your WhatsApp Business Account through the official Meta WhatsApp Cloud API. By using these features, you agree that:',
        bullets: [
          'You will comply with all Meta terms and policies, including the WhatsApp Business Terms of Service and WhatsApp Business Messaging Policy.',
          'You must obtain explicit opt-in consent from recipients before sending promotional, bulk, or automated WhatsApp messages.',
          'Meta reserves the sole right to approve, reject, pause, or restrict message templates, phone numbers, or WhatsApp Business Accounts. InstaChat is not liable for account bans, rate limits, or message failures imposed by Meta.',
        ],
      },
      {
        heading: '3. Acceptable Use Policy',
        body: 'You agree not to use the Services to:',
        orderedBullets: [
          'Send unsolicited spam, bulk harassment, phishing, deceptive, or fraudulent messages.',
          'Transmit unlawful, abusive, defamatory, obscene, or infringing content, or content promoting illegal goods or services.',
          "Bypass rate limits, reverse-engineer platform code, or attempt unauthorized access to other tenants' workspaces, data, or APIs.",
          'Upload malicious files, viruses, or scripts through media uploads, webhooks, or contact imports.',
        ],
      },
      {
        heading: '4. Subscriptions, Payments & Billing',
        bullets: [
          'Access to certain features, message volumes, or team seats requires a paid subscription plan.',
          'Payments and subscription renewals are processed through third-party payment gateways (such as Razorpay). All applicable taxes (including GST) are payable as stated at checkout.',
          'Meta conversation/messaging charges (if billed separately or passed through) are the responsibility of the vendor according to the selected plan.',
          'Fees are generally non-refundable unless otherwise required by applicable law or expressly stated in a written agreement.',
        ],
      },
      {
        heading: '5. Data Ownership & Privacy',
        bullets: [
          'You retain ownership of all contacts, message templates, media files, and customer data you upload or generate within your workspace.',
          'You grant InstaChat a limited, non-exclusive license to host, process, transmit, and display your data solely as necessary to provide, secure, and maintain the Services.',
          'Our collection and use of personal and business information are governed by our Privacy Policy.',
        ],
      },
      {
        heading: '6. Suspension & Termination',
        body: 'We reserve the right to deactivate, suspend, or terminate your account (temporarily or permanently) with or without notice if:',
        bullets: [
          'You violate these Terms, our Acceptable Use Policy, or Meta WhatsApp Business policies.',
          'Your KYC documents are found to be invalid, fraudulent, or incomplete.',
          'Your subscription payment fails or remains overdue beyond the grace period.',
          'We are required to do so by law or a regulatory authority.',
        ],
        afterBody:
          'Upon termination, your right to access the Services ceases immediately. Data deletion and retention will follow our Privacy Policy.',
      },
      {
        heading: '7. Intellectual Property',
        body: 'All platform software, UI designs, APIs, trademarks, logos, and documentation belonging to InstaChat are the exclusive intellectual property of Talentrise Technokrate Private Limited. Nothing in these Terms grants you ownership rights in the Services.',
      },
      {
        heading: '8. Disclaimers & Limitation of Liability',
        bullets: [
          'The Services are provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied, including uninterrupted or error-free operation.',
          'To the maximum extent permitted by law, InstaChat shall not be liable for any indirect, incidental, special, or consequential damages, including loss of profits, data, or business opportunities arising from your use of the Services or third-party integrations (such as Meta APIs or payment gateways).',
        ],
      },
      {
        heading: '9. Indemnification',
        body: 'You agree to indemnify and hold harmless InstaChat, its owners, affiliates, and employees from any claims, damages, penalties, or legal expenses arising out of your misuse of the Services, violation of these Terms, or failure to obtain recipient consent for messaging.',
      },
      {
        heading: '10. Governing Law & Changes to Terms',
        bullets: [
          'These Terms are governed by the laws of India, and any disputes shall be subject to the exclusive jurisdiction of the courts in Nagpur, Maharashtra, India.',
          'We may update these Terms from time to time. Continued use of the Services after changes are posted constitutes acceptance of the updated Terms.',
        ],
      },
      {
        heading: '11. Contact Information',
        body: 'For questions regarding these Terms of Service, please contact us:',
        hasContactTable: true,
      },
    ],
  },
  privacy: {
    path: '/privacy-policy',
    eyebrow: 'LEGAL & COMPLIANCE DOCUMENTATION',
    title: 'Privacy Policy for InstaChat',
    intro: [
      'Welcome to InstaChat ("we," "our," or "us"). We are committed to protecting the privacy and security of the personal and business information of our users, vendors, administrators, and their end-customers ("you," "your"). This Privacy Policy explains how we collect, use, store, share, and protect information when you access or use the InstaChat platform, web application, APIs, and WhatsApp Business integration services (collectively, the "Services").',
      'By accessing or using InstaChat, you agree to the collection and use of information in accordance with this Privacy Policy.',
    ],
    sections: [
      {
        heading: '1. Information We Collect',
        subsections: [
          {
            subheading: 'A. Account & Vendor Information',
            body: 'When you register as a vendor or are onboarded by an administrator, we collect:',
            bullets: [
              'Personal & Contact Details: First name, last name, username, email address, login credentials (stored as hashed passwords), mobile number, and WhatsApp number.',
              'Business Information: Company/business name, industry, business type, website URL, business address (city, state, country), GST number, and registration number (CIN/LLPIN).',
              'KYC & Compliance Documents: Uploaded documents such as GST Certificate, PAN Card, Business Registration, and Address Proof.',
              'Payment & Banking Information: Account holder name, bank name, account number, IFSC code, branch details, UPI ID, and UPI QR code image (for billing, settlements, or payouts).',
            ],
          },
          {
            subheading: 'B. WhatsApp Business & Messaging Data',
            body: 'When you connect your WhatsApp Business Account via the Meta WhatsApp Cloud API, we process:',
            bullets: [
              'Contacts & Groups: Names, phone numbers, tags, custom fields, and group details uploaded or synced by vendors.',
              'Messages & Media: Inbound and outbound message logs, bulk campaign content, message templates, delivery/read status webhooks, and media files (images, PDFs, audio, video) sent or received through the platform.',
              'Automation & Bot Data: Bot flow configurations, chat routing rules, and team member activity logs.',
            ],
          },
          {
            subheading: 'C. Technical & Usage Data',
            body: 'We automatically collect certain technical information to maintain and secure the platform:',
            bullets: [
              'IP address, browser type, device information, and operating system.',
              'Session tokens, push notification device tokens (for browser/mobile alerts), and login/activity timestamps.',
            ],
          },
        ],
      },
      {
        heading: '2. How We Use Your Information',
        body: 'We use the collected information to:',
        orderedBullets: [
          'Provide, operate, and maintain the InstaChat multi-tenant SaaS platform.',
          'Verify vendor onboarding requests, KYC documents, and manage account approvals (Pending Approval, Approved, Active, Inactive, Suspended).',
          'Enable WhatsApp Business API messaging, campaign scheduling, contact management, and automated bot flows.',
          'Send transactional notifications, security alerts, push notifications, and support ticket updates.',
          'Monitor platform security, prevent fraud or unauthorized access, and comply with applicable legal obligations.',
          'Improve our Services, troubleshoot technical issues, and provide customer support.',
        ],
      },
      {
        heading: '3. Meta WhatsApp Cloud API & Third-Party Services',
        body: 'InstaChat integrates with third-party service providers to deliver its features:',
        bullets: [
          "Meta Platforms, Inc. (WhatsApp Cloud API & Facebook Login for Business): Message delivery, webhook processing, and WhatsApp Business Account onboarding are governed by Meta's Privacy Policy and WhatsApp Business Terms.",
          'Cloud Storage & Hosting: Media files, KYC documents, and database records are securely stored using third-party cloud infrastructure providers.',
          'Payment Gateways (e.g., Razorpay): Subscription billing and payment webhooks are processed securely through third-party payment processors; we do not store full credit/debit card numbers on our servers.',
        ],
      },
      {
        heading: '4. Data Sharing & Disclosure',
        body: "We do not sell or rent your personal data or your customers' contact lists to third parties. We share information only in the following cases:",
        bullets: [
          'With Service Providers: Trusted vendors (hosting, cloud storage, payment gateways, Meta APIs) who help us operate the Services under strict confidentiality obligations.',
          'Within Multi-Tenant Workspaces: Vendor admins and authorized team members can access data strictly belonging to their own workspace according to role-based permissions.',
          'Legal Compliance: When required by law, court order, or government authorities to protect rights, property, or safety.',
        ],
      },
      {
        heading: '5. Data Security',
        body: 'We implement industry-standard technical and organizational safeguards to protect your data, including:',
        bullets: [
          'Password hashing (using bcryptjs) and token-based authentication (JWT).',
          'Role-based access control (RBAC) isolating Admin, Vendor, and Team Member data.',
          'Encrypted data transmission over HTTPS/TLS and secure webhook verification.',
        ],
        afterBody:
          'However, no method of electronic storage or transmission over the internet is 100% secure, and we cannot guarantee absolute security.',
      },
      {
        heading: '6. Data Retention & Deletion',
        bullets: [
          'We retain account, KYC, messaging, and activity log data for as long as your account remains active or as necessary to provide the Services and fulfill legal, tax, or compliance requirements.',
          'Account & Data Deletion Requests: Vendors or users may request deletion of their account or associated personal data by contacting us at info@talentrisetechnokrate.com. Soft-deleted records are permanently purged in accordance with our retention schedule and applicable laws.',
        ],
      },
      {
        heading: '7. Your Rights',
        body: 'Depending on your jurisdiction (including applicable Indian data protection laws such as the Digital Personal Data Protection Act, 2023), you have the right to:',
        bullets: [
          'Access and review the personal information we hold about you.',
          'Request correction or updates to inaccurate or incomplete information.',
          'Withdraw consent for optional communications or push notifications.',
          'Request deletion of your personal data, subject to legal and contractual obligations.',
        ],
      },
      {
        heading: "8. Children's Privacy",
        body: 'InstaChat is a B2B SaaS platform intended for use by businesses and individuals aged 18 and above. We do not knowingly collect personal information from anyone under 18 years of age.',
      },
      {
        heading: '9. Changes to This Privacy Policy',
        body: 'We may update this Privacy Policy from time to time to reflect changes in our features, legal requirements, or Meta platform policies. Any updates will be posted on this page with a revised "Last Updated" date.',
      },
      {
        heading: '10. Contact Us',
        body: 'If you have any questions, concerns, or requests regarding this Privacy Policy or your data, please contact us:',
        hasContactTable: true,
      },
    ],
  },
}
