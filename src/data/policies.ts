import 'server-only';

export type PolicyBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'bullet-list'; items: string[] };

export type PolicySection = { id: string; heading: string; blocks: PolicyBlock[] };
export type Policy = {
  slug: 'license' | 'refund-policy' | 'support-policy';
  title: string;
  footerLabel: string;
  description: string;
  status: 'draft' | 'published';
  sections: PolicySection[];
  closing?: string;
};

export const policies: Policy[] = [
  {
    slug: 'license',
    title: 'Gridvello Studio — Standard Template License',
    footerLabel: 'Template License',
    description: 'Standard license terms for Gridvello Studio website templates.',
    status: 'draft',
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
      ] },
      { id: 'visual-assets', heading: '5. Visual Assets', blocks: [
        { type: 'paragraph', text: 'Templates may include original, AI-generated, or third-party visual assets.' },
        { type: 'paragraph', text: 'These assets may be used within the licensed website project, subject to applicable rights and restrictions.' },
        { type: 'paragraph', text: 'Gridvello Studio does not guarantee that AI-generated assets are exclusive, unique, or free from third-party claims.' },
      ] },
      { id: 'template-updates', heading: '6. Template Updates', blocks: [
        { type: 'paragraph', text: 'Purchasers are entitled to future updates that Gridvello Studio makes available for their purchased template at no additional cost.' },
        { type: 'paragraph', text: 'Updates are not guaranteed to be released on a specific schedule and may require manual implementation.' },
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
      ] },
      { id: 'third-party-services', heading: '8. Third-Party Services', blocks: [
        { type: 'paragraph', text: 'The template purchase does not include Framer subscriptions, hosting fees, domain registration, or other third-party services.' },
        { type: 'paragraph', text: 'Any additional costs associated with publishing or maintaining the website are the responsibility of the purchaser.' },
      ] },
      { id: 'disclaimer', heading: '9. Disclaimer', blocks: [
        { type: 'paragraph', text: 'Templates are provided on an "as is" and "as available" basis, to the extent permitted by applicable law.' },
        { type: 'paragraph', text: 'Gridvello Studio does not guarantee uninterrupted operation, compatibility with all future platform updates, or suitability for every specific business requirement.' },
        { type: 'paragraph', text: 'Nothing in this license limits any mandatory consumer rights under applicable law.' },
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
    status: 'draft',
    sections: [
      { id: 'digital-products', heading: 'Digital Products', blocks: [
        { type: 'paragraph', text: 'Gridvello Studio sells digital website templates that are delivered electronically and made available after purchase.' },
        { type: 'paragraph', text: "Due to the nature of digital products, purchases are generally final once access has been provided, except where refunds are required by applicable law or the payment platform's policies." },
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
      ] },
      { id: 'payment-processing', heading: 'Payment Processing', blocks: [
        { type: 'paragraph', text: 'Payments and refunds are processed through the applicable payment platform and are subject to its policies and processing times.' },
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
    status: 'draft',
    sections: [
      { id: 'our-commitment', heading: 'Our Commitment', blocks: [
        { type: 'paragraph', text: 'Gridvello Studio is committed to providing high-quality website templates, clear documentation, and reliable product support.' },
      ] },
      { id: 'support-period', heading: 'Support Period', blocks: [
        { type: 'paragraph', text: 'Each template purchase includes six months of standard support from the original purchase date.' },
        { type: 'paragraph', text: 'This support period does not limit any mandatory consumer rights.' },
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
      ] },
      { id: 'documentation', heading: 'Documentation', blocks: [
        { type: 'paragraph', text: 'We provide documentation to help customers customize, manage, and publish their templates.' },
        { type: 'paragraph', text: 'Documentation is available through the Gridvello Studio website without a fixed access expiration date, subject to continued availability.' },
      ] },
      { id: 'template-updates', heading: 'Template Updates', blocks: [
        { type: 'paragraph', text: 'Customers are entitled to future updates released for their purchased template at no additional cost.' },
        { type: 'paragraph', text: 'Updates are not guaranteed to follow a specific release schedule and may require manual implementation.' },
      ] },
      { id: 'third-party-platforms', heading: 'Third-Party Platforms', blocks: [
        { type: 'paragraph', text: 'Gridvello Studio is an independent template creator and is not responsible for the operation, pricing, availability, or technical support of Framer or other third-party platforms.' },
        { type: 'paragraph', text: 'Platform-specific issues may need to be addressed directly with the relevant service provider.' },
      ] },
    ],
  },
];

export const policyLinks = policies.map(({ slug, footerLabel }) => ({ href: `/${slug}`, label: footerLabel }));

export function findPolicy(slug: string) {
  return policies.find((policy) => policy.slug === slug);
}

export function arePoliciesPublished() {
  return process.env.POLICIES_PUBLISHED?.trim().toLowerCase() === 'true'
    && policies.every((policy) => policy.status === 'published');
}

export function canReviewPolicyDrafts() {
  return process.env.NODE_ENV === 'development';
}

export function canAccessPolicy(policy: Policy) {
  return arePoliciesPublished() || (canReviewPolicyDrafts() && policy.status === 'draft');
}
