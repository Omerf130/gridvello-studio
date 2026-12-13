import 'server-only';

export type PolicyBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'bullet-list'; items: string[] };

export type PolicySection = { id: string; heading: string; blocks: PolicyBlock[] };
export type Policy = {
  slug: 'license' | 'refund-policy' | 'support-policy' | 'privacy-policy' | 'terms-of-service';
  title: string;
  footerLabel: string;
  description: string;
  status: 'draft' | 'published';
  sections: PolicySection[];
  closing?: string;
};

type InternalPolicyReviewRecord = {
  confirmedFacts: readonly string[];
  ownerApproval: string;
  reviewRecommendations: readonly string[];
  unresolvedIssues?: readonly string[];
  publicationBlockers: readonly string[];
};

export type RequiredLegalIdentity = {
  legalName?: string | null;
  registeredBusinessName?: string | null;
  legalOwner?: string | null;
  businessType?: string | null;
  businessAddress?: string | null;
  contactEmail?: string | null;
  businessIdentityStatement?: string | null;
};

export const policyOperatorIdentity: RequiredLegalIdentity = {
  legalName: 'Omer Faclieru',
  registeredBusinessName: 'Weblio',
  legalOwner: 'Omer Faclieru',
  businessType: 'Sole Proprietorship',
  businessAddress: '6 Admonit HaHoresh Street, Ramat Ishay, 3009500, Israel',
  contactEmail: 'gridvellostudio@gmail.com',
  businessIdentityStatement: 'Gridvello Studio is a brand operated by Omer Faclieru, doing business as Weblio, a sole proprietorship registered in Israel.',
};

const legalIdentityDisclosure: PolicyBlock[] = [
  { type: 'paragraph', text: policyOperatorIdentity.businessIdentityStatement! },
  { type: 'paragraph', text: `Registered business name: ${policyOperatorIdentity.registeredBusinessName}.` },
  { type: 'paragraph', text: `Legal owner: ${policyOperatorIdentity.legalOwner}.` },
  { type: 'paragraph', text: `Business type: ${policyOperatorIdentity.businessType}.` },
  { type: 'paragraph', text: `Business address: ${policyOperatorIdentity.businessAddress}.` },
  { type: 'paragraph', text: `Contact email: ${policyOperatorIdentity.contactEmail}.` },
];

export const policies: Policy[] = [
  {
    slug: 'license',
    title: 'Gridvello Studio — Standard Template License',
    footerLabel: 'Template License',
    description: 'Standard license terms for Gridvello Studio website templates.',
    status: 'published',
    sections: [
      { id: 'license-grant', heading: '1. License Grant', blocks: [
        { type: 'paragraph', text: 'By purchasing a template from Gridvello Studio, you receive a non-exclusive, single-use commercial license to use the template for one website project.' },
        { type: 'paragraph', text: 'This license is granted for a one-time payment and does not expire, provided that you comply with its terms.' },
      ] },
      { id: 'permitted-use', heading: '2. Permitted Use', blocks: [
        { type: 'paragraph', text: 'You are allowed to:' },
        { type: 'bullet-list', items: [
          'Use the template for one personal or commercial website.',
          'Create a website for a single client.',
          'Modify, customize, and adapt the template to suit your project.',
          'Change layouts, colors, typography, images, and content.',
          'Remove Gridvello Studio branding and attribution.',
          'Transfer the completed website to your client for continued use within the licensed project.',
          'Use the included visual assets within the licensed website, subject to applicable third-party rights and licenses.',
        ] },
      ] },
      { id: 'restricted-use', heading: '3. Restricted Use', blocks: [
        { type: 'paragraph', text: 'You are not allowed to:' },
        { type: 'bullet-list', items: [
          'Use a single purchase for multiple independent website projects.',
          'Resell, redistribute, sublicense, or share the template.',
          'Share the original Framer Remix link with unauthorized users.',
          'Publish or sell modified versions of the template as another template or digital product.',
          'Distribute or sell included components, layouts, or visual assets as standalone products.',
          'Make the template publicly available for downloading or duplication.',
        ] },
        { type: 'paragraph', text: 'A separate license is required for each additional website project.' },
      ] },
      { id: 'ownership', heading: '4. Ownership', blocks: [
        { type: 'paragraph', text: 'Purchasing a template grants you a license to use it, not ownership of the original template or its underlying intellectual property.' },
        { type: 'paragraph', text: 'Gridvello Studio retains all rights it holds in its original template designs, layouts, and components.' },
        { type: 'paragraph', text: 'Third-party assets remain subject to their respective ownership rights and license terms.' },
        ...legalIdentityDisclosure,
      ] },
      { id: 'visual-assets', heading: '5. Visual Assets', blocks: [
        { type: 'paragraph', text: 'Templates may include original, AI-generated, or third-party visual assets.' },
        { type: 'paragraph', text: 'These assets may be used within the licensed website project, subject to applicable rights and restrictions.' },
        { type: 'paragraph', text: 'Gridvello Studio does not guarantee that AI-generated assets are exclusive, unique, or free from third-party claims.' },
      ] },
      { id: 'template-updates', heading: '6. Template Updates', blocks: [
        { type: 'paragraph', text: 'Purchasers are entitled to future updates that Gridvello Studio makes available for their purchased template at no additional cost.' },
        { type: 'paragraph', text: 'Updates are not guaranteed to be released on a specific schedule and may require manual implementation.' },
        { type: 'paragraph', text: 'The entitlement to future template updates, when made available, is independent of the six-month standard support period. Nothing in this section limits any mandatory legal obligation to provide updates or remedies.' },
      ] },
      { id: 'support', heading: '7. Support', blocks: [
        { type: 'paragraph', text: 'Template support covers:' },
        { type: 'bullet-list', items: [
          'Template-related technical issues.',
          'Bugs and functionality problems.',
          'Questions regarding included components and features.',
          'Guidance on using the provided documentation.',
        ] },
        { type: 'paragraph', text: 'Support does not include custom design, additional page development, personalized modifications, or third-party platform services.' },
        { type: 'paragraph', text: 'Standard support is provided in accordance with the Gridvello Studio Support Policy.' },
      ] },
      { id: 'third-party-services', heading: '8. Third-Party Services', blocks: [
        { type: 'paragraph', text: 'The template purchase does not include Framer subscriptions, hosting fees, domain registration, or other third-party services.' },
        { type: 'paragraph', text: 'Any additional costs associated with publishing or maintaining the website are the responsibility of the purchaser.' },
      ] },
      { id: 'disclaimer', heading: '9. Disclaimer', blocks: [
        { type: 'paragraph', text: 'Templates are provided on an "as is" and "as available" basis, to the extent permitted by applicable law.' },
        { type: 'paragraph', text: 'Gridvello Studio does not guarantee uninterrupted operation, compatibility with all future platform updates, or suitability for every specific business requirement.' },
        { type: 'paragraph', text: 'Nothing in this license limits any mandatory consumer rights under applicable law.' },
        { type: 'paragraph', text: 'These limitations do not exclude any mandatory obligations concerning product conformity, advertised functionality, or statutory consumer remedies.' },
      ] },
      { id: 'license-compliance', heading: '10. License Compliance', blocks: [
        { type: 'paragraph', text: 'Failure to comply with these license terms may result in termination of the license, subject to applicable law.' },
        { type: 'paragraph', text: 'For licensing questions, please contact Gridvello Studio through its official support channels.' },
      ] },
    ],
    closing: '© 2026 Gridvello Studio. All rights reserved.',
  },
  {
    slug: 'refund-policy',
    title: 'Gridvello Studio — Refund Policy',
    footerLabel: 'Refund Policy',
    description: 'Refund policy for digital website templates purchased from Gridvello Studio.',
    status: 'published',
    sections: [
      { id: 'digital-products', heading: 'Digital Products', blocks: [
        { type: 'paragraph', text: 'Gridvello Studio sells digital website templates that are delivered electronically and made available after purchase.' },
        { type: 'paragraph', text: 'Because our products are delivered digitally, refunds are generally limited to the circumstances described in this policy. However, applicable statutory withdrawal rights, consumer remedies, and mandatory payment platform policies take precedence. Receiving or accessing a digital product does not automatically remove those rights.' },
      ] },
      { id: 'eligible-refunds', heading: 'Eligible Refunds', blocks: [
        { type: 'paragraph', text: 'A refund may be granted in the following circumstances:' },
        { type: 'bullet-list', items: [
          'Accidental duplicate purchases.',
          'Failure to receive or access the purchased template that we are unable to resolve.',
          'Significant technical defects in the original template that we are unable to resolve.',
          'Material differences between the purchased template and its advertised description that we are unable to correct.',
          'Circumstances where a refund is required by applicable law.',
        ] },
      ] },
      { id: 'non-eligible-refunds', heading: 'Non-Eligible Refunds', blocks: [
        { type: 'paragraph', text: 'Unless otherwise required by applicable law or platform policies, refunds are generally not provided for:' },
        { type: 'bullet-list', items: [
          'Changes of mind after purchase.',
          'Personal design or aesthetic preferences.',
          'Lack of experience with Framer.',
          'Issues caused by customer modifications.',
          'Third-party subscription, hosting, or domain costs.',
          'Requests for features not included in the original product description.',
        ] },
      ] },
      { id: 'refund-requests', heading: 'Refund Requests', blocks: [
        { type: 'paragraph', text: 'Customers should submit refund requests within 14 days of purchase through our official support channels.' },
        { type: 'paragraph', text: 'Please include your order number, purchase email address, and a description of the issue.' },
        { type: 'paragraph', text: 'We may request additional information or offer technical assistance before processing a refund.' },
        { type: 'paragraph', text: 'This request period does not limit any mandatory consumer rights.' },
        { type: 'paragraph', text: 'The recommended request period does not shorten any longer statutory or platform-provided period, and customers are not required to complete technical troubleshooting before exercising an unconditional legal right to withdraw.' },
      ] },
      { id: 'payment-processing', heading: 'Payment Processing', blocks: [
        { type: 'paragraph', text: "Purchases are completed through Gumroad, which acts as Merchant of Record for transactions covered by its Merchant of Record services. Payments, refunds, and transaction disputes are subject to applicable law and Gumroad's policies and procedures." },
        { type: 'paragraph', text: 'Customers may contact Gridvello Studio for product-related assistance or refund requests. Customers may also contact Gumroad directly where its policies or applicable law provide that option.' },
        { type: 'paragraph', text: "Gumroad may issue refunds independently of Gridvello Studio in accordance with its applicable policies." },
        ...legalIdentityDisclosure,
      ] },
      { id: 'statutory-withdrawal-rights', heading: 'Statutory Withdrawal Rights', blocks: [
        { type: 'paragraph', text: 'Customers may have statutory rights to withdraw from digital product purchases depending on their location and the circumstances of the transaction.' },
        { type: 'paragraph', text: "Where applicable law or Gumroad's policies provide withdrawal rights, those rights are not restricted by this policy." },
        { type: 'paragraph', text: "For information about Gumroad's current refund procedures and applicable withdrawal rights, please consult its official refund policy." },
        { type: 'paragraph', text: 'https://gumroad.com/help/article/51-what-is-gumroads-refund-policy' },
      ] },
      { id: 'consumer-rights', heading: 'Consumer Rights', blocks: [
        { type: 'paragraph', text: 'Nothing in this policy excludes or restricts any mandatory consumer rights under applicable law.' },
        { type: 'paragraph', text: 'Gridvello Studio will comply with applicable legal requirements and mandatory payment platform policies.' },
      ] },
    ],
  },
  {
    slug: 'support-policy',
    title: 'Gridvello Studio — Support Policy',
    footerLabel: 'Support Policy',
    description: 'Standard support included with Gridvello Studio template purchases.',
    status: 'published',
    sections: [
      { id: 'our-commitment', heading: 'Our Commitment', blocks: [
        { type: 'paragraph', text: 'Gridvello Studio is committed to providing high-quality website templates, clear documentation, and reliable product support.' },
      ] },
      { id: 'support-period', heading: 'Support Period', blocks: [
        { type: 'paragraph', text: 'Each template purchase includes six months of standard support from the original purchase date.' },
        { type: 'paragraph', text: 'This support period does not limit any mandatory consumer rights.' },
        { type: 'paragraph', text: 'The six-month period applies to standard customer support. It does not limit the separate entitlement to future template updates or any mandatory statutory rights.' },
      ] },
      { id: 'included-support', heading: 'Included Support', blocks: [
        { type: 'paragraph', text: 'Standard template support includes:' },
        { type: 'bullet-list', items: [
          'Assistance with accessing and duplicating your purchased template.',
          'Troubleshooting issues in the original, unmodified template.',
          'Assistance with included components and features.',
          'Clarification of template documentation.',
          'Investigation of reported template bugs.',
          'Access to future template updates, when released.',
        ] },
      ] },
      { id: 'support-exclusions', heading: 'Support Exclusions', blocks: [
        { type: 'paragraph', text: 'Standard support does not include:' },
        { type: 'bullet-list', items: [
          'Custom website design or development.',
          'Personalized template modifications.',
          'Creation of additional pages or components.',
          'Content entry or migration.',
          'Custom integrations or functionality.',
          'Troubleshooting issues caused by customer modifications.',
          'Personalized Framer training.',
          'Management of third-party services, hosting, or domains.',
        ] },
      ] },
      { id: 'response-times', heading: 'Response Times', blocks: [
        { type: 'paragraph', text: 'Our target initial response time is within two business days.' },
        { type: 'paragraph', text: 'Business days are Sunday through Thursday, excluding public holidays.' },
        { type: 'paragraph', text: 'Response times are service targets rather than guaranteed resolution times.' },
      ] },
      { id: 'support-channels', heading: 'Support Channels', blocks: [
        { type: 'paragraph', text: "Support is provided in English through Gridvello Studio's official support channels." },
        { type: 'paragraph', text: 'When requesting assistance, please include:' },
        { type: 'bullet-list', items: [
          'Your template name.',
          'Your order number or purchase email address.',
          'A clear description of the issue.',
          'Relevant screenshots or screen recordings, where applicable.',
        ] },
        ...legalIdentityDisclosure,
      ] },
      { id: 'documentation', heading: 'Documentation', blocks: [
        { type: 'paragraph', text: 'We provide documentation to help customers customize, manage, and publish their templates.' },
        { type: 'paragraph', text: 'Documentation is available through the Gridvello Studio website without a fixed access expiration date, subject to continued availability.' },
      ] },
      { id: 'template-updates', heading: 'Template Updates', blocks: [
        { type: 'paragraph', text: 'Customers are entitled to future updates released for their purchased template at no additional cost.' },
        { type: 'paragraph', text: 'Updates are not guaranteed to follow a specific release schedule and may require manual implementation.' },
        { type: 'paragraph', text: 'Access to future updates made available for a purchased template does not depend on whether the standard support period has expired.' },
      ] },
      { id: 'third-party-platforms', heading: 'Third-Party Platforms', blocks: [
        { type: 'paragraph', text: 'Gridvello Studio is an independent template creator and is not responsible for the operation, pricing, availability, or technical support of Framer or other third-party platforms.' },
        { type: 'paragraph', text: 'Platform-specific issues may need to be addressed directly with the relevant service provider.' },
      ] },
    ],
  },
  {
    slug: 'privacy-policy',
    title: 'Gridvello Studio — Privacy Policy',
    footerLabel: 'Privacy Policy',
    description: 'Privacy policy for Gridvello Studio website, digital products, and customer support.',
    status: 'published',
    sections: [
      { id: 'introduction', heading: '1. Introduction', blocks: [
        { type: 'paragraph', text: 'This Privacy Policy explains how Gridvello Studio collects, uses, stores, and shares personal information in connection with its website, digital products, and customer support services.' },
        { type: 'paragraph', text: 'Gridvello Studio operates from Israel and provides digital website templates to customers internationally.' },
        { type: 'paragraph', text: 'Third-party platforms have their own privacy policies and may process personal information independently.' },
      ] },
      { id: 'who-we-are', heading: '2. Who We Are', blocks: [
        { type: 'paragraph', text: 'Gridvello Studio is a digital template business operating from Israel.' },
        ...legalIdentityDisclosure,
        { type: 'paragraph', text: 'Privacy contact: gridvellostudio@gmail.com.' },
      ] },
      { id: 'information-we-collect', heading: '3. Information We Collect', blocks: [
        { type: 'paragraph', text: 'Website hosting and infrastructure services may process IP addresses, browser and device information, requested pages, timestamps, technical errors, and security information.' },
        { type: 'paragraph', text: 'Our website does not currently provide customer accounts, contact forms, or newsletter subscriptions.' },
        { type: 'paragraph', text: 'If you accept optional analytics through Cookie preferences and analytics is enabled, Google Analytics 4 may receive page-view information for canonical page paths, traffic-source information such as the referring website origin, and engagement information, together with browser, device, and online identifier information that Google Analytics may process. Events configured by us use canonical route paths; page-location values omit query strings and fragments, and referrer values are reduced to the referring origin. We also send demo-click and purchase-click events with the relevant template slug and placement. A purchase click records an interaction only; it does not indicate that a transaction was completed. We do not intentionally include names, email addresses, payment details, free-text content, or full external destination URLs in these analytics events.' },
        { type: 'paragraph', text: 'Gumroad documentation describes seller-accessible purchase information that may include customer email addresses, names when provided, purchase identifiers, purchased products, purchase dates, prices, and refund-related information. These are potentially available data categories described by Gumroad and are not a representation that every field is available to Gridvello Studio or appears in any particular customer transaction.' },
        { type: 'paragraph', text: 'For more information, see Gumroad Analytics Dashboard and Customer Dashboard documentation.' },
        { type: 'paragraph', text: 'We do not operate our own payment card collection system.' },
        { type: 'paragraph', text: 'When customers contact support, we may process names, email addresses, order information, messages, screenshots, recordings, and other voluntarily provided materials.' },
        { type: 'paragraph', text: 'Please do not send passwords, payment card details, unnecessary sensitive information, or confidential information belonging to others.' },
      ] },
      { id: 'providing-information', heading: '4. Providing Personal Information', blocks: [
        { type: 'paragraph', text: 'Providing personal information directly to Gridvello Studio is generally voluntary unless a specific legal obligation applies.' },
        { type: 'paragraph', text: 'Without information necessary to verify a purchase or investigate a support request, we may be unable to provide the requested assistance.' },
        { type: 'paragraph', text: 'Information required by Gumroad is governed by its own terms and privacy practices.' },
      ] },
      { id: 'uses', heading: '5. How We Use Personal Information', blocks: [
        { type: 'paragraph', text: 'We use personal information to operate and secure our website, verify purchases, provide product access and support, investigate technical issues, manage refund requests and disputes, maintain necessary business records, comply with legal obligations, and establish or defend legal claims where necessary.' },
        { type: 'paragraph', text: 'If you separately accept optional analytics, we use Google Analytics 4 to understand page views, traffic sources, engagement, and interactions with product demo and purchase links, and to improve the website. Analytics purchase-click events do not represent completed purchases.' },
        { type: 'paragraph', text: 'Personal information must not be used for unrelated purposes without an appropriate legal basis and any required notice or consent.' },
      ] },
      { id: 'legal-bases', heading: '6. Legal Bases for Processing', blocks: [
        { type: 'paragraph', text: 'Where applicable law requires a legal basis, processing may rely on contractual necessity, legal obligations, legitimate interests where permitted, or consent.' },
        { type: 'paragraph', text: 'Where processing relies on consent, consent may be withdrawn without affecting the lawfulness of previous processing.' },
      ] },
      { id: 'third-party-platforms', heading: '7. Payments and Third-Party Platforms', blocks: [
        { type: 'paragraph', text: 'Gumroad provides external checkout and product delivery. For transactions covered by its Merchant of Record services, Gumroad acts as Merchant of Record and handles related transaction processing. Depending on the transaction and services used, Gumroad may process purchaser, order, payment, and refund information. See Gumroad Privacy Policy, Analytics Dashboard documentation, and Customer Dashboard documentation.' },
        { type: 'paragraph', text: 'Vercel hosts and delivers this website and may process technical information needed to provide and protect its services. See Vercel Privacy Notice and Vercel Data Processing Addendum.' },
        { type: 'paragraph', text: 'We use a standard free Gmail account, not Google Workspace, for customer support. Google Search Console is used to monitor search performance. Google may process information when these services are used. See Google Privacy Policy.' },
        { type: 'paragraph', text: 'If you accept optional analytics and analytics is enabled for the production website, Google provides Google Analytics 4 and may process analytics event, browser, device, and online identifier information under its applicable terms and privacy practices. See Google Privacy Policy.' },
        { type: 'paragraph', text: 'Framer provides the platform for external product demonstrations and may process information when visitors access those demonstrations or use Framer features. See Framer Data Processing Addendum.' },
      ] },
      { id: 'cookies', heading: '8. Cookies and Similar Technologies', blocks: [
        { type: 'paragraph', text: 'Cookie preferences are stored in your browser’s local storage as an essential record of your explicit choice. This preference storage is used to remember whether you accepted or rejected optional analytics and is not itself an analytics cookie.' },
        { type: 'paragraph', text: 'We only load Google Analytics 4 after you explicitly accept analytics and it has been enabled for the production website. If enabled, Google Analytics may use optional analytics cookies and similar technologies, such as Google Analytics cookies, to distinguish visits and understand website use. These optional technologies are not required to remember your consent choice.' },
        { type: 'paragraph', text: 'When analytics is not enabled, or if you reject analytics, the website does not load the Google Analytics script or send Google Analytics events. Hosting and security infrastructure may process technical information necessary to deliver and protect the website. External services may use their own cookies and similar technologies.' },
      ] },
      { id: 'sharing', heading: '9. Sharing Personal Information', blocks: [
        { type: 'paragraph', text: 'We may share personal information where necessary with hosting and infrastructure providers, email service providers, Gumroad, professional advisers, and public authorities where disclosure is legally required.' },
        { type: 'paragraph', text: 'Information should be limited to what is reasonably necessary for the relevant purpose.' },
        { type: 'paragraph', text: 'Service providers may process information on our behalf or independently, depending on their role and applicable terms.' },
      ] },
      { id: 'international-transfers', heading: '10. International Data Transfers', blocks: [
        { type: 'paragraph', text: 'Gridvello Studio operates from Israel and uses online services, including Google Analytics if enabled, that may process personal information outside Israel. Gumroad, Vercel, Google, and Framer publish information about their privacy practices and, where applicable, international processing or transfer mechanisms. See Gumroad Privacy Policy, Vercel Privacy Notice, Vercel Data Processing Addendum, Google Privacy Policy, and Framer Data Processing Addendum.' },
        { type: 'paragraph', text: 'These providers’ official materials describe their international processing practices and available transfer mechanisms. The mechanisms described by a provider may differ by service and applicable provider terms.' },
        { type: 'paragraph', text: 'Applicable international data transfer requirements and safeguards must be followed.' },
      ] },
      { id: 'retention', heading: '11. Data Retention', blocks: [
        { type: 'paragraph', text: 'Purchase records are primarily retained through Gumroad. Gridvello Studio does not routinely export or duplicate customer information unless reasonably necessary for customer support, accounting, legal obligations, or dispute resolution.' },
        { type: 'paragraph', text: 'Customer support correspondence is normally retained for up to 12 months after the support matter is resolved, unless longer retention is reasonably necessary for unresolved disputes, legal obligations, accounting requirements, or the establishment or defense of legal claims.' },
        { type: 'paragraph', text: 'If Google Analytics is enabled, analytics data is retained according to the applicable property settings and Google’s practices. The selected property settings may affect how long analytics data is retained.' },
        { type: 'paragraph', text: 'Third-party providers may apply their own retention policies. Personal information held directly by Gridvello Studio is otherwise retained only as long as reasonably necessary for the purposes described in this policy and applicable legal obligations, then deleted or anonymized where appropriate and lawful.' },
      ] },
      { id: 'security', heading: '12. Data Security', blocks: [
        { type: 'paragraph', text: 'We take reasonable and appropriate measures intended to protect personal information against unauthorized access, misuse, loss, and disclosure.' },
        { type: 'paragraph', text: 'No internet-based service or electronic storage system can guarantee absolute security.' },
        { type: 'paragraph', text: 'If you believe your personal information has been compromised in connection with our services, please contact us.' },
      ] },
      { id: 'rights', heading: '13. Your Privacy Rights', blocks: [
        { type: 'paragraph', text: 'Depending on applicable law, individuals may have rights to access, correct, delete, restrict, or object to the processing of personal information, request data portability, withdraw consent, and lodge complaints with competent authorities.' },
        { type: 'paragraph', text: 'Under applicable Israeli privacy law, individuals may have the right to inspect personal information held about them and request correction or deletion of inaccurate, incomplete, unclear, or outdated information.' },
        { type: 'paragraph', text: 'To exercise your rights, contact gridvellostudio@gmail.com.' },
        { type: 'paragraph', text: 'You may withdraw your analytics consent at any time using Cookie preferences in the website footer. Withdrawal stops subsequent analytics collection by this website and removes accessible first-party Google Analytics cookies where technically possible. Withdrawing consent does not affect processing that occurred before withdrawal. You may also clear the consent preference from your browser storage.' },
        { type: 'paragraph', text: 'We may request reasonable information to verify your identity.' },
        { type: 'paragraph', text: 'Requests concerning information controlled independently by Gumroad, Framer, or other platforms may need to be directed to those platforms.' },
      ] },
      { id: 'children', heading: '14. Children', blocks: [
        { type: 'paragraph', text: 'Our website and commercial templates are intended for individuals who can lawfully use the relevant services and enter into applicable transactions.' },
        { type: 'paragraph', text: 'We do not intend to collect personal information from children in circumstances requiring parental authorization without obtaining that authorization.' },
        { type: 'paragraph', text: 'If you believe a child has provided personal information unlawfully, please contact us.' },
      ] },
      { id: 'changes', heading: '15. Changes to This Policy', blocks: [
        { type: 'paragraph', text: 'We may update this Privacy Policy to reflect changes in our services, business practices, or applicable legal requirements.' },
        { type: 'paragraph', text: 'Where required by law, we will provide appropriate notice of material changes.' },
        { type: 'paragraph', text: 'Changes will not remove rights that cannot lawfully be restricted.' },
      ] },
      { id: 'contact', heading: '16. Contact', blocks: [
        { type: 'paragraph', text: 'Gridvello Studio' },
        { type: 'paragraph', text: 'For privacy-related questions, requests, or concerns:' },
        { type: 'paragraph', text: 'gridvellostudio@gmail.com' },
      ] },
    ],
  },
  {
    slug: 'terms-of-service',
    title: 'Gridvello Studio — Terms of Service',
    footerLabel: 'Terms of Service',
    description: 'Terms of Service for the Gridvello Studio website and digital template products.',
    status: 'published',
    sections: [
      { id: 'introduction', heading: '1. Introduction', blocks: [
        { type: 'paragraph', text: 'These Terms of Service describe the conditions applicable to the use of the Gridvello Studio website and its digital template products.' },
        { type: 'paragraph', text: 'Gridvello Studio is a digital template business operating from Israel.' },
        { type: 'paragraph', text: 'References to "Gridvello Studio", "we", "us", and "our" refer to the operator of this website.' },
        ...legalIdentityDisclosure,
      ] },
      { id: 'scope', heading: '2. Scope of These Terms', blocks: [
        { type: 'paragraph', text: 'These Terms govern the use of our website and describe the conditions associated with our products and services.' },
        { type: 'paragraph', text: 'Additional terms are provided in our:' },
        { type: 'bullet-list', items: ['Standard Template License.', 'Refund Policy.', 'Support Policy.'] },
        { type: 'paragraph', text: 'Our Privacy Policy separately explains how we process personal information.' },
        { type: 'paragraph', text: 'Purchases made through Gumroad are also subject to the applicable Gumroad purchase terms.' },
        { type: 'paragraph', text: 'Nothing in these Terms limits mandatory rights under applicable law.' },
      ] },
      { id: 'website-use', heading: '3. Website Use', blocks: [
        { type: 'paragraph', text: 'You may browse our website, view product demonstrations, access available documentation, and use the website for lawful purposes.' },
        { type: 'paragraph', text: 'You must not:' },
        { type: 'bullet-list', items: [
          'Attempt to gain unauthorized access to the website or its infrastructure.',
          'Interfere with website operation or security.',
          'Introduce malicious software.',
          'Misrepresent your identity for fraudulent purposes.',
          'Use the website or its content in a manner that infringes applicable law or the rights of others.',
        ] },
      ] },
      { id: 'digital-products', heading: '4. Digital Products', blocks: [
        { type: 'paragraph', text: 'Gridvello Studio creates digital website templates designed for use with supported third-party platforms.' },
        { type: 'paragraph', text: 'Product descriptions identify the intended platform, included layouts, features, and other relevant product characteristics.' },
        { type: 'paragraph', text: 'Templates are digital products and do not include physical goods.' },
        { type: 'paragraph', text: 'Product demonstrations may contain illustrative content or presentation materials.' },
        { type: 'paragraph', text: 'Any material differences between a demonstration and the delivered product must be clearly disclosed before purchase.' },
      ] },
      { id: 'purchases-and-payments', heading: '5. Purchases and Payments', blocks: [
        { type: 'paragraph', text: 'Purchases are completed through Gumroad.' },
        { type: 'paragraph', text: 'For transactions covered by its Merchant of Record services, Gumroad acts as the merchant responsible for the sale and related transaction processing.' },
        { type: 'paragraph', text: 'Gridvello Studio provides the template product, applicable usage license, documentation, and standard product support.' },
        { type: 'paragraph', text: 'The applicable checkout page displays the transaction price and any taxes or charges that apply to the purchase.' },
        { type: 'paragraph', text: 'Prices are subject to change for future purchases. Price changes do not retroactively alter completed transactions.' },
        { type: 'paragraph', text: 'Gridvello Studio does not operate its own payment card collection system.' },
      ] },
      { id: 'product-delivery', heading: '6. Product Delivery', blocks: [
        { type: 'paragraph', text: 'Digital templates are made available electronically following successful purchase, through the applicable delivery process.' },
        { type: 'paragraph', text: 'Framer templates require access to Framer and may be delivered through a Framer Remix link.' },
        { type: 'paragraph', text: 'Customers are responsible for providing accurate information necessary to complete the transaction and access the purchased product.' },
        { type: 'paragraph', text: 'If you experience difficulty accessing your purchase, please contact our support team.' },
      ] },
      { id: 'template-license', heading: '7. Template License', blocks: [
        { type: 'paragraph', text: 'Purchasing a template grants the usage rights described in the Gridvello Studio Standard Template License.' },
        { type: 'paragraph', text: 'Unless a different license is expressly provided for a particular product, each purchase covers one website project.' },
        { type: 'paragraph', text: 'Purchasing a template does not transfer ownership of the original template or its underlying intellectual property.' },
        { type: 'paragraph', text: 'Additional independent website projects require separate licenses.' },
        { type: 'paragraph', text: 'The full Standard Template License is available on our website.' },
      ] },
      { id: 'refunds-and-consumer-rights', heading: '8. Refunds and Consumer Rights', blocks: [
        { type: 'paragraph', text: 'Refunds and cancellations are governed by our Refund Policy, applicable Gumroad policies, and applicable law.' },
        { type: 'paragraph', text: 'Digital product delivery does not automatically remove statutory cancellation or refund rights.' },
        { type: 'paragraph', text: 'Where applicable law or mandatory platform policies provide a right to withdraw from a purchase, receive a refund, or obtain another remedy, those rights remain unaffected.' },
      ] },
      { id: 'support-and-updates', heading: '9. Support and Updates', blocks: [
        { type: 'paragraph', text: 'Each template purchase includes six months of standard support, as described in our Support Policy.' },
        { type: 'paragraph', text: 'Customers remain entitled to future updates made available for their purchased template at no additional cost, independently of the standard support period.' },
        { type: 'paragraph', text: 'Updates are not guaranteed to be released on a particular schedule and may require manual implementation.' },
        { type: 'paragraph', text: 'These provisions do not restrict mandatory rights relating to product conformity, required updates, or other statutory remedies.' },
      ] },
      { id: 'third-party-platforms', heading: '10. Third-Party Platforms and Services', blocks: [
        { type: 'paragraph', text: 'Gridvello Studio is an independent template creator.' },
        { type: 'paragraph', text: 'We are not affiliated with, endorsed by, or responsible for the operation of Framer or Gumroad.' },
        { type: 'paragraph', text: 'Template purchases do not include:' },
        { type: 'bullet-list', items: [
          'Framer subscriptions.',
          'Website hosting subscriptions.',
          'Domain registration.',
          'Third-party software subscriptions.',
          'Additional services not expressly included in the product description.',
        ] },
        { type: 'paragraph', text: 'Third-party services are governed by their respective terms and may require separate payments.' },
      ] },
      { id: 'intellectual-property', heading: '11. Intellectual Property', blocks: [
        { type: 'paragraph', text: 'Gridvello Studio retains the intellectual property rights it holds in its original website content, template designs, layouts, components, documentation, and branding.' },
        { type: 'paragraph', text: 'Third-party assets and trademarks remain subject to their respective ownership rights and applicable licenses.' },
        { type: 'paragraph', text: 'Customers may use purchased templates in accordance with the applicable Template License.' },
        { type: 'paragraph', text: 'Nothing in these Terms grants rights to redistribute or resell our original templates except where expressly authorized.' },
      ] },
      { id: 'availability-and-compatibility', heading: '12. Product Availability and Compatibility', blocks: [
        { type: 'paragraph', text: 'We aim to provide accurate product information and functional templates.' },
        { type: 'paragraph', text: 'Third-party platforms may change their features, pricing, technical requirements, or availability.' },
        { type: 'paragraph', text: 'We cannot guarantee compatibility with every future platform version, third-party integration, or customer-specific modification.' },
        { type: 'paragraph', text: 'These limitations do not exclude any mandatory obligations relating to product conformity, advertised functionality, or statutory consumer remedies.' },
      ] },
      { id: 'responsibility-and-limitations', heading: '13. Responsibility and Limitations', blocks: [
        { type: 'paragraph', text: 'To the extent permitted by applicable law, Gridvello Studio is not responsible for losses caused solely by unauthorized customer modifications, misuse of the template, or independent failures of third-party services outside our reasonable control.' },
        { type: 'paragraph', text: 'Nothing in these Terms excludes or restricts liability that cannot lawfully be excluded or restricted.' },
        { type: 'paragraph', text: 'Nothing in these Terms limits mandatory consumer guarantees or other statutory rights.' },
      ] },
      { id: 'changes', heading: '14. Changes to These Terms', blocks: [
        { type: 'paragraph', text: 'We may update these Terms to reflect changes in our website, services, or applicable legal requirements.' },
        { type: 'paragraph', text: 'Changes will apply prospectively unless otherwise permitted by law and agreed where required.' },
        { type: 'paragraph', text: 'Changes will not retroactively remove rights granted under a completed purchase.' },
        { type: 'paragraph', text: 'Where required, we will provide appropriate notice of material changes.' },
      ] },
      { id: 'applicable-law-and-disputes', heading: '15. Applicable Law and Disputes', blocks: [
        { type: 'paragraph', text: 'These Terms are subject to applicable law.' },
        { type: 'paragraph', text: 'We encourage customers to contact us first if they experience an issue with our products or services.' },
        { type: 'paragraph', text: 'This does not prevent customers from exercising their legal rights, contacting relevant authorities, or pursuing available legal remedies.' },
        { type: 'paragraph', text: 'Nothing in these Terms deprives consumers of mandatory protections available under applicable law.' },
      ] },
      { id: 'contact', heading: '16. Contact', blocks: [
        { type: 'paragraph', text: 'For questions regarding our products, services, or these Terms, please contact:' },
        { type: 'paragraph', text: 'Gridvello Studio' },
        { type: 'paragraph', text: 'gridvellostudio@gmail.com' },
      ] },
    ],
  },
];

// Internal review notes are server-only and never rendered in policy pages. A policy with
// an unresolved internal publication blocker remains unavailable even when its content
// contains no visible confirmation marker.
const internalPolicyReviewRecords: Partial<Record<Policy['slug'], InternalPolicyReviewRecord>> = {
  'privacy-policy': {
    confirmedFacts: [
      'The owner uses a standard free Gmail account, not Google Workspace.',
      'The owner knows of no special provider agreements or custom data residency settings.',
      'The owner approved the stated purchase and support retention practices. The Privacy Policy is published; GA4 remains disabled pending verification of property retention and automatic collection settings and separate production activation.',
      'The owner reports no cookies were observed during the live production browser check.',
      'The owner reports that the Vercel account has been upgraded to Pro.',
      'The owner confirms Google’s Data Processing Terms were accepted on December 13, 2026. This record does not establish which specific Google services or accounts that acceptance covers.',
      'The owner confirms advertising personalization is disabled in all regions and Google Signals is disabled.',
    ],
    ownerApproval: 'The owner explicitly approves publication of the Privacy Policy. This is business approval, not professional legal approval or a determination of legal compliance.',
    reviewRecommendations: [
      'A qualified privacy professional may review the policy for additional assurance. No independent legal verification or compliance determination has been made.',
    ],
    unresolvedIssues: [
      'No independent legal determination has been made about whether the actual provider and account arrangements require additional disclosures or international-transfer measures. The owner reports using standard free Gmail and knows of no special provider agreements or data residency settings; the scope of the reported Google Data Processing Terms acceptance for specific services and accounts has not been confirmed.',
      'Before enabling GA4, verify the property retention period, Enhanced Measurement and other automatic collection settings, and applicable account terms. These settings and arrangements are not verified by the website code or this policy.',
    ],
    publicationBlockers: [],
  },
};

export const policyLinks = policies.map(({ slug, footerLabel }) => ({ href: `/${slug}`, label: footerLabel }));

const requiredPolicySlugs = ['license', 'refund-policy', 'support-policy', 'privacy-policy', 'terms-of-service'] as const;
const checkoutRequiredPolicySlugs = ['license', 'refund-policy', 'support-policy', 'terms-of-service'] as const;
// Owner-authorized sales activation. Privacy Policy remains independently unpublished and readiness-gated.
export const CHECKOUT_ACTIVATED = true;
const unresolvedLegalContentPatterns = [
  /\b(?:owner|technical)\s+confirmation\s+required\b/i,
  /\[[^\]]*(?:confirm|verify|insert|replace|complete|owner|technical|legal identity|business address)[^\]]*\]/i,
  /\{\{[^}]+\}\}/,
  /\b(?:lorem ipsum|placeholder(?: content| text)?|to be completed|to be determined|\bTBD\b|\bTODO\b)\b/i,
  /\b(?:insert|replace|enter|provide)\s+(?:the\s+)?(?:legal name|business address|contact address|business details)\b/i,
];

export type PolicyPublicationReadiness = { ready: boolean; blockers: string[] };
export type PolicyReadinessReport = {
  readyPolicies: Policy['slug'][];
  blockersByPolicy: Partial<Record<Policy['slug'], string[]>>;
};

function validatePolicyContent(policy: Policy, legalIdentity: RequiredLegalIdentity): string[] {
  const blockers: string[] = [];
  for (const field of ['legalName', 'registeredBusinessName', 'legalOwner', 'businessType', 'businessAddress', 'contactEmail', 'businessIdentityStatement'] as const) {
    const value = legalIdentity?.[field];
    if (typeof value !== 'string' || !value.trim()) blockers.push(`Legal identity field ${field} is missing.`);
    else if (unresolvedLegalContentPatterns.some((pattern) => pattern.test(value))) blockers.push(`Legal identity field ${field} contains unresolved placeholder content.`);
  }

  if (!policy || typeof policy !== 'object') return [...blockers, 'Policy has invalid data.'];
  const internalReview = internalPolicyReviewRecords[policy.slug];
  if (internalReview) blockers.push(...internalReview.publicationBlockers.map((item) => `Unresolved publication requirement: ${item}`));
  const hasRequiredMetadata = [policy.title, policy.footerLabel, policy.description]
    .every((value) => typeof value === 'string' && Boolean(value.trim()));
  if (!hasRequiredMetadata || !Array.isArray(policy.sections) || policy.sections.length === 0) {
    return [...blockers, `Policy ${policy.slug} has missing required content.`];
  }

  const sectionIds = new Set<string>();
  const content = [policy.title, policy.footerLabel, policy.description, typeof policy.closing === 'string' ? policy.closing : ''];
  for (const section of policy.sections) {
    if (!section || typeof section.id !== 'string' || !section.id.trim()
      || sectionIds.has(section.id) || typeof section.heading !== 'string' || !section.heading.trim()
      || !Array.isArray(section.blocks) || section.blocks.length === 0) {
      blockers.push(`Policy ${policy.slug} has an incomplete or duplicate section.`);
      continue;
    }
    sectionIds.add(section.id);
    for (const block of section.blocks) {
      if (block?.type === 'paragraph' && typeof block.text === 'string' && block.text.trim()) content.push(block.text);
      else if (block?.type === 'bullet-list' && Array.isArray(block.items) && block.items.length > 0
        && block.items.every((item: unknown) => typeof item === 'string' && Boolean(item.trim()))) content.push(...block.items);
      else blockers.push(`Policy ${policy.slug} has an empty or invalid content block.`);
    }
  }
  if (content.some((text) => unresolvedLegalContentPatterns.some((pattern) => pattern.test(text)))) {
    blockers.push(`Policy ${policy.slug} contains unresolved confirmation or placeholder content.`);
  }
  return blockers;
}

export function getPolicyReadiness(
  policy: Policy,
  candidatePolicies: readonly Policy[],
  publicationSwitch: string | undefined,
  legalIdentity: RequiredLegalIdentity = policyOperatorIdentity,
): PolicyPublicationReadiness {
  const blockers: string[] = [];
  if (publicationSwitch?.trim().toLowerCase() !== 'true') blockers.push('POLICIES_PUBLISHED must be true.');
  const matches = Array.isArray(candidatePolicies) ? candidatePolicies.filter((item) => item?.slug === policy?.slug) : [];
  if (matches.length !== 1 || matches[0] !== policy) blockers.push(`Policy ${policy?.slug ?? 'unknown'} must be registered exactly once.`);
  if (!policy || policy.status !== 'published') blockers.push(`Policy ${policy?.slug ?? 'unknown'} must be explicitly published.`);
  blockers.push(...validatePolicyContent(policy, legalIdentity));
  return { ready: blockers.length === 0, blockers };
}

export function getPolicyPublicationReadiness(
  candidatePolicies: readonly Policy[],
  publicationSwitch: string | undefined,
  legalIdentity: RequiredLegalIdentity = policyOperatorIdentity,
): PolicyPublicationReadiness {
  const blockers: string[] = [];
  if (publicationSwitch?.trim().toLowerCase() !== 'true') blockers.push('POLICIES_PUBLISHED must be true.');
  if (!Array.isArray(candidatePolicies) || candidatePolicies.length !== requiredPolicySlugs.length) {
    blockers.push('All five registered policies are required.');
  }

  for (const slug of requiredPolicySlugs) {
    const matches = Array.isArray(candidatePolicies) ? candidatePolicies.filter((policy) => policy?.slug === slug) : [];
    if (matches.length !== 1) {
      blockers.push(`Policy ${slug} must be registered exactly once.`);
      continue;
    }
    const result = getPolicyReadiness(matches[0], candidatePolicies, publicationSwitch, legalIdentity);
    blockers.push(...result.blockers);
  }

  return { ready: blockers.length === 0, blockers };
}

export function getSelectivePolicyReadiness(
  candidatePolicies: readonly Policy[],
  publicationSwitch: string | undefined,
  legalIdentity: RequiredLegalIdentity = policyOperatorIdentity,
): PolicyReadinessReport {
  const readyPolicies: Policy['slug'][] = [];
  const blockersByPolicy: Partial<Record<Policy['slug'], string[]>> = {};
  for (const slug of requiredPolicySlugs) {
    const matches = Array.isArray(candidatePolicies) ? candidatePolicies.filter((policy) => policy?.slug === slug) : [];
    if (matches.length !== 1) {
      blockersByPolicy[slug] = [`Policy ${slug} must be registered exactly once.`];
      continue;
    }
    const result = getPolicyReadiness(matches[0], candidatePolicies, publicationSwitch, legalIdentity);
    if (result.ready) readyPolicies.push(slug);
    else blockersByPolicy[slug] = result.blockers;
  }
  return { readyPolicies, blockersByPolicy };
}

export function getPublicPolicies(
  candidatePolicies: readonly Policy[],
  publicationSwitch: string | undefined,
  legalIdentity: RequiredLegalIdentity = policyOperatorIdentity,
) {
  return candidatePolicies.filter((policy) => getPolicyReadiness(policy, candidatePolicies, publicationSwitch, legalIdentity).ready);
}

export function getPublicPolicyLinks(
  candidatePolicies: readonly Policy[],
  publicationSwitch: string | undefined,
  legalIdentity: RequiredLegalIdentity = policyOperatorIdentity,
) {
  return getPublicPolicies(candidatePolicies, publicationSwitch, legalIdentity)
    .map(({ slug, footerLabel }) => ({ href: `/${slug}`, label: footerLabel }));
}

export function findPolicy(slug: string) {
  return policies.find((policy) => policy.slug === slug);
}

export function arePoliciesPublished() {
  return getPolicyPublicationReadiness(policies, process.env.POLICIES_PUBLISHED).ready;
}

export function areCheckoutPoliciesReady() {
  return checkoutRequiredPolicySlugs.every((slug) => {
    const matches = policies.filter((policy) => policy.slug === slug);
    return matches.length === 1
      && getPolicyReadiness(matches[0], policies, process.env.POLICIES_PUBLISHED).ready;
  });
}

export function isCommerciallyReady() {
  return CHECKOUT_ACTIVATED && areCheckoutPoliciesReady();
}

export function isPolicyPublished(policy: Policy) {
  return getPolicyReadiness(policy, policies, process.env.POLICIES_PUBLISHED).ready;
}

export function visiblePolicyLinks() {
  const publishedLinks = getPublicPolicyLinks(policies, process.env.POLICIES_PUBLISHED);
  const links = policyLinks.filter((link) => {
    const policy = findPolicy(link.href.slice(1));
    return Boolean(policy && (isPolicyPublished(policy) || (canReviewPolicyDrafts() && policy.status === 'draft')));
  });
  return canReviewPolicyDrafts() ? links : publishedLinks;
}

export function canReviewPolicyDrafts() {
  return process.env.NODE_ENV === 'development';
}

export function canAccessPolicy(policy: Policy) {
  return isPolicyPublished(policy) || (canReviewPolicyDrafts() && policy.status === 'draft');
}
